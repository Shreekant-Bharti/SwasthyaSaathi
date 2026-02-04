import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAppState } from "@/hooks/use-app-state";
import { t } from "@/i18n/strings";

export function PrivacyInfo() {
  const { language } = useAppState();

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t(language, "privacy.title")}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-1 text-sm text-muted-foreground">
        <div>{t(language, "privacy.line1")}</div>
        <div>{t(language, "privacy.line2")}</div>
      </CardContent>
    </Card>
  );
}
