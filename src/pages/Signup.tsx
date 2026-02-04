import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/hooks/use-auth";
import { useAppState } from "@/hooks/use-app-state";
import { t } from "@/i18n/strings";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Signup() {
  const { signup } = useAuth();
  const { language } = useAppState();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  return (
    <div className="mx-auto max-w-md">
      <Card>
        <CardHeader>
          <CardTitle>{t(language, "auth.signup")}</CardTitle>
          <CardDescription>{t(language, "auth.signup.desc")}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">{t(language, "auth.name")}</Label>
            <Input
              id="name"
              type="text"
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your Name"
            />
          </div>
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
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />
            <p className="text-xs text-muted-foreground">{t(language, "auth.password.signup_help")}</p>
          </div>

          {errorMsg ? <div className="text-sm text-destructive">{errorMsg}</div> : null}
        </CardContent>
        <CardFooter className="flex flex-col items-stretch gap-3">
          <Button
            disabled={isSubmitting}
            onClick={async () => {
              setErrorMsg("");
              setIsSubmitting(true);
              const res = await signup({
                name: name.trim() || "User",
                email: (email.trim() || "user@example.com").toLowerCase(),
                password: password || "demo",
              });
              setIsSubmitting(false);

              if (!res.ok) {
                setErrorMsg(res.error || "Could not create account.");
                return;
              }
              navigate("/dashboard", { replace: true });
            }}
          >
            {isSubmitting ? t(language, "auth.creating") : t(language, "auth.create_account")}
          </Button>
          <div className="text-center text-sm text-muted-foreground">
            {t(language, "auth.have_account")}{" "}
            <Link className="text-primary underline-offset-4 hover:underline" to="/login">
              {t(language, "auth.login")}
            </Link>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
