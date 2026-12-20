export default defineResuxConfig({
  css: ["/tailwind.css"],
  modules: [
    "resux:security",
    ["resux:performance", { assetMaxAge: 31536000 }],
    "resuxjs/i18n",
    ["resuxjs/ui", { defaultStyles: true }],
    ["resuxjs/icons", { collections: ["solar"], mode: "svg", lazy: false }],
    ["resuxjs/fonts", {
      google: [{ name: "Inter", weights: [400, 700], display: "swap", strategy: "eager" }],
      preconnect: true,
      strategy: "eager",
      // Tailwind's default mono stack names Liberation Mono, a Linux system font no provider has. Until the framework
      // stops failing a build for a family no provider can serve, the lab names it here so its build can run.
      scan: { ignore: ["Liberation Mono"] },
    }],
    ["./modules/lab.ts", { label: "Resux Lab Bench" }],
  ],
  i18n: {
    defaultLocale: "en",
    fallbackLocale: "en",
    strategy: "prefix_except_default",
    locales: [
      { code: "en", name: "English", dir: "ltr" },
      { code: "ar", name: "العربية", dir: "rtl" },
    ],
    messages: {
      en: "./locales/en.json",
      ar: "./locales/ar.json",
    },
  },
  packages: {
    mode: {
      swiper: "progressive",
      "chart.js": "progressive",
      echarts: "progressive",
      gsap: "progressive",
      animejs: "progressive",
      plyr: "progressive",
      marked: "ssr",
      "date-fns": "ssr",
      "lodash-es": "ssr",
      "highlight.js": "progressive",
      "mapbox-gl": "clientOnly",
    },
    css: {
      swiper: [
        "swiper/css",
        "swiper/css/navigation",
        "swiper/css/pagination",
      ],
      plyr: ["plyr/dist/plyr.css"],
    },
  },
  runtimeConfig: {
    privateSecret: "lab-private-super-secret-99",
    public: {
      appName: "Resux Lab Bench",
      appOrigin: process.env.APP_ORIGIN || "http://localhost:3000",
      image: {
        provider: "resux",
        quality: 82,
        format: "webp",
        densities: [1, 2],
        providers: {
          resux: { baseURL: "/__resux/image" },
        },
      },
    },
  },
  app: {
    head: {
      title: "Resux Lab Bench",
      meta: [
        {
          name: "description",
          content:
            "A full Resux test app with Tailwind, routing, SSR, APIs, middleware, and performance checks.",
        },
        { name: "theme-color", content: "#111827" },
      ],
      link: [{ rel: "icon", href: "/favicon.svg" }],
    },
  },
  routeRules: {
    "/performance": {
      headers: { "x-resux-lab-route": "performance" },
      cache: false,
    },
    "/old-dashboard": {
      redirect: { to: "/", statusCode: 301 },
    },
    "/api/**": {
      headers: { "cache-control": "no-store" },
      cors: true,
    },
  },
  projectType: "education",
  halalAI: {
    enabled: true,
    // The /media test page renders about 950 KB of HTML; the default 256,000-character cap would withhold it with 451.
    runtimeScanMaxCharacters: 2_000_000,
  }
});