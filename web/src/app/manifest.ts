import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Apex Roofing Co.",
    short_name: "Apex Roofing",
    description: "Expert roofing services in Manchester and surrounding areas.",
    start_url: "/",
    display: "standalone",
    background_color: "#faf8f5",
    theme_color: "#0f1923",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
