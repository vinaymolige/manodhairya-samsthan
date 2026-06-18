import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Manodhairya Samsthanam",
    short_name: "Manodhairya",
    description: "Accessibility-first NGO platform for blind and visually impaired students.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0f766e",
    icons: []
  };
}

