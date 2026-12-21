import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Adrien Guesnel · Freelance Senior Full Stack Developer",
    short_name: "Adrien Guesnel",
    orientation: "portrait-primary",
    description:
      "Portfolio of Adrien Guesnel, freelance senior full stack developer (Node.js, TypeScript, React).",
    start_url: "/",
    display: "standalone",
    background_color: "#FFF5E1",
    theme_color: "#FFF5E1",
    lang: "en",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
