// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  css: ['~/assets/css/main.css'],

  vite: {
    plugins: [
      tailwindcss()
    ]
  },

  devtools: { enabled: true },
  modules: ['shadcn-nuxt', '@nuxtjs/color-mode', '@nuxt/fonts'],
  colorMode: {
    classSuffix: ''
  },
  fonts: {
    defaults: {
      weights: [200, 400, 500, 700, 800, 900]
    },
    families: [
      {
        name: 'Montserrat',
        provider: 'google',
      }
    ]
  }
})