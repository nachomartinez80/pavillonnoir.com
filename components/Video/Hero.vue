<template>
  <div id="video" class="video">
    <b-embed
      ref="video"
      v-b-visible="visibleHandler"
      class="video-content"
      type="video"
      autoplay=""
      muted=""
      playsinline=""
      loop
      :poster="poster"
    >
      <source :src="source" type="video/mp4" />
    </b-embed>
  </div>
</template>

<script>
export default {
  name: 'VideoHero',

  props: {
    source: {
      type: String,
      default: null,
    },
    poster: {
      type: String,
      default: null,
    },
  },

  methods: {
    visibleHandler(isVisible) {
      if (isVisible) {
        const video = this.$refs.video.children[0]
        video.muted = true
        video.play()
      }
    },
  },
}
</script>
<style lang="scss" scoped>
.video {
  .video-content {
    object-fit: cover !important;
    object-position: center !important;
    height: 100vh;
  }
}
</style>
