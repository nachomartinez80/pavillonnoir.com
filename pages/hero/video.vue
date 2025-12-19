<template>
  <section class="hero" :style="`background-image:url(${poster_paysage})`">
    <div class="paysage">
      <video-hero
        :source="source_paysage"
        :poster="poster_paysage"
      ></video-hero>
    </div>
    <div class="portrait">
      <video-hero
        :source="source_portrait ? source_portrait : source_paysage"
        :poster="poster_portrait ? poster_portrait : poster_paysage"
      ></video-hero>
    </div>
  </section>
</template>

<script>
export default {
  name: 'HeroVideo',
  layout: 'blank',
  computed: {
    poster_paysage() {
      return this.$route.query.poster_paysage
    },
    source_paysage() {
      return this.$route.query.source_paysage
    },
    poster_portrait() {
      return this.$route.query.poster_portrait
    },
    source_portrait() {
      return this.$route.query.source_portrait
    },
  },
  methods: {
    visibleHandler(isVisible) {
      if (isVisible) {
        const video = this.$refs.video.children[0]
        video.play()
      }
    },
  },
}
</script>
<style lang="scss" scoped>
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

  .paysage {
    @media (max-width: 770px) {
      display: none;
    }
  }
  .portrait {
    @media (min-width: 770px) {
      display: none;
    }
  }
}
</style>
