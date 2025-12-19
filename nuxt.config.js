import { config as loadEnv } from 'dotenv'
import { resolve } from 'path'

const dotenvFilename =
  process.env.NODE_ENV === 'production' ? '.env' : '.env.local'

loadEnv({ path: resolve(process.cwd(), dotenvFilename), override: true })

const isProd = process.env.NODE_ENV === 'production'
const pnApiBaseUrl = isProd
  ? process.env.PN_API_BASE_URL_PROD || process.env.PN_API_BASE_URL
  : process.env.PN_API_BASE_URL_LOCAL || process.env.PN_API_BASE_URL

export default {
  publicRuntimeConfig: {
    backendBaseUrlLocal: process.env.BACKEND_BASE_URL_LOCAL,
    backendBaseUrlProd: process.env.BACKEND_BASE_URL_PROD,
    pnApiBaseUrl,
  },
  image: {
    domains: [
      'localhost',
      process.env.BACKEND_BASE_URL,
      'https://pavillonnoir-odqz3.ondigitalocean.app',
    ],
    alias: {
      pavillonnoir: process.env.BACKEND_BASE_URL,
    },
  },
  // Global page headers: https://go.nuxtjs.dev/config-head
  head: {
    title: 'PAVILLON NOIR | CROSS MEDIA PRODUCTION',
    // description :
    htmlAttrs: {
      lang: 'en',
    },
    meta: [
      { charset: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { hid: 'description', name: 'description', content: '' },
      // { name: 'format-detection', content: 'telephone=no' },
      {
        name: 'viewport',
        content:
          'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no,viewport-fit=cover',
      },
    ],
    link: [{ rel: 'icon', type: 'image/x-icon', href: '/logo.ico' }],
  },
  // Global CSS: https://go.nuxtjs.dev/config-css
  css: ['~assets/scss/main.scss'],

  styleResources: {
    scss: ['~assets/scss/main.scss'],
  },

  loading: true,
  // Google Fonts
  googleFonts: {
    families: {
      'IBM Plex Mono': ['400'],
    },
    display: 'swap',
    prefetch: true,
    preconnect: true,
  },

  // Plugins to run before rendering page: https://go.nuxtjs.dev/config-plugins
  plugins: [
    { src: '~/plugins/vue-video', ssr: false },
    { src: '~~/node_modules/vue-rellax/lib/nuxt-plugin', ssr: false },
    { src: '~/plugins/vuex-persist', ssr: false },
    { src: '~/plugins/vue-carousel', ssr: false },
    '~/plugins/wp.js', // 👈 our custom WP plugin
  ],

  // Auto import components: https://go.nuxtjs.dev/config-components
  components: [
    { path: '~/components', prefix: '' },
    { path: '~/components/Home', prefix: 'Home' },
    { path: '~/components/Header', prefix: 'Header' },
    { path: '~/components/Cards', prefix: 'Cards' },
    { path: '~/components/Blocks', prefix: 'Blocks' },
    { path: '~/components/TheAgency', prefix: 'TheAgency' },
  ],

  // sitemap: true,
  // sitemap: {
  //   hostname: process.env.SITEMAP_HOSTNAME,
  // },
  sitemap: {
    hostname: process.env.BACKEND_BASE_URL,
  },
  target: 'static',
  ssr: false,
  wp: {
    sitemap: false,
  },
  server: {
    port: process.env.VUE_NUXT_SERVER_PORT || 8080,
    host: process.env.VUE_NUXT_SERVER_HOST || '0.0.0.0',
  },
  // Modules for dev and build (recommended): https://go.nuxtjs.dev/config-modules
  buildModules: [
    '@nuxt/components',
    // '@nuxtjs/eslint-module',
    '@nuxtjs/stylelint-module',
    '@nuxtjs/style-resources',
    '@nuxtjs/google-fonts',
    'nuxt-lazysizes',
    'vue-ssr-carousel/nuxt',
    'nuxt-robots-module',
    // '@nuxt/image',
    '@nuxtjs/sitemap',
    ['@nuxtjs/dotenv', { filename: dotenvFilename }],
  ],

  // Modules: https://go.nuxtjs.dev/config-modules
  modules: [
    // https://go.nuxtjs.dev/bootstrap
    'bootstrap-vue/nuxt',
    // https://go.nuxtjs.dev/axios
    '@nuxtjs/axios',
    // [
    //   'wp-nuxt',
    //   {
    //     endpoint: process.env.BACKEND_BASE_URL + '/wp-json',
    //     extensions: true,
    //     username: process.env.NUXT_ENV_USERNAME,
    //     password: process.env.NUXT_ENV_PASSWORD,
    //   },
    // ],
    'nuxt-ssr-cache',
    'nuxt-robots-module',
    // '@nuxt/image',
    '@nuxtjs/sitemap',
  ],
  robots: {
    /* module options */
    UserAgent: '*',
    Disallow: '',
  },

  bootstrapVue: {
    icons: false,
  },

  // Axios module configuration: https://go.nuxtjs.dev/config-axios
  axios: {
    // Workaround to avoid enforcing hard-coded localhost:3000: https://github.com/nuxt-community/axios-module/issues/308
    baseURL: process.env.API_URL,
  },
  router: {
    middleware: 'maintenance',
  },

  // Build Configuration: https://go.nuxtjs.dev/config-build
  build: {
    collapseBooleanAttributes: true,
    decodeEntities: true,
    minifyCSS: true,
    minifyJS: true,
    processConditionalComments: true,
    removeEmptyAttributes: true,
    removeRedundantAttributes: true,
    trimCustomFragments: true,
    useShortDoctype: true,
    optimizeCSS: true,
    minimize: true,
    extractCSS: true,
    optimization: {
      splitChunks: {
        chunks: 'all',
        cacheGroups: {
          styles: {
            name: 'styles',
            test: /\.(css|vue)$/,
            chunks: 'all',
            enforce: true,
          },
        },
      },
    },
  },
}
