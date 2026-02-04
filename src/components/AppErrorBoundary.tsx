import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useAppState } from "@/hooks/use-app-state";
import { t } from "@/i18n/strings";

class ErrorBoundaryInner extends React.Component<
  { children: React.ReactNode; onError?: (error: unknown) => void },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: unknown) {
    this.props.onError?.(error);
  }

  render() {
    if (!this.state.hasError) return this.props.children;
    return <ErrorFallback />;
  }
}

function ErrorFallback() {
  const { language } = useAppState();

  return (
    <div className="mx-auto flex min-h-[60vh] max-w-md items-center justify-center px-4">
      <Card className="w-full">
        <CardHeader>
          <CardTitle>{t(language, "error.fallback.title")}</CardTitle>
          <CardDescription>{t(language, "error.fallback.desc")}</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-2">
          <Button type="button" onClick={() => (window.location.href = "/")}>
            {t(language, "error.fallback.go_home")}
          </Button>
          <Button type="button" variant="outline" onClick={() => (window.location.href = "/login")}>
            {t(language, "error.fallback.go_login")}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

export function AppErrorBoundary({ children }: { children: React.ReactNode }) {
  return <ErrorBoundaryInner onError={(e) => console.error("App route error boundary:", e)}>{children}</ErrorBoundaryInner>;
}
