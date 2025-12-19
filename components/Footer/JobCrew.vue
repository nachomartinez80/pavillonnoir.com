<template>
  <div class="jobs">
    <h2 class="jobs-title">Join our crew</h2>
    <div class="jobs-connect__link">
      <!--<table>
        <tr>
          <td v-for="(connectLink, index) in connect" :key="index">
            <a class="link-link" :href="`mailto:${connectLink.connect_link}`">
              {{ connectLink.connect_label }}
            </a>
          </td>
        </tr>
      </table> -->
      <div v-for="(connectLink, index) in connect" :key="index" class="bloc">
        <a class="link-link" :href="`mailto:${connectLink.connect_link}`">
          {{ connectLink.connect_label }}
        </a>
      </div>
    </div>
    <div class="jobs-posts">
      <nuxtLink
        v-for="(job, index) in getJobs"
        :key="index"
        :to="`/jobs/${job.slug}`"
        >{{ sanitizeHtml(job.title.rendered) }}
      </nuxtLink>
    </div>
  </div>
</template>
<script>
import { mapGetters } from 'vuex'
export default {
  name: 'JobCrew',
  props: {
    slug: {
      type: String,
      default: '',
    },
  },
  computed: {
    ...mapGetters({
      jobs: 'jobs/jobs',
      connect: 'infos/connect',
    }),
    getJobs() {
      if (this.slug) {
        return this.jobs.filter((job) => job.slug !== this.slug)
      } else {
        return this.jobs
      }
    },
  },
  mounted() {
    this.$store.dispatch('jobs/fetchJobs')
    this.$store.dispatch('infos/fetchInfos')
  },
  methods: {
    sanitizeHtml(unsafe) {
      return unsafe
        .replace(/<br\s*\/?>/g, '\n')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;')
    },
  },
}
</script>
<style lang="scss" scoped>
.jobs {
  position: relative;
  z-index: 98;
  height: 48.75rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background: url(/images/bg-jobcrew.webp) no-repeat center center;
  background-size: cover;
  color: $white;

  @include responsive('phone') {
    height: unset;
    padding-top: 6rem;
    padding-bottom: 3rem;
  }

  &-title {
    @include h1;
  }

  &-connect__link {
    display: flex;
    justify-content: center;
    align-items: center;
    margin-top: 10px;
    margin-bottom: 60px;

    a:last-child {
      /* margin-left: 0.9rem !important; */
    }

    @include responsive('phone') {
      /* margin-bottom: 1rem; */

      .bloc {
        width: max-content !important;
      }
      display: flex;
      /* justify-content: unset; */
      /* align-items: center; */
      /* margin-top: 10px;
      margin-bottom: 60px; */
      column-gap: 30px;

      a:nth-child(3) {
        position: relative;
        /* padding-left: 1rem !important; */
      }

      a:nth-child(2) {
        position: relative;
      }

      a:last-child {
        /* margin-left: 0rem !important;
        margin-right: 1rem !important; */
      }

      a {
        width: max-content !important;
      }
    }

    .link-link {
      @include link;
      color: $white;
      text-decoration: underline;
      transition: font-weight 3s ease-out 100ms;
      display: block;
      width: 80px;
      text-align: center;

      &:hover {
        transition: font-weight 0.3s ease;
        font-weight: 800;
        /* font-family: $IBMPlexMonoBold; */
      }
    }
  }

  &-posts {
    width: 859px;

    display: flex;
    flex-direction: column;

    @media (max-width: 767px) {
      width: 100%;
      padding: 2rem;
    }

    a {
      @include body;
      color: $white;
      text-align: center;
      border-top: 1px solid $white;
      padding: 20px 0;

      &:hover {
        text-decoration: underline;
      }

      &:last-child {
        border-bottom: 1px solid $white;
      }
    }
  }
}
</style>
