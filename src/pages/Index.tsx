import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { useAppState } from "@/hooks/use-app-state";
import { t } from "@/i18n/strings";
import { useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { HeartPulse } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { pickTips } from "@/lib/health-tips";
import { NavLink } from "@/components/NavLink";

const Index = () => {
  const { isAuthenticated } = useAuth();
  const { language } = useAppState();
  const navigate = useNavigate();

  const tips = useMemo(() => pickTips(Math.random() < 0.5 ? 1 : 2), []);

  useEffect(() => {
    // Persistent login: if user is logged in, take them straight to the dashboard.
    if (isAuthenticated) navigate("/dashboard", { replace: true });
  }, [isAuthenticated, navigate]);

  if (isAuthenticated) {
    // Avoid rendering landing content during redirect.
    return (
      <div className="mx-auto flex min-h-[50vh] max-w-md flex-col items-center justify-center gap-3 text-center">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-accent-foreground ring-1 ring-border/40">
          <HeartPulse className="h-6 w-6" />
        </div>
        <div className="text-sm text-muted-foreground">Redirecting…</div>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-2xl space-y-6">
      <header className="mx-auto flex flex-col items-center gap-4 pt-6 text-center">
        <div className="inline-flex items-center gap-3">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-accent-foreground ring-1 ring-border/40">
            <HeartPulse className="h-6 w-6" />
          </span>
          <div className="text-left leading-tight">
            <div className="text-2xl font-semibold tracking-tight">SwasthyaSaathi</div>
            <div className="text-sm text-muted-foreground">{t(language, "home.subtitle")}</div>
          </div>
        </div>

        <div className="flex w-full max-w-md flex-col gap-3">
          <Button onClick={() => navigate("/login")}>{t(language, "auth.login")}</Button>
          <Button variant="outline" onClick={() => navigate("/signup")}>
            {t(language, "auth.signup")}
          </Button>
        </div>
      </header>

      <main className="space-y-4">
        <NavLink
          to="/public-tips"
          className="group block rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          <Card className="transition-shadow group-hover:shadow-md">
            <CardHeader>
              <CardTitle className="text-lg">{t(language, "home.public_tips.title")}</CardTitle>
              <CardDescription>{t(language, "home.public_tips.desc")}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2 text-sm text-muted-foreground">
              {tips.map((tipKey) => (
                <div key={tipKey} className="rounded-lg border bg-background/60 p-4 shadow-sm">
                  {t(language, tipKey)}
                </div>
              ))}
            </CardContent>
          </Card>
        </NavLink>

        <NavLink
          to="/public-awareness"
          className="group block rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          <Card className="transition-shadow group-hover:shadow-md">
            <CardHeader>
              <CardTitle className="text-lg">{t(language, "home.awareness.title")}</CardTitle>
              <CardDescription>{t(language, "home.awareness.desc")}</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-3 sm:grid-cols-2">
              {(
                [
                  "awareness.card.hydrated",
                  "awareness.card.hands",
                  "awareness.card.emergency",
                  "awareness.card.safety",
                ] as const
              ).map((k) => (
                <div key={k} className="rounded-lg border bg-gradient-to-br from-primary/5 via-card to-card p-4">
                  <div className="text-sm font-medium">{t(language, k)}</div>
                </div>
              ))}
            </CardContent>
          </Card>
        </NavLink>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">{t(language, "home.emergency.title")}</CardTitle>
            <CardDescription>{t(language, "home.emergency.desc")}</CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">{t(language, "home.emergency.notice")}</CardContent>
        </Card>
      </main>
    </div>
  );
};

export default Index;

