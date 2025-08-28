// nuxt.config.ts
export default defineNuxtConfig({
  nitro: { compatibilityDate: '2025-08-28' },
  modules: [
    '@nuxtjs/tailwindcss',
    '@pinia/nuxt',
    '@nuxtjs/supabase',
    '@nuxt/image',
    '@vueuse/nuxt',
    '@nuxtjs/sitemap',
    '@nuxtjs/robots',
    'nuxt-schema-org',
    'nuxt-og-image',
  ],
  sitemap: { siteUrl: process.env.NUXT_PUBLIC_SITE_URL || 'http://localhost:3000', autoLastmod: true },
  robots: {
    groups: [{ userAgent: '*', allow: '/' }],
    sitemap: ['/sitemap.xml'],
  },
  ogImage: { googleFontMirror: true, fonts: ['Inter:400,600'] },

  // >>> HIER: Supabase-Block hinzufügen <<<
  supabase: {
    url: process.env.SUPABASE_URL || process.env.NUXT_PUBLIC_SUPABASE_URL,
    key: process.env.SUPABASE_ANON_KEY || process.env.NUXT_PUBLIC_SUPABASE_ANON_KEY,
    redirect: false
  },

  // runtimeConfig kannst du behalten, ist aber fürs Supabase-Modul nicht nötig
  runtimeConfig: {
    public: {
      supabaseUrl: process.env.NUXT_PUBLIC_SUPABASE_URL,
      supabaseKey: process.env.NUXT_PUBLIC_SUPABASE_ANON_KEY,
    }
  }
})
