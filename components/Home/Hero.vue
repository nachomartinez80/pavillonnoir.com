<template>
  <div class="content">
    <!-- <div v-if="loading && cover !== null">
      <SharedLoading />
    </div> -->
    <!-- <iframe id="iframe" ref="video"
      :src="`/hero/video?poster_paysage=${posterToDisplay}&source_paysage=${sourcePaysage}&source_portrait=${sourcePortrait}&poster_Portrait=${posterToDisplay}`"
      title="" width="100%" style="height: 100vh" frameborder="0" allow="autoplay; encrypted-media" allowfullscreen>
    </iframe> -->

    <div class="hero">
      <!-- <div :class="portrait ? 'portrait' : 'paysage'"> -->

      <video-hero
        :source="portrait ? sourcePortrait : sourcePaysage"
        :poster="portrait ? posterPortrait : posterPaysage"
      ></video-hero>

      <!-- <video :poster="portrait ? posterPortrait : posterPaysage" preload="metadata"
          controlsList="nodownload noplaybackrate" disablePictureInPicture controls>
          <source :src="portrait ? sourcePortrait : sourcePaysage" type="video/mp4" />
          <track kind="captions" label="English" default />
        </video> -->

      <!-- </div> -->
    </div>
  </div>
</template>

<script>
export default {
  name: 'HomeHero',
  props: {
    cover: {
      type: [Array, Object, String],
      default: null,
    },
  },
  data() {
    return {
      loading: true,
      posterToDisplay: null,
      portrait: null,
    }
  },
  computed: {
    posterPaysage() {
      return this.cover.image !== undefined && this.cover.image.paysage !== null
        ? this.cover.image.paysage.url
        : null
    },
    posterPortrait() {
      return this.cover.image !== undefined &&
        this.cover.image.portrait !== null
        ? this.cover.image.portrait.url
        : null
    },
    sourcePaysage() {
      return this.cover.video !== undefined && this.cover.video.paysage !== null
        ? this.cover.video.paysage.url
        : null
    },
    sourcePortrait() {
      return this.cover.video !== undefined &&
        this.cover.video.portrait !== null
        ? this.cover.video.portrait.url
        : null
    },
  },
  mounted() {
    this.checkOrientation()

    const portraitOrientation = window.matchMedia('(orientation: portrait)')

    portraitOrientation.addEventListener('change', this.checkOrientation)

    // const iframeEle = document.getElementById('iframe');
    // iframeEle.addEventListener('load', (e) => {

    const footer = document.querySelector('.displayFooter')
    footer.classList.remove('removeFooter')

    const nav = document.getElementById('headerId')
    nav.classList.remove('removeNotMenu')

    if (nav.classList.contains('removeNotMenu')) {
      nav.classList.remove('removeNotMenu')
    }
    document.body.style.overflowY = 'auto'

    this.loading = false

    // });

    // this.onLoaded(portraitOrientation)
  },

  methods: {
    // onLoaded(e) {
    //   if (e.matches) {
    //     this.posterToDisplay = this.posterPortrait
    //   } else {
    //     this.posterToDisplay = this.posterPaysage
    //   }
    // },

    emitStatus() {
      this.$emit('statusLoading')
    },

    checkOrientation() {
      // this.portrait = screen?.orientation?.type?.startsWith('portrait');
      this.portrait = window.matchMedia('(orientation: portrait)').matches

      if (this.portrait) {
        this.posterToDisplay = this.posterPortrait
      } else {
        this.posterToDisplay = this.posterPaysage
      }
    },
  },
}
</script>
<style lang="scss" scoped>
.content {
  min-height: 100vh;
  background-color: black;
  height: 100vh;
}

.hero {
  background-color: black;
  height: 100vh;
  background-repeat: no-repeat;
  background-size: cover;
  background-position-x: center;
  background-position-y: center;
  background-origin: padding-box;

  .cover-video {
    max-width: 100%;
    z-index: 3;
  }

  // .paysage {
  //   @media (max-width: 770px) {
  //     display: none;
  //   }
  // }

  // .portrait {
  //   @media (min-width: 770px) {
  //     display: none;
  //   }
  // }
}
</style>
