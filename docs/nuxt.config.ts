export default defineNuxtConfig({
  extends: ['docus'],
  modules: ['@nuxtjs/plausible', '@nuxtjs/i18n'],
  css: ['~/assets/css/main.css'],
  site: {
    name: 'DBCube Documentation',
  },
  compatibilityDate: '2025-07-18',
  i18n: {
    defaultLocale: 'en',
    locales: [{
      code: 'en',
      name: 'English'
    }, {
      code: 'es',
      name: 'Español'
    }]
  },
  content: {
    locales: ['en', 'es'],
    defaultLocale: 'en'
  },
  llms: {
    domain: 'http://localhost:3000',
    title: 'DBCube Documentation',
    description: 'The modern database toolkit for JavaScript & TypeScript for Now',
    full: {
      title: 'DBCube Documentation',
      description: 'Powerful, lightweight ORM and query builder that combines JavaScript developer experience with Rust performance.',
    },
  },
})
