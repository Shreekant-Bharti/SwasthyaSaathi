import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BackArrowButton } from "@/components/BackArrowButton";
import { useAppState } from "@/hooks/use-app-state";
import { t } from "@/i18n/strings";
import { pickTips } from "@/lib/health-tips";
import { useMemo } from "react";

export default function PublicTips() {
  const { language } = useAppState();
  const tips = useMemo(() => pickTips(Math.random() < 0.5 ? 1 : 2), []);

  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <div className="flex items-start gap-2">
          <BackArrowButton fallbackTo="/" />
          <div className="min-w-0">
            <h1 className="text-3xl font-semibold tracking-tight">{t(language, "home.public_tips.title")}</h1>
            <p className="text-muted-foreground">{t(language, "home.public_tips.desc")}</p>
          </div>
        </div>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>{t(language, "tips.card.title")}</CardTitle>
          <CardDescription>{t(language, "tips.card.desc")}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-muted-foreground">
          {tips.map((tipKey) => (
            <div key={tipKey} className="rounded-lg border bg-background/60 p-4 shadow-sm">
              {t(language, tipKey)}
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
