<template>
  <div>
    <SharedLandscape v-if="display" />
    <HeaderDesktop />
    <div class="content">
      <Nuxt />
    </div>
    <FooterDesktop />
  </div>
</template>
<script>
import { mapGetters } from 'vuex'
export default {
  name: 'DefaultLayout',
  data() {
    return {
      loadFooter: false,
      display: false,
    }
  },

  head() {
    return {
      meta: [
        // {
        //   hid: 'robots',
        //   name: 'robots',
        //   content: 'noindex'
        // },
        {
          hid: 'description',
          name: 'description',
          content: `Agile network of production experts, Pavillon Noir federates the sharpest creative talents.`,
        },
      ],
    }
  },

  computed: {
    ...mapGetters({
      loadingHomePage: 'home/loadingHomePage',
      loadingAgencyPage: 'agency/loadingAgencyPage',
    }),
  },

  mounted() {
    this.checkOrientation()
    window.addEventListener('resize', this.checkOrientation)
  },

  methods: {
    checkOrientation() {
      const phone = screen.width <= 900
      if (phone) {
        // const portrait = screen?.orientation?.type?.startsWith('portrait');
        const portrait = window.matchMedia('(orientation: portrait)').matches

        if (portrait) {
          this.display = false
        } else {
          this.display = true
        }
      } else {
        this.display = false
      }
    },
  },
}
</script>
<style lang="scss">
.content {
  min-height: 100vh;
}
.footer-item__phone,
.hamburger-infos__phone {
  display: none;
}
.design-desktop .footer-item__social {
  padding-left: 1.3rem;
}
</style>
