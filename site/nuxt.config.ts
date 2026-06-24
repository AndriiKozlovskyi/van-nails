// nuxt.config.ts
export default defineNuxtConfig({
  compatibilityDate: "2024-04-03",
  modules: ["@nuxtjs/tailwindcss", "@nuxt/image"],
  css: ["~/assets/css/main.css"],
  app: {
    head: {
      htmlAttrs: {
        lang: "de",
      },
      title: "Nagelstudio Hamburg – Maniküre & Gel Nägel | Vãn Nails",
      meta: [
        { charset: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1.0" },
        {
          name: "description",
          content:
            "Vãn Nails in Hamburg-Eimsbüttel: Maniküre, Pediküre & Gel-Nägel. Pediküre mit French Gel ab 47 € inkl. Massage. Termin per WhatsApp, oft noch am selben Tag.",
        },
        { name: "robots", content: "index, follow" },
        {
          property: "og:title",
          content: "Nagelstudio Hamburg – Maniküre & Gel Nägel | Vãn Nails",
        },
        {
          property: "og:description",
          content:
            "Vãn Nails in Hamburg-Eimsbüttel: Maniküre, Pediküre & Gel-Nägel. Pediküre mit French Gel ab 47 € inkl. Massage. Termin per WhatsApp, oft noch am selben Tag.",
        },
        { property: "og:type", content: "website" },
        { property: "og:url", content: "https://example.com" },
        { property: "og:locale", content: "de_DE" },
      ],
      link: [
        { rel: "canonical", href: "https://example.com" },
        { rel: "icon", type: "image/x-icon", href: "/favicon.ico" },
      ],
    },
  },
});