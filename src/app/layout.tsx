import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Geist } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import LottieBackground from "@/components/LottieBackground";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const cormorant = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

export const viewport: Viewport = { themeColor: "#0A101E" };

export const metadata: Metadata = {
  metadataBase: new URL("https://between-us-game-nine.vercel.app"),
  openGraph: { siteName: "Between Us", type: "website" },
  twitter: { card: "summary_large_image" },
  title: { default: "Between Us: truth or dare and question cards for two", template: "%s | Between Us" },
  description: "Truth or dare and question cards for two people, on one phone or far apart. Free, with no sign-up.",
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
      </body>
    </html>
  );
}
