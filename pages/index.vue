<template>
  <div>
    <!-- for SEO -->
    <h1 style="display: none">PAVILLON NOIR | CROSS MEDIA PRODUCTION</h1>

    <div v-if="loadingPage">
      <SharedLoading />
    </div>
    <div v-else class="data">
      <LazyHydrate when-visible>
        <!-- when-idle -->
        <HomeHero v-if="cover" :cover="cover" />
      </LazyHydrate>

      <LazyHydrate when-visible>
        <HomeAbout v-if="catchphrases" :catchphrase="catchphrases" />
      </LazyHydrate>

      <LazyHydrate when-visible>
        <HomeShowreel v-if="showreel" :showreel="showreel" />
      </LazyHydrate>

      <LazyHydrate when-visible>
        <HomeLatestNews :projects="getLatestProjects" />
      </LazyHydrate>

      <LazyHydrate when-visible>
        <FooterJobCrew />
      </LazyHydrate>

      <!-- <noscript><img src="https://queue.simpleanalyticscdn.com/noscript.gif" alt=""
        referrerpolicy="no-referrer-when-downgrade" /></noscript>-->
    </div>
  </div>
</template>
<script>
import { mapGetters } from 'vuex'
import LazyHydrate from 'vue-lazy-hydration'
export default {
  name: 'IndexPage',
  components: {
    LazyHydrate,
    HomeHero: () => import('@/components/Home/Hero.vue'),
    HomeAbout: () => import('@/components/Home/About.vue'),
    HomeShowreel: () => import('@/components/Home/Showreel.vue'),
    HomeLatestNews: () => import('@/components/Home/LatestNews.vue'),
    FooterJobCrew: () => import('@/components/Footer/JobCrew.vue'),
  },
  beforeRouteLeave(to, from, next) {
    const nav = document.querySelector('.displayOrNotMenu')
    nav.classList.add('removeNotMenu')

    const footer = document.querySelector('.displayFooter')
    footer.classList.add('removeFooter')

    next()
  },

  data() {
    return {
      loadingPage: true,
    }
  },

  async fetch() {
    await this.$store.dispatch('projects/fetchProjects')
    await this.$store.dispatch('home/fetchHomePageData')
    await this.$store.dispatch('home/setLoadingHomePage', true)
    await this.$store.dispatch('fetchFooterData')
  },

  head: {
    script: [
      {
        src: 'https://scripts.simpleanalyticscdn.com/latest.js',
        defer: true,
        async: true,
        body: true,
      },
    ],
    // noscript: [
    //   {
    //     children: <img src="https://queue.simpleanalyticscdn.com/noscript.gif" alt="" referrerpolicy="no-referrer-when-downgrade" />
    //   }
    // ]
  },

  computed: {
    ...mapGetters({
      cover: 'home/cover',
      catchphrases: 'home/catchphrases',
      showreel: 'home/showreel',
      latestNews: 'home/latestNews',
      loading: 'home/loading',
      filterProjectsByIds: 'projects/filterProjectsByIds',
      loadingHomePage: 'home/loadingHomePage',
    }),

    getLatestProjects() {
      return this.filterProjectsByIds(this.latestNews)
    },
  },

  watch: {
    returnLoading() {
      return this.loadingPage
    },
  },

  beforeMount() {
    // const nav = document.querySelector(".displayOrNotMenu")
    // if (nav !== null) {
    //   nav.classList.add("removeNotMenu")
    // }
    // const footer = document.querySelector(".displayFooter")
    // if (footer !== null) {
    //   footer.classList.add("removeFooter")
    // }
  },

  async mounted() {
    if (screen.lockOrientation) {
      screen.lockOrientation('portrait')
    } else if (screen.mozLockOrientation) {
      screen.mozLockOrientation('portrait')
    } else if (screen.msLockOrientation) {
      screen.msLockOrientation('portrait')
    }

    document.body.style.overflowY = 'hidden'

    this.$store.dispatch('home/setLoadingHomePage', true)

    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0)
    }

    if (window !== undefined) {
      window.onhashchange = function () {
        window.scrollTo(0, 0)

        // const nav = document.querySelector(".displayOrNotMenu")
        // nav.classList.add("removeNotMenu")

        // const footer = document.querySelector(".displayFooter")
        // footer.classList.add("removeFooter")
      }

      window.onbeforeunload = function () {
        window.scrollTo(0, 0)

        // const nav = document.querySelector(".displayOrNotMenu")
        // if (nav !== null) {
        //   nav.classList.remove("removeNotMenu")
        // }

        // const footer = document.querySelector(".displayFooter")

        // if (footer !== null) {
        //   footer.classList.remove("removeFooter")
        // }
      }
    }

    await this.$store.dispatch('projects/fetchProjects')
    await this.$store.dispatch('home/fetchHomePageData')

    this.$store.dispatch('home/setLoadingHomePage', false)
    this.loadingPage = false

    // if (performance.navigation.type === performance.navigation.TYPE_RELOAD) {

    // const nav = document.querySelector(".displayOrNotMenu")
    // if (nav !== null) {
    //   nav.classList.remove("removeNotMenu")
    // }

    // const footer = document.querySelector(".displayFooter")

    // if (footer !== null) {
    //   footer.classList.remove("removeFooter")
    // }
    // }
  },
}
</script>
<style lang="scss" scoped>
.data {
  animation: fadeIn 1s ease-out;
}

@keyframes fadeIn {
  0% {
    opacity: 0.4;
  }

  50% {
    opacity: 0.7;
  }

  100% {
    opacity: 1;
  }
}
</style>
