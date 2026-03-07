"use client";

import { ClerkProvider } from "@clerk/nextjs";
import ConvexClientProvider from "./ConvexClientProvider";
import { ThemeProvider } from "@/components/theme-provider";
import { dark } from "@clerk/themes";
import { useTheme } from "next-themes";
import { ErrorBoundary } from "next/dist/client/components/error-boundary";
import ErrorComponent from "@/components/ErrorComponent";
import { Toaster } from "sonner";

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
      <ConvexClientProvider>
        <ErrorBoundary errorComponent={ErrorComponent}>
          {children}
        </ErrorBoundary>
        <Toaster position="bottom-right" richColors />
      </ConvexClientProvider>
    </ClerkProvider>
  );
};

export default Providers;
