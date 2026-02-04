import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/hooks/use-auth";
import { useAppState } from "@/hooks/use-app-state";
import { t } from "@/i18n/strings";
import { useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

export default function Login() {
  const { login } = useAuth();
  const { language } = useAppState();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const noticeKey = useMemo(() => {
    const notice = (location.state as { notice?: string } | null)?.notice;
    return notice === "auth.notice.login_required" ? notice : null;
  }, [location.state]);

  const redirectTo = useMemo(() => {
    const from = (location.state as { from?: string } | null)?.from;
    return from || "/dashboard";
  }, [location.state]);

  return (
    <div className="mx-auto max-w-md">
      <Card>
        <CardHeader>
          <CardTitle>{t(language, "auth.login")}</CardTitle>
          <CardDescription>{t(language, "auth.login.desc")}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {noticeKey ? (
            <div className="rounded-lg border bg-muted p-3 text-sm text-muted-foreground">{t(language, noticeKey as never)}</div>
          ) : null}
          <div className="space-y-2">
            <Label htmlFor="email">{t(language, "auth.email")}</Label>
            <Input
              id="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">{t(language, "auth.password")}</Label>
            <Input
              id="password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />
            <p className="text-xs text-muted-foreground">{t(language, "auth.password.login_help")}</p>
          </div>

          {errorMsg ? <div className="text-sm text-destructive">{errorMsg}</div> : null}
        </CardContent>
        <CardFooter className="flex flex-col items-stretch gap-3">
          <Button
            disabled={isSubmitting}
            onClick={async () => {
              setErrorMsg("");
              setIsSubmitting(true);
              const res = await login({
                email: (email.trim() || "user@example.com").toLowerCase(),
                password: password || "demo",
              });
              setIsSubmitting(false);

              if (!res.ok) {
                setErrorMsg(res.error || "Invalid email or password.");
                return;
              }
              navigate(redirectTo, { replace: true });
            }}
          >
            {isSubmitting ? t(language, "auth.logging_in") : t(language, "auth.login")}
          </Button>
          <div className="text-center text-sm text-muted-foreground">
            {t(language, "auth.new_here")}{" "}
            <Link className="text-primary underline-offset-4 hover:underline" to="/signup">
              {t(language, "auth.create_account_link")}
            </Link>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
