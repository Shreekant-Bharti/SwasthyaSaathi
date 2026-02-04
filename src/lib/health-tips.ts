export const TIP_KEYS = [
  "tips.public.1",
  "tips.public.2",
  "tips.public.3",
  "tips.public.4",
] as const;

export function pickTips(count: number) {
  const shuffled = [...TIP_KEYS].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.max(1, Math.min(count, TIP_KEYS.length)));
}
