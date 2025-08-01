import tailwindcss from '@tailwindcss/vite';

// https://nuxt.com/docs/api/configuration/nuxt-config
/* eslint-disable nuxt/nuxt-config-keys-order */
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',

  css: ['~/assets/css/tailwind.css'],

  devtools: { enabled: true },

  eslint: {
    config: {
      stylistic: true,
    },
  },

  modules: ['@nuxt/eslint', 'shadcn-nuxt'],

  shadcn: {
    /**
     * Directory that the component lives in.
     * @default "./components/ui"
     */
    componentDir: './app/components/ui',
    /**
     * Prefix for all the imported component
     */
    prefix: 'UI',
  },

  vite: {
    plugins: [tailwindcss()],
  },
});
