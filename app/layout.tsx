import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/providers/ThemeProvider";
import { ToastProvider } from "@/providers/ToastProvider";
import { ReduxProvider } from "@/providers/ReduxProvider";
import { NativeShell } from "@/components/layout/NativeShell";
import { AppSplash } from "@/components/layout/AppSplash";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

// Applies the saved theme before first paint so dark-mode users never see a light flash.
// Must stay in sync with THEME_STORAGE_KEY in providers/ThemeProvider.tsx.
const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem("finance-app-theme")||"system";var d=t==="dark"||(t==="system"&&window.matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.classList.toggle("dark",d);}catch(e){}})();`;

export const metadata: Metadata = {
  title: "Aurum",
  description: "Personal finance management app",
  icons: {
    icon: "/icon-192.png",
    apple: "/apple-icon.png",
  },
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Aurum",
  },
};

export const viewport: Viewport = {
  themeColor: "#f59e0b",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  // Draw under the system bars; layout pads with env(safe-area-inset-*)
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`h-full ${inter.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-full bg-[var(--color-background)] text-[var(--color-foreground)]">
        <ReduxProvider loading={<AppSplash />}>
          <ThemeProvider>
            <ToastProvider>
              <NativeShell>{children}</NativeShell>
            </ToastProvider>
          </ThemeProvider>
        </ReduxProvider>
      </body>
    </html>
  );
}
