import * as React from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";

type Props = {
  children: React.ReactNode;
};

// Centralized theme provider so components (Sonner toaster, Profile toggle, etc.)
// can safely call `useTheme()`.
export function ThemeProvider({ children }: Props) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="light"
      enableSystem={false}
      storageKey="swasthya_saathi_theme_v1"
      disableTransitionOnChange
    >
      {children}
    </NextThemesProvider>
  );
}
