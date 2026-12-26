import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://aguesnel.fr",
  trailingSlash: "never",
  build: { format: "file", inlineStylesheets: "always" },
  image: { service: { entrypoint: "astro/assets/services/noop" } },
  redirects: { "/": "/fr" },
  devToolbar: { enabled: false },
});
