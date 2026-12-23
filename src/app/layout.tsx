import type { Metadata } from "next";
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

export const metadata: Metadata = {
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
