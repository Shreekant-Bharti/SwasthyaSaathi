import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BackArrowButton } from "@/components/BackArrowButton";
import { ShieldAlert } from "lucide-react";
import { playSiren, stopSiren } from "@/lib/siren";
import { readEmergencyContacts } from "@/lib/emergency-contacts";
import { useAuth } from "@/hooks/use-auth";
import { useAppState } from "@/hooks/use-app-state";
import { t } from "@/i18n/strings";
import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function EmergencySafety() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { language } = useAppState();

  const [status, setStatus] = useState<"idle" | "triggering" | "triggered" | "error">("idle");
  const [message, setMessage] = useState<string>("");
  const [callMessage, setCallMessage] = useState<string>("");
  const [coords, setCoords] = useState<{ lat: number; lng: number; accuracy?: number } | null>(null);

  const normalizePhone = (raw: string) => raw.replace(/[^\d+]/g, "");

  // Per requirements: valid if exactly 10 digits, or +91 followed by 10 digits.
  const isValidEmergencyPhone = (raw: string) => {
    const v = normalizePhone(raw);
    if (!v) return false;
    // Allow only digits and an optional leading +
    if (!/^\+?\d+$/.test(v)) return false;
    const digits = v.replace(/\D/g, "");
    if (v.startsWith("+")) {
      return v.startsWith("+91") && digits.length === 12;
    }
    return digits.length === 10;
  };

  const autoTrigger = useMemo(() => {
    const s = location.state as { autoTrigger?: boolean; transcript?: string; reason?: string } | null;
    return { on: !!s?.autoTrigger, transcript: s?.transcript, reason: s?.reason };
  }, [location.state]);

  const triggerSOS = async (reason?: string, transcript?: string) => {
    setStatus("triggering");
    setMessage("");
    setCallMessage("");
    setCoords(null);

    const userId = user?.email ?? "";
    const contacts = userId ? readEmergencyContacts(userId) : { phone1: "", phone2: "" };
    const phone1Raw = contacts.phone1?.trim() ?? "";
    const phone1 = normalizePhone(phone1Raw);

    const isMobile = /Android|iPhone|iPad|iPod|Mobi/i.test(navigator.userAgent);
    if (!phone1) {
      setCallMessage(t(language, "emergency.call.add_contacts"));
    } else if (!isValidEmergencyPhone(phone1)) {
      setCallMessage(t(language, "emergency.call.invalid"));
    } else if (!isMobile) {
      setCallMessage(t(language, "emergency.call.mobile_only"));
    } else {
      // CRITICAL: dial must happen directly in the SOS activation flow (no setTimeout / await before it).
      setCallMessage(t(language, "emergency.call.calling"));
      try {
        window.location.href = `tel:${phone1}`;
      } catch {
        setCallMessage(t(language, "emergency.call.blocked"));
      }
    }

    try {
      await playSiren();
    } catch {
      // Audio may be blocked until a user gesture in some browsers.
    }

    if (!navigator.geolocation) {
      setStatus("error");
      setMessage(t(language, "emergency.geo.unsupported"));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCoords({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
          accuracy: pos.coords.accuracy,
        });
        setStatus("triggered");
        setMessage(t(language, "emergency.mode_activated"));
      },
      (err) => {
        setStatus("error");
        if (err?.code === 1) {
          setMessage(t(language, "emergency.geo.permission"));
        } else {
          setMessage(t(language, "emergency.geo.failed"));
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      },
    );

    // Light logging only in UI; no permanent storage.
    void reason;
    void transcript;
  };

  useEffect(() => {
    if (autoTrigger.on) {
      // Attempt auto-trigger on mount when navigated from voice keywords.
      triggerSOS(autoTrigger.reason, autoTrigger.transcript);
    }
    return () => {
      stopSiren();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <div className="flex items-start gap-2">
          <BackArrowButton />
          <div className="min-w-0">
            <h1 className="text-3xl font-semibold tracking-tight">{t(language, "emergency.title")}</h1>
            <p className="text-muted-foreground">{t(language, "emergency.subtitle")}</p>
          </div>
        </div>
      </header>

      <div className="text-sm text-muted-foreground">{t(language, "emergency.instructions")}</div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ShieldAlert className="h-5 w-5" /> {t(language, "emergency.card.title")}
          </CardTitle>
          <CardDescription>{t(language, "emergency.card.desc")}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button
              type="button"
              variant="destructive"
              className="h-14 w-full px-8 text-base sm:w-auto"
              onClick={() => triggerSOS("button")}
              disabled={status === "triggering"}
            >
              {status === "triggering" ? t(language, "emergency.button.triggering") : t(language, "emergency.button.sos")}
            </Button>
            <Button type="button" variant="outline" className="h-14" onClick={() => stopSiren()}>
              {t(language, "emergency.button.stop")}
            </Button>
          </div>

          {status === "triggering" ? (
            <div className="text-sm text-muted-foreground">{t(language, "emergency.getting_location")}</div>
          ) : null}

          {message ? (
            <div className={status === "error" ? "text-sm text-destructive" : "text-sm text-muted-foreground"}>{message}</div>
          ) : null}

          {callMessage ? <div className="text-sm text-muted-foreground">{callMessage}</div> : null}

          <div className="rounded-md border bg-muted p-3 text-sm">
            <div className="font-medium">{t(language, "emergency.location.title")}</div>
            {coords ? (
              <div className="mt-1 text-muted-foreground">
                Lat: {coords.lat.toFixed(6)}, Lng: {coords.lng.toFixed(6)}
                {coords.accuracy ? ` (±${Math.round(coords.accuracy)}m)` : null}
              </div>
            ) : (
              <div className="mt-1 text-muted-foreground">{t(language, "emergency.location.none")}</div>
            )}
          </div>

          <p className="text-sm text-muted-foreground">{t(language, "emergency.next_step")}</p>
        </CardContent>
      </Card>
    </div>
  );
}
