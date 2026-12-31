import "next-toast/styles.css";
import "./globals.css";

import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Geist, JetBrains_Mono } from "next/font/google";
import { NextToast } from "next-toast";
import { ThemeProvider } from "@/components/theme-provider";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Repo Manager — GitHub Fleet Control Plane",
    template: "%s · Repo Manager",
  },
  description:
    "A keyboard-first, server-secured control plane to audit, toggle visibility, archive, back up, and bulk-delete GitHub repositories without exposing tokens to the browser.",
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geist.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-canvas text-foreground antialiased selection:bg-accent-op/25 selection:text-foreground">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <NextToast richColors closeButton position="top-center" unstyled />
        </ThemeProvider>
      </body>
    </html>
  );
}
