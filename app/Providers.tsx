"use client";

import { ClerkProvider } from "@clerk/nextjs";
import ConvexClientProvider from "./ConvexClientProvider";
import { ThemeProvider } from "@/components/theme-provider";
import { dark } from "@clerk/themes";
import { useTheme } from "next-themes";

const Providers = ({ children }: { children: React.ReactNode }) => {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <InnerProviders>{children}</InnerProviders>
    </ThemeProvider>
  );
};

const InnerProviders = ({ children }: { children: React.ReactNode }) => {
  const { theme, systemTheme } = useTheme();

  // resolvedTheme = what is actually applied (systemTheme if theme="system")
  const resolvedTheme = theme === "system" ? systemTheme : theme;

  return (
    <ClerkProvider
      appearance={{
        baseTheme: resolvedTheme === "dark" ? dark : undefined,
      }}
    >
      <ConvexClientProvider>{children}</ConvexClientProvider>
    </ClerkProvider>
  );
};

export default Providers;
