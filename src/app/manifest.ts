import type { MetadataRoute } from "next";

// Lets players put the game on their home screen
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Between Us",
    short_name: "Between Us",
    description: "Truth or dare and question cards for two people.",
    start_url: "/play",
    scope: "/",
    display: "standalone",
    background_color: "#0A101E",
    theme_color: "#0A101E",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
