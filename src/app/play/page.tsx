import type { Metadata } from "next";
import Game from "@/components/Game";

// The preview is mostly seen on invite links
export const metadata: Metadata = {
  title: "Play",
  openGraph: {
    siteName: "Between Us",
    type: "website",
    title: "You’re invited to play Between Us",
    description: "Truth or dare and question cards for two. Open the link and add your name to join.",
    images: { url: "/opengraph-image.jpg", width: 1200, height: 630 }, // a page with its own openGraph does not get the shared image
  },
};

export default function Page() {
  return <Game />;
}
