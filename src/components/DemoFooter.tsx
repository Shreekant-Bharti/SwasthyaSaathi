import { useAppState } from "@/hooks/use-app-state";
import { t } from "@/i18n/strings";

export function DemoFooter() {
  const { language } = useAppState();

  return (
    <footer className="border-t bg-background">
      <div className="container py-6">
        <div className="text-sm text-muted-foreground">{t(language, "demo.notice")}</div>
        <div className="mt-2 text-xs text-muted-foreground">
          {t(language, "disclaimer.medical")} • {t(language, "disclaimer.storage")}
        </div>
      </div>
    </footer>
  );
}
