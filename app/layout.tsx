import type { Metadata, Viewport } from "next";
import { Inter, Bebas_Neue } from "next/font/google";
import "./globals.css";
import { siteUrl } from "@/lib/site-url";
import { LanguageProvider } from "@/context/LanguageContext";
import { LoyaltyProvider } from "@/context/LoyaltyContext";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#0a0a0a",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Chicho Barbershop | Barbershop in Trenton, NJ",
  description: "Book haircuts, fades and beard trims at Chicho Barbershop in Trenton, NJ. Walk-ins welcome at 869 E State St.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${bebasNeue.variable}`}>
        <LanguageProvider>
          <LoyaltyProvider>
            {children}
          </LoyaltyProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
