import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Geist } from "next/font/google";
import "./globals.css";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";
import LottieBackground from "@/components/LottieBackground";
import VisitorStats from "@/components/VisitorStats";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const cormorant = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

export const viewport: Viewport = { themeColor: "#0A101E" };

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  // Proves to Google Search Console who owns the site. Without it the owner loses access there
  verification: { google: "OZiHZEyd_SBXszTQbs3q7spMWXtqb95r5_BNGpJmgD0" },
  openGraph: { siteName: "Between Us", type: "website" },
  twitter: { card: "summary_large_image" },
  title: { default: "Free Online Games for Couples, Near or Far | Between Us", template: "%s | Between Us" },
  description: "Play truth or dare and question cards for two, on one phone or far apart. Free in your browser, with no sign-up and nothing to install.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn(cormorant.variable, "font-sans", geist.variable)} suppressHydrationWarning>
      <body className="font-sans antialiased text-text-main">
        <LottieBackground />
        {children}
        <VisitorStats />
      </body>
    </html>
  );
}
