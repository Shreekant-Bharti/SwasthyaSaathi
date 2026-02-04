import { BackArrowButton } from "@/components/BackArrowButton";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useAppState } from "@/hooks/use-app-state";
import { t } from "@/i18n/strings";

export default function HealthAwareness() {
  const { language } = useAppState();

  const items = [
    { title: t(language, "awareness.card.hydrated"), body: t(language, "awareness.card.hydrated.desc") },
    { title: t(language, "awareness.card.hands"), body: t(language, "awareness.card.hands.desc") },
    { title: t(language, "awareness.card.emergency"), body: t(language, "awareness.card.emergency.desc") },
    { title: t(language, "awareness.card.safety"), body: t(language, "awareness.card.safety.desc") },
  ];

  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <div className="flex items-start gap-2">
          <BackArrowButton />
          <div className="min-w-0">
            <h1 className="text-3xl font-semibold tracking-tight">{t(language, "awareness.title")}</h1>
            <p className="text-muted-foreground">{t(language, "awareness.subtitle")}</p>
          </div>
        </div>
      </header>

      <section className="grid gap-4 sm:grid-cols-2">
        {items.map((it) => (
          <Card key={it.title} className="bg-gradient-to-br from-primary/5 via-card to-card">
            <CardHeader>
              <CardTitle className="text-lg">{it.title}</CardTitle>
              <CardDescription>{it.body}</CardDescription>
            </CardHeader>
            <CardContent />
          </Card>
        ))}
      </section>
    </div>
  );
}
