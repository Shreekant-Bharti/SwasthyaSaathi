import { z } from "zod";

export const userPublicSchema = z.object({
  id: z.string().min(1),
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(255),
});

export type UserPublic = z.infer<typeof userPublicSchema>;

const userRecordSchema = userPublicSchema.extend({
  passwordHash: z.string().min(16),
});

type UserRecord = z.infer<typeof userRecordSchema>;

const usersSchema = z.array(userRecordSchema);

const USERS_KEY = "swasthya_saathi_users_v1";
const AUTH_KEY = "swasthya_saathi_auth_v1";

type AuthState = {
  isLoggedIn: boolean;
  user: UserPublic | null;
};

export function readUsers(): UserRecord[] {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    const res = usersSchema.safeParse(parsed);
    return res.success ? res.data : [];
  } catch {
    return [];
  }
}

export function writeUsers(users: UserRecord[]) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function readAuth(): AuthState {
  try {
    const raw = localStorage.getItem(AUTH_KEY);
    if (!raw) return { isLoggedIn: false, user: null };
    const parsed = JSON.parse(raw) as Partial<AuthState>;
    const user = parsed.user ? userPublicSchema.safeParse(parsed.user).success ? (parsed.user as UserPublic) : null : null;
    return { isLoggedIn: !!parsed.isLoggedIn, user };
  } catch {
    return { isLoggedIn: false, user: null };
  }
}

export function writeAuth(state: AuthState) {
  // Session safety: only store id, name, email.
  localStorage.setItem(AUTH_KEY, JSON.stringify(state));
}

export function clearAuth() {
  localStorage.removeItem(AUTH_KEY);
}

export function clearAllAuthData() {
  localStorage.removeItem(AUTH_KEY);
}

export async function hashPassword(password: string) {
  const enc = new TextEncoder();
  const data = enc.encode(password);
  const buf = await crypto.subtle.digest("SHA-256", data);
  const bytes = Array.from(new Uint8Array(buf));
  return bytes.map((b) => b.toString(16).padStart(2, "0")).join("");
}

export function makeId() {
  if (crypto.randomUUID) return crypto.randomUUID();
  return `u_${Math.random().toString(16).slice(2)}_${Date.now().toString(16)}`;
}

export function findUserByEmail(email: string) {
  const users = readUsers();
  const normalized = email.trim().toLowerCase();
  return users.find((u) => u.email.toLowerCase() === normalized) ?? null;
}

export async function createUser(params: { name: string; email: string; password: string }) {
  const name = params.name.trim();
  const email = params.email.trim();
  const password = params.password;

  // Client-side validation (demo). We still keep strict limits.
  const valid = userPublicSchema.safeParse({ id: "temp", name, email });
  if (!valid.success) {
    return { ok: false as const, error: "Please enter a valid name and email." };
  }
  if (password.trim().length < 4) {
    return { ok: false as const, error: "Password must be at least 4 characters (demo)." };
  }

  if (findUserByEmail(email)) {
    return { ok: false as const, error: "Email already registered." };
  }

  const next: UserRecord = {
    id: makeId(),
    name,
    email,
    passwordHash: await hashPassword(password),
  };

  const users = readUsers();
  users.push(next);
  writeUsers(users);

  const pub: UserPublic = { id: next.id, name: next.name, email: next.email };
  writeAuth({ isLoggedIn: true, user: pub });
  return { ok: true as const, user: pub };
}

export async function authenticate(params: { email: string; password: string }) {
  const email = params.email.trim();
  const password = params.password;
  const user = findUserByEmail(email);
  if (!user) return { ok: false as const, error: "Invalid email or password." };

  const attempted = await hashPassword(password);
  if (attempted !== user.passwordHash) return { ok: false as const, error: "Invalid email or password." };

  const pub: UserPublic = { id: user.id, name: user.name, email: user.email };
  writeAuth({ isLoggedIn: true, user: pub });
  return { ok: true as const, user: pub };
}
