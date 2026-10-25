import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/shared/theme-provider";
import { AppHydrator } from "@/components/shared/app-hydrator";
import { Header } from "@/components/shared/header";
import { Footer } from "@/components/shared/footer";
import { BottomNav } from "@/components/shared/bottom-nav";
import { Toaster } from "@/components/ui/sonner";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "https://socialfinder.co"),
  title: {
    default: "SOCIAL FINDER - Descubre negocios reales, compra con más confianza",
    template: "%s | SOCIAL FINDER",
  },
  description:
    "SOCIAL FINDER organiza negocios que venden por Instagram, WhatsApp y redes sociales para que compradores los encuentren, comparen y contacten con más seguridad.",
  keywords: [
    "SOCIAL FINDER",
    "COFRE",
    "negocios",
    "Colombia",
    "Cartagena",
    "WhatsApp",
    "Instagram",
    "confianza",
    "marketplace",
    "tiendas verificadas",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "SOCIAL FINDER - Descubre negocios reales, compra con más confianza",
    description:
      "Descubre, compara y contacta con tiendas verificadas en redes sociales y compra con protección y acuerdo claro COFRE.",
    url: "https://socialfinder.co",
    siteName: "SOCIAL FINDER",
    locale: "es_CO",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SOCIAL FINDER - Descubre negocios reales, compra con más confianza",
    description:
      "Descubre y contacta con negocios reales que venden por redes sociales en Colombia.",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/logo.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body
        className={`${inter.variable} font-sans antialiased bg-background text-foreground`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <AppHydrator>
            <div className="min-h-screen flex flex-col overflow-x-hidden">
              <Header />
              <main className="flex-1 pb-20 lg:pb-0">{children}</main>
              <Footer />
              <BottomNav />
            </div>
          </AppHydrator>
          <Toaster position="bottom-right" />
        </ThemeProvider>
      </body>
    </html>
  );
}
