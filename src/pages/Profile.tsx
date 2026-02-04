import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/hooks/use-auth";
import { PrivacyInfo } from "@/components/PrivacyInfo";
import { BackArrowButton } from "@/components/BackArrowButton";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import React from "react";
import { useAppState } from "@/hooks/use-app-state";
import { t } from "@/i18n/strings";
import { Switch } from "@/components/ui/switch";
import { useTheme } from "next-themes";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useNavigate } from "react-router-dom";
import {
  emergencyContactsSchema,
  readEmergencyContacts,
  writeEmergencyContacts,
  type EmergencyContacts,
} from "@/lib/emergency-contacts";

export default function Profile() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const userId = user?.email ?? "";
  const { language } = useAppState();
  const { theme, setTheme } = useTheme();

  const [contacts, setContacts] = React.useState<EmergencyContacts>(() => (userId ? readEmergencyContacts(userId) : { phone1: "", phone2: "" }));
  const [saveMessage, setSaveMessage] = React.useState<string>("");
  const [errorMessage, setErrorMessage] = React.useState<string>("");

  React.useEffect(() => {
    if (!userId) return;
    setContacts(readEmergencyContacts(userId));
  }, [userId]);

  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <div className="flex items-start gap-2">
          <BackArrowButton />
          <div className="min-w-0">
            <h1 className="text-3xl font-semibold tracking-tight">{t(language, "profile.title")}</h1>
            <p className="text-muted-foreground">{t(language, "profile.subtitle")}</p>
          </div>
        </div>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>{t(language, "profile.account.title")}</CardTitle>
          <CardDescription>{t(language, "profile.account.desc")}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          <div>
            <div className="text-muted-foreground">{t(language, "profile.email")}</div>
            <div className="font-medium">{user?.email}</div>
          </div>
          <div className="text-muted-foreground">{t(language, "profile.more_fields")}</div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{t(language, "contacts.title")}</CardTitle>
          <CardDescription>{t(language, "contacts.desc")}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-1">
              <div className="text-sm font-medium">{t(language, "contacts.phone1")}</div>
              <Input
                value={contacts.phone1}
                inputMode="tel"
                placeholder={t(language, "contacts.placeholder")}
                onChange={(e) => {
                  setSaveMessage("");
                  setErrorMessage("");
                  setContacts((c) => ({ ...c, phone1: e.target.value }));
                }}
              />
            </div>
            <div className="space-y-1">
              <div className="text-sm font-medium">{t(language, "contacts.phone2")}</div>
              <Input
                value={contacts.phone2}
                inputMode="tel"
                placeholder={t(language, "contacts.placeholder")}
                onChange={(e) => {
                  setSaveMessage("");
                  setErrorMessage("");
                  setContacts((c) => ({ ...c, phone2: e.target.value }));
                }}
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              className="h-11"
              onClick={() => {
                if (!userId) return;
                const res = emergencyContactsSchema.safeParse(contacts);
                if (!res.success) {
                  setSaveMessage("");
                  setErrorMessage(t(language, "contacts.invalid"));
                  return;
                }
                writeEmergencyContacts(userId, res.data);
                setErrorMessage("");
                setSaveMessage(t(language, "contacts.saved"));
                window.setTimeout(() => setSaveMessage(""), 2200);
              }}
            >
              {t(language, "common.save")}
            </Button>
            {saveMessage ? <div className="text-sm text-muted-foreground">{saveMessage}</div> : null}
            {errorMessage ? <div className="text-sm text-destructive">{errorMessage}</div> : null}
          </div>

          <div className="text-xs text-muted-foreground">{t(language, "contacts.privacy")}</div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{t(language, "profile.settings.title")}</CardTitle>
          <CardDescription>{t(language, "profile.settings.desc")}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="text-sm font-medium">{t(language, "profile.settings.theme")}</div>
              <div className="text-xs text-muted-foreground">{t(language, "profile.settings.theme_desc")}</div>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <span className="text-xs text-muted-foreground">{t(language, "profile.settings.dark")}</span>
              <Switch
                checked={(theme ?? "light") === "dark"}
                onCheckedChange={(checked) => setTheme(checked ? "dark" : "light")}
                aria-label={t(language, "profile.settings.theme")}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <PrivacyInfo />

      <div className="pt-2">
        <Card>
          <CardHeader>
            <CardTitle>{t(language, "auth.logout")}</CardTitle>
            <CardDescription>{t(language, "auth.logout.confirm_desc")}</CardDescription>
          </CardHeader>
          <CardContent>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button type="button" variant="destructive" className="w-full">
                  {t(language, "auth.logout")}
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>{t(language, "auth.logout.confirm_title")}</AlertDialogTitle>
                  <AlertDialogDescription>{t(language, "auth.logout.confirm_desc")}</AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>{t(language, "auth.logout.confirm_cancel")}</AlertDialogCancel>
                  <AlertDialogAction
                    className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                    onClick={() => {
                      logout();
                      navigate("/", { replace: true });
                    }}
                  >
                    {t(language, "auth.logout.confirm_yes")}
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
