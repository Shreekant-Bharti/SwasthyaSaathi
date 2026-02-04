import React from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { useAppState } from "@/hooks/use-app-state";
import { t } from "@/i18n/strings";
import { AppFooter } from "@/components/AppFooter";

function displayNameFromUser(user: { name?: string | null; email?: string | null } | null) {
  const name = (user?.name ?? "").trim();
  if (name) return name;
  const email = (user?.email ?? "").trim();
  if (!email) return "User";
  const prefix = email.split("@")[0] ?? "";
  return prefix ? prefix : "User";
}

export function AppShell() {
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated, user } = useAuth();
  const { language, setLanguage, isOnline, lastNetworkToast, clearNetworkToast } = useAppState();

  // Auto-hide the "Back online" toast after a short moment.
  React.useEffect(() => {
    if (lastNetworkToast !== "online") return;
    const tmr = window.setTimeout(() => clearNetworkToast(), 2500);
    return () => window.clearTimeout(tmr);
  }, [lastNetworkToast, clearNetworkToast]);

  return (
    <div className="min-h-screen app-bg">
      {isAuthenticated ? (
        <header className="sticky top-0 z-40 border-b bg-background/80 shadow-header backdrop-blur supports-[backdrop-filter]:bg-background/70">
          {!isOnline ? (
            <div className="border-b bg-muted">
              <div className="container py-2 text-sm text-muted-foreground">{t(language, "offline.banner")}</div>
            </div>
          ) : lastNetworkToast === "online" ? (
            <div className="border-b bg-muted">
              <div className="container flex items-center justify-between py-2 text-sm text-muted-foreground">
                <div>{t(language, "online.banner")}</div>
                <button
                  className="rounded-md px-2 py-1 text-xs hover:bg-accent hover:text-accent-foreground"
                  onClick={clearNetworkToast}
                  type="button"
                >
                  OK
                </button>
              </div>
            </div>
          ) : null}

          <div className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between px-4 sm:px-6">
            <div className="text-sm font-semibold tracking-tight">SwasthyaSaathi</div>

            <div className="flex items-center gap-2">
              <div className="hidden text-sm text-muted-foreground sm:block">
                {t(language, "header.welcome")} {displayNameFromUser(user)}
              </div>

              <div className="flex items-center gap-1 rounded-full border bg-background/90 p-0.5 shadow-sm">
                <Button
                  type="button"
                  size="sm"
                  className="h-7 rounded-full px-2 text-[11px]"
                  variant={language === "en" ? "secondary" : "ghost"}
                  onClick={() => setLanguage("en")}
                >
                  {t(language, "lang.english")}
                </Button>
                <Button
                  type="button"
                  size="sm"
                  className="h-7 rounded-full px-2 text-[11px]"
                  variant={language === "hi" ? "secondary" : "ghost"}
                  onClick={() => setLanguage("hi")}
                >
                  {t(language, "lang.hindi")}
                </Button>
              </div>
            </div>
          </div>
        </header>
      ) : null}

      <main className="mx-auto w-full max-w-5xl px-4 pb-10 pt-6 sm:px-6">
        <div key={location.pathname} className="page-enter">
          <Outlet />
        </div>
      </main>

      {isAuthenticated ? <AppFooter /> : null}
    </div>
  );
}
