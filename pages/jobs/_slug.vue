<!-- eslint-disable vue/no-v-html -->
<template>
  <div>
    <div v-if="loadingJob">
      <SharedLoadingPage />
    </div>
    <div v-else class="job">
      <main v-if="job" class="single-job-title flex">
        <div class="single-job-title__container">
          <p class="sub-title">Jobs</p>
          <h2 class="single-job__title" v-html="job && job.title.rendered"></h2>
        </div>
      </main>
      <main
        v-if="job"
        class="single-job d-flex flex-wrap justify-content-between main2"
      >
        <div class="col-md-12 col-lg-6 job-infos">
          <div
            class="single-job__content-infos"
            v-html="job.acf.description"
          ></div>
        </div>
        <div class="col-md-12 col-lg-6 det">
          <div
            class="single-job__content-details"
            v-html="job.acf.requirements"
          ></div>
          <a :href="`mailto:${job.acf.mailto}`" class="single-job__apply"
            >Apply</a
          >
        </div>
      </main>
    </div>
    <FooterJobCrew :slug="$route.params.slug" />
  </div>
</template>

<script>
import { mapGetters } from 'vuex'
export default {
  name: 'JobsPage',
  beforeRouteLeave(to, from, next) {
    const nav = document.querySelector('.displayOrNotMenu')
    nav.classList.add('removeNotMenu')
    const footer = document.querySelector('.displayFooter')
    footer.classList.add('removeFooter')
    next()
  },
  data() {
    return {
      loadingJob: true,
    }
  },
  computed: {
    ...mapGetters({
      jobBySlug: 'jobs/jobBySlug',
      jobs: 'jobs/jobs',
    }),
    job() {
      const job = this.jobs && this.jobBySlug(this.$route.params.slug)
      return job
    },
  },
  mounted() {
    this.executeData()

    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0)
    }

    if (typeof window !== 'undefined') {
      window.onhashchange = function () {
        window.scrollTo(0, 0)
      }

      window.onbeforeunload = function () {
        window.scrollTo(0, 0)
      }
    }

    // if (performance.navigation.type === performance.navigation.TYPE_RELOAD) {
    //   const nav = document.querySelector(".displayOrNotMenu")
    //   if (nav !== null) {
    //     nav.classList.remove("removeNotMenu")
    //   }

    //   const footer = document.querySelector(".displayFooter")

    //   if (footer !== null) {
    //     footer.classList.remove("removeFooter")
    //   }
    // }
  },

  methods: {
    async executeData() {
      await this.$store.dispatch('jobs/fetchJobs')
      this.loadingJob = false

      const nav = document.querySelector('.displayOrNotMenu')
      nav.classList.remove('removeNotMenu')

      const footer = document.querySelector('.displayFooter')
      footer.classList.remove('removeFooter')

      if (typeof window !== 'undefined') {
        window.scrollTo(0, 0)
      }
    },
  },
}
</script>
<style lang="scss">
.job {
  @media only screen and (max-width: 992px) {
    margin-left: 2rem;
    margin-right: 2rem;
  }

  .det {
    padding: 0;
  }
  .main2 {
    @include responsive('k4') {
      margin-top: 130px;
    }
    @include responsive('desktop') {
      margin-top: 100px;
    }
    @include responsive('widescreen') {
      margin-top: 120px;
    }
    @include responsive('phone') {
      margin-top: 0px;
      margin-bottom: 3rem;
    }
  }
}

.single-job-title {
  &__container {
    p {
      font-family: 'IBM Plex Mono' !important;
    }

    @include responsive('k4') {
      position: fixed;
      top: 150px;
    }
    @include responsive('desktop') {
      position: fixed;
      top: 130px;
    }
    @include responsive('widescreen') {
      position: fixed;
      top: 140px;
    }

    @include responsive('tablet') {
      position: unset;
      top: unset;
    }

    @include responsive('phone') {
      position: relative;
      top: 0;
      p {
        display: none;
      }
    }
  }
  /* p, */
  /* h2 {
    padding: 0;
  } */
  p {
    font-family: 'IBM Plex Mono Bold';
    padding-bottom: 34px;
  }
  @include responsive('k4') {
    /* padding: 256px calc(7.5rem * 0.75) 0 calc(7.5rem * 0.75); */
    padding: 256px calc(7.5rem * 0.75) calc(7.5rem * 0.75) calc(7.5rem * 0.75);
  }

  /* @include responsive('fullhd') {
   padding: 256px calc(7.5rem * 0.75) 0 calc(7.5rem * 0.75);
 } */

  @include responsive('widescreen') {
    /* padding: 256px calc(7.5rem * 0.75) 0 calc(7.5rem * 0.75); */
    padding: 256px calc(7.5rem * 0.64) calc(7.5rem * 0.64) calc(7.5rem * 0.64);
  }

  @include responsive('desktop') {
    /* padding: 256px calc(7.5rem * 0.64) 0 calc(7.5rem * 0.64); */
    padding: 256px calc(7.5rem * 0.51) calc(7.5rem * 0.51) calc(7.5rem * 0.51);
  }

  @include responsive('tablet') {
    /* padding: 157px calc(7.5rem * 0.51) 0 calc(7.5rem * 0.64); */
    padding: 157px calc(7.5rem * 0.38) calc(7.5rem * 0.38) calc(7.5rem * 0.38);
  }

  @include responsive('phone') {
    padding: 157px 9px 0 9px;
  }
}

.single-job {
  padding: 0rem 7.5rem 9.375rem 7.5rem;
  position: relative;

  &__title {
    @include h1;
    margin-bottom: 2.125rem;
  }
  &__content {
    padding: 0;

    &-infos {
      padding: 0;
      @include job-content;
      color: $primary;
      text-transform: uppercase;
      letter-spacing: 1px;

      strong {
        font-family: 'IBM Plex Mono Bold';
      }

      @include responsive('k4') {
        position: fixed;
      }
      @include responsive('widescreen') {
        position: fixed;
      }

      @include responsive('tablet') {
        margin-bottom: 2.5rem;
        position: relative;
      }

      @include responsive('phone') {
        margin-bottom: 2.5rem;
        position: relative;
      }
    }
    &-details {
      @include body;
      /* text-align: justify; */
      padding: 0;
      strong {
        font-family: 'IBM Plex Mono Bold';
      }
      color: $primary;
      margin-bottom: 7.5rem;
      @include responsive('phone') {
        margin-bottom: 2.5rem;
      }
      letter-spacing: 1px;
      p {
        margin-bottom: 1.875rem !important;
      }
    }
    .opacity-none {
      opacity: 0;
      @include responsive('phone') {
        display: none;
      }
    }
  }
  &__apply {
    @include link;
    text-decoration: underline;
    color: $primary;
    /* margin-bottom: 6rem; */
    &:hover {
      font-family: $IBMPlexMonoBold;
      color: unset !important;
    }
  }
  .job-infos {
    flex-direction: column;
    z-index: -1;
    padding: 0;

    @media (max-width: 992) {
      position: relative;
    }

    /* @media (min-width: 912px) {
      position: relative !important;
    } */

    @media (max-width: 770px) {
      position: relative;
    }
  }
  @include responsive('k4') {
    /* padding: 0 calc(7.5rem * 0.75) calc(7.5rem * 0.75) calc(7.5rem * 0.75); */
    padding: 0 calc(7.5rem * 0.75) calc(7.5rem * 0.75) calc(7.5rem * 0.75);
  }

  @include responsive('widescreen') {
    /* padding: 0 calc(7.5rem * 0.75) calc(7.5rem * 0.75) calc(7.5rem * 0.75); */
    padding: 0 calc(7.5rem * 0.64) calc(7.5rem * 0.64) calc(7.5rem * 0.64);
  }

  @include responsive('desktop') {
    /* padding: 0 calc(7.5rem * 0.64) calc(7.5rem * 0.64) calc(7.5rem * 0.64); */
    padding: 0 calc(7.5rem * 0.51) calc(7.5rem * 0.51) calc(7.5rem * 0.51);
  }

  @include responsive('tablet') {
    /* padding: 0 calc(7.5rem * 0.51) calc(7.5rem * 0.51) calc(7.5rem * 0.64); */
    /* padding: 0 calc(7.5rem    * 0.75); */
    padding: 0 calc(7.5rem * 0.38) calc(7.5rem * 0.38) calc(7.5rem * 0.38);
  }

  @include responsive('phone') {
    padding: 0 9px calc(9.375rem * 0.36) 9px;
  }
  .transparent {
    opacity: 0;
    margin-top: 30px;
    @include responsive('phone') {
      display: none;
    }
  }
  .sub-title {
    @include body;
    margin-bottom: 30px !important;
  }
}
</style>
