import type { Metadata } from "next";
import "./globals.css";
import { ResilienceProvider } from "@/context/ResilienceContext";
import SiteShell from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "RESILIO — Digital Resilience Interactive Hub",
  description:
    "An interactive multi-page Next.js platform exploring Digital Resilience: online safety, anti-cyberbullying, screen-time balance, scam detection, password defense, and mindful digital detox.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="light" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Outfit:wght@500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased selection:bg-teal-400/30 selection:text-teal-200">
        <ResilienceProvider>
          <SiteShell>{children}</SiteShell>
        </ResilienceProvider>
      </body>
    </html>
  );
}
