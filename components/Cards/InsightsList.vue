<!-- eslint-disable vue/no-v-html -->
<template>
  <div v-show="insight" class="insight">
    <!-- <NuxtLink class="link" :to="`/projects/${this.project.slug}`"> -->
    <!-- @click="goToSingleProject()" -->
    <!-- <div @click="goToSingleProject()"> -->
    <a
      class="link"
      :href="`/insights/${project.slug}`"
      @click="goToSingleProject($event)"
    >
      <div
        :class="fromhome ? 'card-image' : 'card-image image-fixed'"
        @mouseover="showFilter"
        @mouseleave="hideFilter"
      >
        <div v-if="lazyloading" class="loading-image"></div>

        <img
          class="embedded"
          :src="
            (project._embedded['wp:featuredmedia'] &&
              project._embedded['wp:featuredmedia'][0].source_url) ||
            ''
          "
          provider="static"
          @load="loadImage"
        />
        <div
          :class="
            direction === 'right'
              ? 'project-client transform-right'
              : 'project-client transform-left'
          "
          :style="showfilter && 'transform: scale(1)'"
        >
          <div class="project-client__logo-container">
            <b-img-lazy
              v-if="project.acf.logo_client"
              :src="project.acf.logo_client.sizes.medium"
              fluid
              alt="Logo  Client"
              class="project-client__logo"
            >
            </b-img-lazy>
          </div>
        </div>
      </div>
      <div
        :class="
          direction === 'right'
            ? 'project-details right'
            : 'project-details left'
        "
      >
        <div class="project-text cl">
          <p>
            <span
              v-for="client in project.pure_taxonomies.client"
              :key="client.slug"
              class="project-text__client"
              >{{
                client.name +
                `${
                  client.name !==
                  project.pure_taxonomies.client.slice(-1)[0].name
                    ? ','
                    : ''
                }`
              }}
            </span>
          </p>
          <h1
            v-if="!fromhome"
            class="project-text__title"
            :style="showfilter && 'text-decoration:underline'"
            @mouseover="showFilter"
            @mouseleave="hideFilter"
            v-html="title || 'Insight title'"
          ></h1>
          <h3
            v-if="fromhome"
            class="project-text__title"
            :style="showfilter && 'text-decoration:underline'"
            @mouseover="showFilter"
            @mouseleave="hideFilter"
            v-html="title || 'Insight title'"
          ></h3>
        </div>
      </div>
    </a>
    <!-- </div> -->
  </div>
</template>
<script>
import { mapGetters } from 'vuex'
export default {
  name: 'CardsProject',
  props: {
    project: {
      type: Object,
      required: true,
    },
    fromhome: {
      type: Boolean,
      default: false,
    },
    pageProject: {
      type: Boolean,
      default: false,
    },
    direction: {
      type: String,
      default: 'left',
    },
  },
  data() {
    return {
      showfilter: false,
      mainProps: {
        center: true,
        fluidGrow: true,
        blank: true,
        blankColor: '#bbb',
        class: 'img-fluid',
      },
      lazyloading: true,
    }
  },
  computed: {
    ...mapGetters({
      loading: 'projects/loading',
    }),
    showLogoLoader() {
      return (
        this.loading ||
        !this.project ||
        !this.project.acf ||
        !this.project.acf.logo_client
      )
    },
    title() {
      return this.fromhome || this.pageProject
        ? this.project.title.rendered
            .replace('<br />', ' ')
            .replace('<br/>', ' ')
        : this.project.title.rendered
    },
  },

  methods: {
    async goToSingleProject(event) {
      event.preventDefault()
      const portrait = window.matchMedia('(orientation: portrait)')
      if (portrait.matches) {
        await this.sleep(1000)
      }
      await this.$router.push(`/projects/${this.project.slug}`)
    },

    sleep(ms) {
      return new Promise((resolve) => setTimeout(resolve, ms))
    },

    loadImage() {
      this.lazyloading = false
    },

    showFilter() {
      this.showfilter = true
    },
    hideFilter() {
      this.showfilter = false
    },
  },
}
</script>
<style lang="scss" scoped>
.project {
  position: relative;
  width: 100%;
  cursor: pointer;
  margin-bottom: 150px;

  .link {
    color: $primary;
  }

  @include responsive('widescreen') {
    margin-bottom: unset;
  }

  @include responsive('k4') {
    margin-bottom: 150px;
  }

  @include responsive('desktop') {
    margin-bottom: 150px;
  }

  @include responsive('phone') {
    margin-bottom: -5rem !important;
    /* margin-bottom: -3rem !important; */
  }

  &-cover {
    object-fit: cover;
    width: 100%;
  }

  &-details {
    margin-top: 1.25rem;

    &.left {
      text-align: left;
    }

    &.right {
      text-align: right;
    }

    .project-text {
      @include responsive('k4') {
        margin-bottom: 5rem;
      }

      h2 {
        font-size: 0rem;
      }

      &__client {
        @include caption;
        text-transform: uppercase;
      }

      &__title {
        @include h3;
      }

      @include responsive('phone') {
        margin-top: -15px !important;
      }
    }
  }

  .loading-image {
    /* position: absolute;
      top: 0;
      bottom: 0;
      left: 0;
      right: 0; */
    width: 100%;
    min-height: 500px;
    background: #bbb;
    border: none;
    z-index: 1;

    @include responsive('phone') {
      min-height: 250px;
    }
  }

  .displayImage {
    /* display: none; */
    /* position: absolute;
      top: 0;
      bottom: 0;
      left: 0;
      right: 0; */
    z-index: -1;
  }

  .card-image {
    position: relative;
    width: 100%;

    // @include responsive('k4') {
    // min-height: 500px;

    .embedded {
      // all: revert;
      width: 100%;
    }

    .project-client {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      inset: 0;
      background-color: rgba(0, 0, 0, 0.774);
      max-width: 100%;
      max-height: 100%;
      transition: transform 0.3s ease-in-out;

      @include responsive('phone') {
        /* top: 2rem; */
        height: 500px;
      }

      &__logo-container {
        height: 10rem;
        width: 10rem;
        max-width: 100%;
        max-height: 100%;
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        margin: auto;
      }

      &__logo {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        margin: auto;
      }

      &.transform-left {
        transform: translateX(100%);

        @include responsive('phone') {
          transform: scale(0);
        }
      }

      &.transform-right {
        transform: translateX(-100%);

        @include responsive('phone') {
          transform: scale(0);
        }
      }

      &.show {
        transform: translateX(0);
      }
    }
  }

  @include responsive('phone') {
    &-details {
      padding-left: 1.5rem;

      &.left {
        text-align: left;
      }

      &.right {
        text-align: left;
      }
    }
  }
}

.showreel {
  .video-player {
    height: unset !important;
    @include responsive('phone') {
      height: unset !important;
    }
    @include responsive('widescreen') {
      height: unset !important;
    }
  }
}

.project-link {
  color: $primary;
  width: 100% !important;
}
</style>

<style scoped>
.b-aspect {
  height: 100% !important;
}
</style>
