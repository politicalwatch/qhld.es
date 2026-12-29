import svgLoader from "vite-svg-loader";

const svgoConfig = {
  plugins: [
    {
      name: "preset-default",
      params: {
        overrides: {
          removeViewBox: false,
        },
      },
    },
  ],
};

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  ssr: true,

  site: {
    url: process.env.NUXT_PUBLIC_SITE_URL || 'https://www.quehacenlosdiputados.es',
    name: 'Qué hacen los diputados',
    defaultLocale: 'es',
    description: 'Que todos los días sean de puertas abiertas en el Congreso de los Diputados',
  },

  app: {
    pageTransition: { name: 'page', mode: 'out-in' },
    head: {
      htmlAttrs: { lang: 'es' },
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
      ],
      meta: [
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:site', content: '@QHLD_' },
        { name: 'twitter:creator', content: '@QHLD_' },
      ],
    },
  },

  // Bundled by @nuxtjs/seo, not used here
  aiReady: false,
  skewProtection: false,

  sitemap: {
    // Increase cache from default 10min — data updates at most daily.
    cacheMaxAgeSeconds: 3600,
    sitemaps: {
      // Static/app-discovered pages, minus noindex legal pages (those shouldn't be submitted)
      pages: {
        includeAppSources: true,
        exclude: ['/aviso-legal', '/politica-de-cookies', '/politica-de-privacidad'],
      },
      // Dynamic entity pages (deputies, groups, topics)
      entities: {
        sources: ['/api/__sitemap__/entities'],
      },
      // Recent initiatives (~2,000 newest, 24h cached). Full inclusion deferred to FastAPI migration.
      initiatives: {
        sources: ['/api/__sitemap__/initiatives'],
      },
    },
  },

  runtimeConfig: {
    public: {
      backendUrl:
        process.env.NUXT_PUBLIC_BACKEND_URL || "http://localhost:5000",
      homebuilderUrl:
        process.env.NUXT_PUBLIC_HOMEBUILDER_URL ||
        "https://homebuilder.quehacenlosdiputados.es",
      knowledgebase: process.env.NUXT_PUBLIC_KNOWLEDGEBASE || "politicas",
      useAlerts: process.env.NUXT_PUBLIC_USE_ALERTS === "true",
      shortname: process.env.NUXT_PUBLIC_SHORTNAME || "qhld",
      // Top banner. Overridden at runtime by NUXT_PUBLIC_DISCLAIMER_* (no rebuild needed).
      disclaimer: {
        text: "",
        url: "",
        closable: true,
      },
    },
  },

  gtag: {
    initCommands: [
      ["consent", "default", {
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
        analytics_storage: "denied",
        wait_for_update: 500,
      }],
    ],
  },

  cookieControl: {
    locales: ["es"],
    // 6-month consent expiry (AEPD-aligned), overrides 1yr default
    cookieExpiryOffsetMs: 1000 * 60 * 60 * 24 * 180,
    localeTexts: {
      es: {
        // Override module default: removes non-compliant implied-consent sentence
        bannerDescription: "Utilizamos cookies propias y de terceros para mostrarle la página web y comprender cómo la utiliza, con el fin de mejorar nuestros servicios. Puede aceptarlas, rechazarlas o configurar sus preferencias.",
        // Unambiguous reject label per AEPD (default: "Aceptar solo las necesarias")
        acceptNecessary: "Rechazar",
        declineAll: "Rechazar todo",
      },
    },
    colors: {
      checkboxInactiveBackground: "#d0d0d0",
      checkboxActiveBackground: "#1d1d1b",
      barButtonHoverBackground: "#a3d5c8",
      barButtonHoverColor: "#000",
    },
    cookies: {
      necessary: [
        {
          id: "callout",
          name: { es: "Preferencias de visualización" },
          description: { es: "Recuerda que ha cerrado el aviso de cumpleaños de la página de diputados para no volver a mostrarlo ese día. Caduca a los 2 días." },
          links: { "/politica-de-cookies": "Política de cookies" },
          targetCookieIds: ["qhld-birthday-closed"],
        },
      ],
      optional: [
        {
          id: "ga",
          name: { es: "Google Analytics" },
          description: { es: "Cookies de analítica. Nos ayudan a entender cómo se usa el sitio." },
          links: { "/politica-de-cookies": "Política de cookies" },
          targetCookieIds: ["_ga", "_gid", "_gat", "_ga_E3P8ZBBM2R"],
        },
      ],
    },
  },

  modules: [
    "@nuxt/ui",
    "@nuxt/image",
    "@nuxt/fonts",
    "@nuxt/icon",
    "@nuxtjs/seo",
    '@vueuse/nuxt',
    'nuxt-gtag',
    '@dargmuesli/nuxt-cookie-control',
  ],

  colorMode: {
    preference: 'light',
    fallback: 'light',
  },

  image: {
    domains: ["www.congreso.es"],
    format: ["webp"],
    quality: 80,
    none: {},
  },

  icon: {
    serverBundle: "local",
  },

  fonts: {
    families: [
      { name: 'Fjalla One', provider: 'google', weights: [400] },
      { name: 'Rubik', provider: 'google', weights: [300, 400, 500] },
    ],
  },

  devtools: {
    enabled: true
  },

  css: ["~/styles/App.scss", "~/assets/css/main.css"],

  vite: {
    plugins: [svgLoader({ svgoConfig })],
    css: {
      preprocessorOptions: {
        scss: {
          silenceDeprecations: ["import"],
          additionalData: `@use "sass:math"; @import "@/styles/resources";`,
        },
      },
    },
  },

  routeRules: {
    // TEMPORAL: la portada redirige al listado de diputados. Quitar para recuperar la Home.
    "/": { redirect: { to: "/diputados", statusCode: 302 } },
    "/huella": { redirect: { to: "/indice-actividad-parlamentaria", statusCode: 301 } },
  },

  nitro: {
    preset: "node-server",
    compressPublicAssets: true,
  },
});
