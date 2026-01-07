import "./globals.css";

import { Toaster } from "sonner";
import { JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import Providers from "./Providers";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata = {
  title: "GitHub Repo Manager",
  description: "Manage your GitHub repositories securely using NextAuth.js",
};

export default function RootLayout({ children }) {
  const backgroundPatternStyle = {
    backgroundImage: `
      repeating-linear-gradient(45deg, rgba(255, 20, 147, 0.1) 0, rgba(255, 20, 147, 0.1) 3px, transparent 2px, transparent 30px),
      repeating-linear-gradient(-45deg, rgba(10, 10, 10, 0.01) 0, rgba(10, 10, 10, 0.95) 1px, transparent 1px, transparent 25px)
    `,
    backgroundSize: "40px 40px",
  };

  const darkBackgroundPatternStyle = {
    backgroundImage: `
      repeating-linear-gradient(45deg, rgba(255, 20, 147, 0.5) 0, rgba(255, 20, 147, 0.1) 2px, transparent 2px, transparent 30px),
      repeating-linear-gradient(-45deg, rgba(0, 255, 255, 0.8) 0, rgba(0, 255, 255, 0.08) 1px, transparent 1px, transparent 25px)
    `,
    backgroundSize: "40px 40px",
  };
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={` antialiased bg-amber-50 dark:bg-neutral-900 text-gray-900 dark:text-gray-50`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Providers>
            <Navbar />
            <div className="backdrop-blur-xs">
              <main className="container mx-auto">
                <Toaster richColors closeButton position="top-center" />
                {children}
              </main>
            </div>
            <Footer />
          </Providers>
        </ThemeProvider>
      </body>
    </html>
  );
}
