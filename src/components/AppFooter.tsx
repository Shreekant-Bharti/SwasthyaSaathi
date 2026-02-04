import { useAppState } from "@/hooks/use-app-state";
import { t } from "@/i18n/strings";

export function AppFooter() {
  const { language } = useAppState();

  return (
    <footer className="border-t bg-muted/40">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-3 px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="space-y-1">
          <div className="text-sm font-medium">SwasthyaSaathi</div>
          <div className="text-xs text-muted-foreground">{t(language, "footer.tagline")}</div>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
          <span className="story-link hover:text-foreground">{t(language, "footer.about")}</span>
          <span className="story-link hover:text-foreground">{t(language, "footer.privacy")}</span>
          <span className="story-link hover:text-foreground">{t(language, "footer.help")}</span>
          <span className="sm:ml-4">© 2026 SwasthyaSaathi. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
