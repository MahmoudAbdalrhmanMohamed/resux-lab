import { defineNitroConfig } from "resuxjs/nitro-config";

const mediaFixtureCacheHeaders = {
  "cache-control": "public, max-age=86400",
  "cdn-cache-control": "public, max-age=604800",
  "vercel-cdn-cache-control": "public, max-age=604800"
};

const prerenderedPageCacheHeaders = {
  "cache-control": "public, max-age=0, must-revalidate",
  "cdn-cache-control": "public, max-age=31536000, immutable",
  "vercel-cdn-cache-control": "public, max-age=31536000, immutable"
};

export default defineNitroConfig({
  cloudflare: {
    nodeCompat: true
  },
  alias: {
    "@": process.cwd(),
    "~": process.cwd()
  },
  compatibilityDate: "2026-05-02",
  ignore: ["modules/**", "plugins/**", "middleware/**", "api/**", "routes/**"],
  scanDirs: [".resux-nitro"],
  publicAssets: [
    {
      dir: "public",
      baseURL: "/"
    },
    {
      dir: ".resux/public",
      baseURL: "/",
      fallthrough: true
    },
    {
      dir: ".resux/client",
      baseURL: "/__resux",
      fallthrough: true
    }
  ],
  serverAssets: [
    {
      baseName: "resux",
      dir: ".resux/server"
    }
  ],
  handlers: [
    {
      route: "/**",
      handler: "./.resux-nitro/handler.ts"
    }
  ],
  routeRules: {
    "/__resux/route": {
      headers: {
        "cache-control": "no-store"
      }
    },
    "/__resux/dev-events": {
      headers: {
        "cache-control": "no-store"
      }
    },
    "/__resux/plugins/**": {
      headers: {
        "cache-control": "no-store"
      }
    },
    "/__resux/middleware/**": {
      headers: {
        "cache-control": "no-store"
      }
    },
    "/__resux/image": {
      headers: {
        "cache-control": "public, max-age=31536000, immutable"
      }
    },
    "/media": {
      headers: prerenderedPageCacheHeaders
    },
    "/media-test/images/**": {
      headers: mediaFixtureCacheHeaders
    },
    "/media-test/videos/**": {
      headers: mediaFixtureCacheHeaders
    },    "/__resux/runtime/**": { headers: { "cache-control": "public, max-age=31536000, immutable" } },    "/__resux/chunks/**": { headers: { "cache-control": "public, max-age=31536000, immutable" } },    "/__resux/assets/**": { headers: { "cache-control": "public, max-age=31536000, immutable" } },
    "/api/**": {
      headers: {
        "cache-control": "no-store"
      }
    },
    "/**": {
      headers: {
        "cache-control": "no-store"
      }
    }
  },
  prerender: {
    crawlLinks: false,
    routes: ["/media"]
  }
});
