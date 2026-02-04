import { z } from "zod";

const STORAGE_PREFIX = "swasthya_saathi_emergency_contacts_v1";

function keyForUser(userId: string) {
  return `${STORAGE_PREFIX}:${userId}`;
}

function normalizePhone(raw: string) {
  return raw.replace(/[^\d+]/g, "");
}

// Accepts typical mobile numbers (digits with optional leading +), 10–15 digits total.
export const phoneSchema = z
  .string()
  .trim()
  .transform((v) => normalizePhone(v))
  .refine(
    (v) => {
      if (!v) return true; // allow empty
      const digits = v.replace(/\D/g, "");
      return digits.length >= 10 && digits.length <= 15;
    },
    { message: "Please enter a valid mobile number." },
  );

export const emergencyContactsSchema = z.object({
  phone1: phoneSchema.default(""),
  phone2: phoneSchema.default(""),
});

export type EmergencyContacts = z.infer<typeof emergencyContactsSchema>;

export function readEmergencyContacts(userId: string): EmergencyContacts {
  try {
    const raw = localStorage.getItem(keyForUser(userId));
    if (!raw) return { phone1: "", phone2: "" };
    const parsed = JSON.parse(raw) as unknown;
    const res = emergencyContactsSchema.safeParse(parsed);
    if (!res.success) return { phone1: "", phone2: "" };
    return res.data;
  } catch {
    return { phone1: "", phone2: "" };
  }
}

export function writeEmergencyContacts(userId: string, contacts: EmergencyContacts) {
  localStorage.setItem(keyForUser(userId), JSON.stringify(contacts));
}
