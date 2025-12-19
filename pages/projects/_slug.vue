<!-- eslint-disable vue/no-v-html -->
<template>
  <no-ssr>
    <div v-if="loading">
      <SharedLoadingPage />
    </div>
    <div v-else class="single-project">
      <div
        v-if="project.acf && project.acf.cover.type === 'image'"
        class="cover-image"
      >
        <LazyHydrate when-visible>
          <div
            class="single-project__cover desktop"
            :style="`background-image: url(${
              project.acf.cover && project.acf.cover.image.paysage.sizes.large
            });`"
          >
            <h2 class="single-project__cover-title">
              <!-- {{ (project && project.title.rendered) || 'Project title' }} -->
              <span v-html="project.title.rendered || 'Project title'"></span>
            </h2>
          </div>
        </LazyHydrate>
        <LazyHydrate when-visible>
          <div
            class="single-project__cover mobile"
            :style="`background-image: url(${
              project.acf.cover.image.portrait
                ? project.acf.cover.image.portrait.sizes.large
                : project.acf.cover.image.paysage.sizes.large
            });`"
          >
            <h2 class="single-project__cover-title">
              <!-- {{ project.title.rendered }}  -->
              <span v-html="project.title.rendered || 'Project title'"></span>
            </h2>
          </div>
        </LazyHydrate>
      </div>
      <div
        v-if="project.acf && project.acf.cover.type === 'video'"
        class="cover-video"
      >
        <LazyHydrate when-idle>
          <div class="single-project__cover-video desktop">
            <video
              :poster="project.acf.cover.image.paysage.url"
              preload="true"
              playsinline
              autoplay
              muted
              loop
            >
              <source
                :src="project.acf.cover.video.paysage.url"
                type="video/mp4"
              />
              <track kind="captions" label="English" default />
            </video>
            <h2 class="single-project__cover-video-title">
              <!-- {{ project.title.rendered || 'Project title' }} **DEBUG2** -->
              <span v-html="project.title.rendered || 'Project title'"></span>
            </h2>
          </div>
        </LazyHydrate>
        <LazyHydrate when-visible>
          <div class="single-project__cover-video mobile">
            <video
              :poster="
                project.acf.cover.image.portrait
                  ? project.acf.cover.image.portrait.url
                  : project.acf.cover.image.paysage.url
              "
              preload="true"
              playsinline
              autoplay
              muted
              loop
            >
              <source
                :src="
                  project.acf.cover.video.portrait
                    ? project.acf.cover.video.portrait.url
                    : project.acf.cover.video.portrait.url
                "
                type="video/mp4"
              />
              <track kind="captions" label="English" default />
            </video>

            <h2 class="single-project__cover-video-title">
              <!-- {{ project.title.rendered }} -->
              <span v-html="project.title.rendered || 'Project title'"></span>
            </h2>
          </div>
        </LazyHydrate>
      </div>

      <div class="bg-white">
        <LazyHydrate when-visible>
          <b-row class="single-project-content justify-content-between">
            <b-col
              md="12"
              lg="6"
              class="single-project-content__description d-flex flex-column fixed-margin"
            >
              <!-- eslint-disable-next-line vue/no-v-html -->
              <div
                v-if="project.acf && project.acf"
                class="sub-title"
                v-html="project.acf.description.subtitle.paysage"
              ></div>
              <!-- eslint-disable-next-line vue/no-v-html -->
              <div
                v-if="project.acf"
                class="summary"
                v-html="project.acf.description.summary.paysage"
              ></div>
            </b-col>
            <b-col md="12" lg="2"></b-col>
            <b-col md="12" lg="4" class="descBloc">
              <div class="client">
                <h3 class="h3">
                  Client<span v-if="project.pure_taxonomies.client.length > 1"
                    >s</span
                  >
                </h3>
                <p class="p">
                  <span
                    v-for="client in project.pure_taxonomies.client"
                    :key="client.slug"
                    v-html="
                      client.name +
                      `${
                        client.name !==
                        project.pure_taxonomies.client.slice(-1)[0].name
                          ? ', '
                          : ''
                      }`
                    "
                  >
                  </span>
                </p>
              </div>
              <div class="Expertises">
                <h3 class="h3">Expertises</h3>
                <p class="p">
                  <span
                    v-for="expertise in project.pure_taxonomies.expertise"
                    :key="expertise.term_id"
                    v-html="
                      htmlEncode(expertise.name).trim() +
                      `${
                        expertise.name !==
                        project.pure_taxonomies.expertise.slice(-1)[0].name
                          ? ', '
                          : ''
                      }`
                    "
                  >
                  </span>
                </p>
              </div>
              <div
                v-if="
                  project.pure_taxonomies.partner &&
                  project.pure_taxonomies.partner[0].name != 'N/A'
                "
                class="Partenaires"
              >
                <h3 class="h3">Partners</h3>
                <p class="p">
                  <span
                    v-for="partner in project.pure_taxonomies.partner"
                    :key="partner.term_id"
                    v-html="
                      partner.name +
                      `${
                        partner.name !==
                        project.pure_taxonomies.partner.slice(-1)[0].name
                          ? ', '
                          : ''
                      }`
                    "
                  >
                  </span>
                </p>
              </div>
            </b-col>
          </b-row>
        </LazyHydrate>

        <div class="project-block">
          <div class="content">
            <component
              :is="type(block.acf_fc_layout)"
              v-for="(block, index) in project.acf.projects_blocks"
              :key="`${index}${Math.random()}`"
              :block="block"
            ></component>
          </div>
        </div>
      </div>
      <FooterBlockCta
        title="See More Projects"
        link="/projects"
      ></FooterBlockCta>
    </div>
  </no-ssr>
</template>
<script>
import { mapActions, mapGetters } from 'vuex'
import LazyHydrate from 'vue-lazy-hydration'
export default {
  name: 'SingleProject',
  components: {
    LazyHydrate,
    BlocksSliderImage: () => import('@/components/Blocks/SliderImage'),
    BlocksDescription: () => import('@/components/Blocks/Description'),
    BlocksContent: () => import('@/components/Blocks/Content'),
    BlocksTwoContent: () => import('@/components/Blocks/TwoContent'),
    BlocksThreeContent: () => import('@/components/Blocks/ThreeContent'),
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
      project: null,
      loadingProjectSingle: true,
      loading: true,
    }
  },

  async fetch() {
    await this.$store.dispatch('projects/fetchProjects')
    this.project = await this.projectBySlug(this.$route.params.slug)
  },

  computed: {
    ...mapGetters({
      projectBySlug: 'projects/projectBySlug',
    }),
  },

  async mounted() {
    if (window !== undefined) {
      window.onhashchange = function () {
        window.scrollTo(0, 0)
      }

      window.onbeforeunload = function () {
        window.scrollTo(0, 0)
      }
    }

    await this.executeData()
    await this.fetchProject()

    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0)
    }

    const nav = document.querySelector('.displayOrNotMenu')
    nav.classList.remove('removeNotMenu')

    const footer = document.querySelector('.displayFooter')
    footer.classList.remove('removeFooter')

    this.loading = false
  },

  methods: {
    ...mapActions({
      fetchProject: 'projects/getOneProject',
    }),

    async fetchProject() {
      this.project = await this.projectBySlug(this.$route.params.slug)
      this.loadingProjectSingle = false
    },

    async executeData() {
      await this.$store.dispatch('projects/fetchProjects')

      // await this.$store.dispatch('projects/fetchNumberSlideToDisplay');
    },

    type(block) {
      if (block === 'block_text') {
        return 'BlocksDescription'
      }
      if (block === 'bloc_1_contenu') {
        return 'BlocksContent'
      }
      if (block === 'bloc_slider') {
        return 'BlocksSliderImage'
      }
      if (block === 'bloc_2_contenu') {
        return 'BlocksTwoContent'
      }
      if (block === 'bloc_3_contenu') {
        return 'BlocksThreeContent'
      }
    },
    htmlEncode(str) {
      return str.replace(/&amp;/g, '&')
    },
  },
}
</script>
<style lang="scss">
.single-project {
  overflow-x: hidden;
  display: flex;
  justify-content: flex-start;
  flex-direction: column;

  &__cover {
    position: relative;
    background-size: cover;
    background-color: $primary;
    background-position: center;
    background-repeat: no-repeat;
    background-attachment: fixed;
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100vh;

    &::after {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background-color: rgba(0, 0, 0, 0.25);
    }

    @include responsive('phone') {
      /* height: 667px; */
      display: none;
    }
    &.mobile {
      background-size: contain !important;
      background-position: unset !important;
      @media (min-width: 768px) {
        display: none;
      }
      @include responsive('phone') {
        display: flex;
        align-items: center;
      }
    }
    &-title {
      @include h2;
      color: $white;
      text-align: center;
      z-index: 88;
    }
  }
  &__cover-video {
    position: relative;
    background-size: cover;
    background-color: $primary;
    background-position: center;
    background-repeat: no-repeat;
    background-attachment: fixed;
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100vh;
    flex-direction: column;
    justify-content: center;
    video {
      width: 100%;
      height: 100vh;
      object-fit: cover;
      /* position: fixed; */
    }
    &::after {
      content: '';
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      background-color: rgba(0, 0, 0, 0.25);
    }
    &-title {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      @include h1;
      color: $white;
      text-align: center;
      z-index: 88;
    }
    @include responsive('phone') {
      /* height: 667px; */
      display: none;
    }
    &.mobile {
      @media (min-width: 768px) {
        display: none;
      }
      @include responsive('phone') {
        display: flex;
        align-items: center;
      }
    }
  }
  &-content {
    position: relative;
    background: white;
    padding: 9.375rem 5.625rem;
    /* margin-left: 0; */

    @include responsive('widescreen') {
      /* padding: calc(9.375rem * 0.64) calc(5.625rem * 0.64); */
      padding: calc(9.375rem * 0.75) calc(5.625rem * 0.75);
    }

    @include responsive('desktop') {
      /* padding: calc(9.375rem * 0.75) calc(5.625rem * 0.75); */
      padding: calc(9.375rem * 0.64) calc(5.625rem * 0.64);
    }

    @include responsive('tablet') {
      padding: calc(9.375rem * 0.51) calc(5.625rem * 0.51);
    }
    @include responsive('phone') {
      padding: 76px 24px;
    }

    margin: 0;
    .sub-title {
      @include description;
      margin-bottom: 1.875rem;
    }
    .summary {
      @include caption;
      font-size: 18px;
    }
    &__description {
      @include responsive('phone') {
        padding: 0;
      }
      @include responsive('tablet') {
        padding: 0;
      }
      margin-left: 0;
    }
    &__meta {
      text-transform: uppercase;
      /* padding-right : unset; */
      @include responsive('phone') {
        padding: 0;
      }
      @include responsive('tablet') {
        padding: 0;
      }
      h3 {
        @include caption;
        font-family: $IBMPlexMonoBold;
        margin-bottom: 0.3125rem;
        @include responsive('phone') {
          &:first-child {
            margin-top: 2.375rem;
          }
        }
      }
      p {
        @include caption;
        margin-bottom: 1.25rem !important;
        /* span {
          position: relative;
          &::after {
            content: ',';
          }
          &:last-child {
            &::after {
              content: '';
            }
          }
        } */
      }
    }
  }
  .project-block {
    /* padding-bottom: 9.375rem; */
    height: max-content;
    .content {
      background: white;
    }
  }
}
.bg-white {
  background: white;
  position: relative;
  z-index: 88;
}

.fixed-margin {
  padding-left: 0;
}

.h3 {
  @include caption;
  font-family: $IBMPlexMonoBold;
  margin-bottom: 0.3125rem;
  text-transform: uppercase;

  @include responsive('phone') {
    &:first-child {
      margin-top: 2.375rem;
    }
  }
}

.p {
  @include caption;
  margin-bottom: 1.25rem !important;
  text-transform: uppercase;
  /* span {
          position: relative;
          &::after {
            content: ',';
          }
          &:last-child {
            &::after {
              content: '';
            }
          }
        } */
}

.descBloc {
  padding-right: 0;

  @include responsive('tablet') {
    padding: 0;
  }
}

.content {
  min-height: unset !important;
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
</style>
