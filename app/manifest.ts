import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Simamia Chombo",
    short_name: "Simamia Chombo",
    description: "App ya mikataba ya pikipiki, bajaji na guta.",
    lang: "sw",
    start_url: "/",
    display: "browser",
    background_color: "#ffffff",
    theme_color: "#0f9d8a",
    icons: [{ src: "/icon.png", sizes: "512x512", type: "image/png" }],
  };
}
