import type React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { NavLink } from "@/components/NavLink";
import { BadgeInfo, Lightbulb, MapPin, ShieldAlert, UserRound, Wand2 } from "lucide-react";
import { useAppState } from "@/hooks/use-app-state";
import { t } from "@/i18n/strings";
import { useAuth } from "@/hooks/use-auth";
import { TIP_KEYS } from "@/lib/health-tips";

type DashCard = {
  titleKey:
    | "dashboard.card.assistant"
    | "dashboard.card.emergency"
    | "dashboard.card.tips"
    | "dashboard.card.awareness"
    | "dashboard.card.nearby"
    | "dashboard.card.profile";
  to: string;
  icon: React.ElementType;
};

const cards: DashCard[] = [
  {
    titleKey: "dashboard.card.assistant",
    to: "/assistant",
    icon: Wand2,
  },
  {
    titleKey: "dashboard.card.emergency",
    to: "/emergency",
    icon: ShieldAlert,
  },
  {
    titleKey: "dashboard.card.tips",
    to: "/tips",
    icon: Lightbulb,
  },
  {
    titleKey: "dashboard.card.awareness",
    to: "/awareness",
    icon: BadgeInfo,
  },
  {
    titleKey: "dashboard.card.nearby",
    to: "/nearby-help",
    icon: MapPin,
  },
  {
    titleKey: "dashboard.card.profile",
    to: "/profile",
    icon: UserRound,
  },
];

export default function Dashboard() {
  const { language, isOnline } = useAppState();
  const { user } = useAuth();

  const now = new Date();
  const hour = now.getHours();
  const greetingKey: "dashboard.greeting.morning" | "dashboard.greeting.afternoon" | "dashboard.greeting.evening" =
    hour < 12 ? "dashboard.greeting.morning" : hour < 17 ? "dashboard.greeting.afternoon" : "dashboard.greeting.evening";

  const usernameRaw = (user?.email ?? "").split("@")[0] ?? "";
  const username = usernameRaw ? usernameRaw.charAt(0).toUpperCase() + usernameRaw.slice(1) : "User";

  // Deterministic “tip of the day” (demo) based on day-of-year.
  const start = new Date(now.getFullYear(), 0, 0);
  const dayOfYear = Math.floor((now.getTime() - start.getTime()) / 86400000);
  const tipKey = TIP_KEYS[dayOfYear % TIP_KEYS.length];

  return (
    <div className="space-y-6">
      <section className="space-y-4">
        <Card className="overflow-hidden bg-gradient-to-br from-primary/5 via-card to-card">
          <CardHeader className="space-y-1">
            <CardTitle className="text-xl font-semibold tracking-tight">
              {t(language, greetingKey)} {username}
            </CardTitle>
            <p className="text-sm text-muted-foreground">{t(language, "dashboard.subtitle")}</p>
          </CardHeader>
        </Card>

        <div className="grid grid-cols-3 gap-3">
          <Card className="bg-card/70">
            <CardContent className="p-4">
              <div className="text-[11px] font-medium text-muted-foreground">{t(language, "dashboard.tile.tip")}</div>
              <div className="mt-1 line-clamp-2 text-sm">{t(language, tipKey)}</div>
            </CardContent>
          </Card>

          <Card className="bg-card/70">
            <CardContent className="p-4">
              <div className="text-[11px] font-medium text-muted-foreground">{t(language, "dashboard.tile.safety")}</div>
              <div className="mt-1 text-sm font-medium">{t(language, "dashboard.safety.safe")}</div>
            </CardContent>
          </Card>

          <Card className="bg-card/70">
            <CardContent className="p-4">
              <div className="text-[11px] font-medium text-muted-foreground">{t(language, "dashboard.tile.network")}</div>
              <div className="mt-1 text-sm font-medium">
                {isOnline ? t(language, "dashboard.network.online") : t(language, "dashboard.network.offline")}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-3">
        {cards.map((c) => {
          const Icon = c.icon;
          return (
            <NavLink
              key={c.to}
              to={c.to}
              className="group block rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <Card className="h-full overflow-hidden bg-gradient-to-br from-primary/5 via-card to-card transition-shadow group-hover:shadow-md">
                <CardHeader className="p-5 sm:p-6">
                  <CardTitle className="flex flex-col gap-3">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-accent-foreground ring-1 ring-border/40">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="text-balance text-base leading-tight sm:text-lg">{t(language, c.titleKey)}</span>
                  </CardTitle>
                </CardHeader>
              </Card>
            </NavLink>
          );
        })}

      </section>
    </div>
  );
}
