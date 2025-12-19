<template>
  <section
    class="hero"
    :style="`background-image:url(${cover.image.paysage.url})`"
  >
    <div class="paysage">
      <video-hero
        :source="cover.video.paysage.url"
        :poster="cover.image.paysage.url"
      ></video-hero>
    </div>
    <div class="portrait">
      <video-hero
        :source="
          cover.video.portrait
            ? cover.video.portrait.url
            : cover.video.paysage.url
        "
        :poster="
          cover.image.portrait
            ? cover.image.portrait.url
            : cover.image.paysage.url
        "
      ></video-hero>
    </div>
  </section>
</template>

<script>
export default {
  name: 'HomeHeroOld',
  props: {
    cover: {
      type: Object,
      default: null,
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
