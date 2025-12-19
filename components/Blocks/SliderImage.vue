<!-- eslint-disable vue/no-v-html  -->
<template>
  <div
    v-bind="classStyle"
    :style="{ '--slideHeightDesktop': slideHeightDesktop }"
  >
    <div
      v-if="block.type === 'video' && block.videos"
      class="block-slider__video"
      :class="block.margin.bottom === 'large' ? 'large' : 'small'"
    >
      <div
        class="block-slider__video-container"
        :class="isBoxed === 'boxed' ? 'content-block-space' : ''"
      >
        <ssr-carousel
          :slides-per-page="numberSlideToDisplay"
          :responsive="[{ maxWidth: 770, slidesPerPage: 1 }]"
          loop
          center
          :paginate-by-slide="true"
          infinite
          auto-play
          :autoplay-delay="3"
          :show-dots="false"
        >
          <div
            v-for="(video, index) in videos"
            :key="index"
            class="video-slider video-style"
          >
            <SharedPlayer :source="video" :index="index" />
          </div>
        </ssr-carousel>
      </div>
    </div>
    <div
      v-if="block.type === 'image' && block.images"
      :class="
        block.margin.bottom === 'large'
          ? 'large block-slider__images'
          : 'small block-slider__images'
      "
    >
      <div
        id="carouselDisplay"
        :class="
          isBoxed === 'boxed'
            ? 'content-block-space carouselDisplay'
            : 'carouselDisplay'
        "
      >
        <ssr-carousel
          :slides-per-page="numberSlideToDisplay"
          :responsive="[{ maxWidth: 770, slidesPerPage: 1 }]"
          loop
          center
          :paginate-by-slide="true"
          infinite
          auto-play
          :autoplay-delay="3"
          :show-dots="false"
        >
          <div
            v-for="(image, index) in images"
            :key="index"
            class="block-space-slide-image"
          >
            <img
              :src="image.url"
              :alt="image.name"
              class="block-slider__images slide-style"
            />
          </div>
        </ssr-carousel>
      </div>
    </div>
  </div>
</template>
<script>
export default {
  name: 'BlocksSlider',
  props: {
    block: {
      type: Object,
      required: true,
    },
  },

  data() {
    return {
      classStyle: {
        class: 'block-slider',
      },
      // slideHeightDesktop:'500px'
    }
  },

  computed: {
    isBoxed() {
      return this.block.width
    },

    getBlock() {
      return this.block.images
    },

    videos() {
      return this.block.videos
        .concat(this.block.videos)
        .concat(this.block.videos)
    },

    images() {
      return this.block.images
        .concat(this.block.images)
        .concat(this.block.images)
    },
    numberSlideToDisplay() {
      let count = 2

      try {
        count = parseInt(this.block.number_of_slide_to_display)
      } catch (error) {
        console.log(error)
        count = 2
      }

      return count
    },
    slideHeightDesktop() {
      let height = this.block.slide_height_desktop + ''

      try {
        // console.log(height);

        if (!height.endsWith('px')) {
          height += 'px'
        }
      } catch (error) {
        console.log(error)
        height = '578px'
      }

      return height
    },
  },

  mounted() {
    this.getMargeAndWidth(this.block.margin.top, this.block.margin.bottom)

    // await this.executeData();
  },

  methods: {
    getMargeAndWidth(margeTop, margeBottom) {
      this.classStyle.class += `fullwidth-${margeTop}-${margeBottom}`
      return this.classStyle
    },
    // async executeData() {
    //   const number = await this.$wp.pages().slug('projects-gallery')

    //   console.log(number);

    //   this.number_of_images_slide_to_display = await parseInt(number[0].acf.number_of_images_slide_to_display);
    //   this.number_of_videos_slide_to_display = await parseInt(number[0].acf.number_of_videos_slide_to_display);
    // },
  },
}
</script>
<style lang="scss" scoped>
.block-slider {
  width: 100%;
  height: 100%;
  margin: 0 auto;
  padding: 0;
  /* overflow: hidden; */
  position: relative;
  z-index: 1;

  &.fullwidth-large-large {
    @include marge('fullwidth', 'large', 'large');
  }

  &.fullwidth-large-small {
    @include marge('fullwidth', 'large', 'small');
  }

  &.fullwidth-small-large {
    @include marge('fullwidth', 'small', 'large');
  }

  &.fullwidth-small-small {
    @include marge('fullwidth', 'small', 'small');
  }

  &__images {
    @include responsive('phone') {
      width: 100%;
      /* height: 286px; */
    }
  }

  &__arrows {
    @media (min-width: 767px) {
      display: none;
    }

    @include responsive('phone') {
      position: absolute;
      top: 90%;
      left: 50%;
      margin-top: -5px;
      transform: translate(-50%, -50%);
      background-color: $primary;
      padding: 0.5rem;
      border-radius: 20px;
      width: 90px;
      display: flex;
      justify-content: space-around;

      button {
        padding: 0;
        border: none;
        background-color: transparent;
        color: $white;
      }
    }

    &.arrows-video {
      top: 99%;
    }
  }

  .video-slider {
    margin-right: 1.78rem !important;

    @include responsive('widescreen') {
      margin-right: calc(1.78rem * 0.75);
    }

    @include responsive('desktop') {
      margin-right: calc(1.78rem * 0.64);
    }

    @include responsive('tablet') {
      margin-right: calc(1.78rem * 0.51);
    }

    @include responsive('phone') {
      margin-right: 0;
    }
  }
}

.large {
  margin-bottom: $m-large;

  @include responsive('phone') {
    margin-bottom: $m-large-mobile;
  }
}

.small {
  margin-bottom: $m-small;

  @include responsive('phone') {
    margin-bottom: $m-small-mobile;
  }
}

.block-space-slide-image {
  margin-right: 1.78rem;

  @include responsive('phone') {
    margin-right: 1rem;
    width: 100%;
  }
}

.image-style {
  width: 100% !important;
  /* max-width: 100%; */
  // object-fit: contain !important;
  object-fit: cover !important;
  // height: 866px !important;
  // height: 578px !important;
  height: var(--slideHeightDesktop) !important;
  cursor: grab;

  @include responsive('phone') {
    // height: unset !important;
    height: 251.27px !important;
  }
}

// .video-style {
// height: var(--slideHeightDesktop) !important;

// @include responsive('phone') {
//   height: 251.27px !important;
// }
// }
</style>
