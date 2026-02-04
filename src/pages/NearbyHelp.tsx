import { BackArrowButton } from "@/components/BackArrowButton";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAppState } from "@/hooks/use-app-state";
import { t } from "@/i18n/strings";
import { Building2, Hospital, PhoneCall, Shield, Store } from "lucide-react";

type HelpItem = {
  nameKey: "nearby.item.city_hospital" | "nearby.item.community_clinic" | "nearby.item.police_a" | "nearby.item.medical_store";
  distanceKey:
    | "nearby.distance.2km"
    | "nearby.distance.3km"
    | "nearby.distance.1_5km"
    | "nearby.distance.1km";
  tel: string;
  icon: typeof Hospital;
};

const items: HelpItem[] = [
  { nameKey: "nearby.item.city_hospital", distanceKey: "nearby.distance.2km", tel: "tel:+911234567890", icon: Hospital },
  { nameKey: "nearby.item.community_clinic", distanceKey: "nearby.distance.3km", tel: "tel:+911234567891", icon: Building2 },
  { nameKey: "nearby.item.police_a", distanceKey: "nearby.distance.1_5km", tel: "tel:100", icon: Shield },
  { nameKey: "nearby.item.medical_store", distanceKey: "nearby.distance.1km", tel: "tel:+911234567892", icon: Store },
];

export default function NearbyHelp() {
  const { language } = useAppState();

  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <div className="flex items-start gap-2">
          <BackArrowButton />
          <div className="min-w-0">
            <h1 className="text-3xl font-semibold tracking-tight">{t(language, "nearby.title")}</h1>
            <p className="text-muted-foreground">{t(language, "nearby.subtitle")}</p>
          </div>
        </div>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>{t(language, "nearby.list.title")}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {items.map((it) => {
            const Icon = it.icon;
            return (
              <div
                key={it.nameKey}
                className="flex items-center justify-between gap-3 rounded-xl border bg-card/70 p-4 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-accent-foreground ring-1 ring-border/40">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <div className="truncate text-sm font-medium">{t(language, it.nameKey)}</div>
                    <div className="text-xs text-muted-foreground">{t(language, it.distanceKey)}</div>
                  </div>
                </div>

                <Button
                  type="button"
                  variant="secondary"
                  className="h-10 shrink-0 rounded-xl"
                  onClick={() => {
                    window.location.href = it.tel;
                  }}
                >
                  <PhoneCall className="mr-2 h-4 w-4" />
                  {t(language, "nearby.call")}
                </Button>
              </div>
            );
          })}

          <p className="pt-2 text-xs text-muted-foreground">{t(language, "nearby.disclaimer")}</p>
        </CardContent>
      </Card>
    </div>
  );
}
