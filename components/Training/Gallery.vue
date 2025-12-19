<template>
  <section class="gallery">
    <div
      class="parallax-bg"
      :style="{ backgroundImage: `url(${acf.gallery_background})` }"
    />
    <div class="images">
      <img
        v-for="(img, i) in acf.gallery_images"
        :key="i"
        :src="img.url"
        alt=""
      />
    </div>

    <div class="image-carousel">
      <ssr-carousel
        :slides-per-page="1"
        :responsive="[
          { maxWidth: 1000, slidesPerPage: 2 },
          { maxWidth: 750, slidesPerPage: 1 },
        ]"
        :loop="true"
        center
        :paginate-by-slide="true"
        auto-play
        :autoplay-delay="3"
        :show-dots="false"
      >
        <img
          v-for="(img, i) in acf.gallery_images"
          :key="i"
          :src="img.url"
          alt=""
        />
      </ssr-carousel>
    </div>
  </section>
</template>

<script>
import { mapGetters } from 'vuex'
export default {
  name: 'GallerySection',
  computed: {
    ...mapGetters('training', ['acf']),
  },
  data() {
    return {
      ticking: false,
    }
  },
  mounted() {
    window.addEventListener('scroll', this.onScroll)
  },
  beforeDestroy() {
    window.removeEventListener('scroll', this.onScroll)
  },
  methods: {
    onScroll() {
      if (!this.ticking) {
        window.requestAnimationFrame(() => {
          this.handleParallax()
          this.ticking = false
        })
        this.ticking = true
      }
    },
    handleParallax() {
      const scroll = window.scrollY
      const offset = this.$el.offsetTop
      const relativeScroll = scroll - offset

      // Parallax speed for bg
      // const bgSpeed = 0.3;
      // const bg = this.$el.querySelector('.parallax-bg');

      // Animate each image floating
      const images = this.$el.querySelectorAll('.images img')
      images.forEach((img, index) => {
        const floatSpeedY = 0.15 + index * 0.02 // Different speed per image
        const floatSpeedX = 10 + index * 3 // max horizontal floating in px

        const translateY = relativeScroll * floatSpeedY
        const oscillationX = Math.sin(scroll * 0.005 + index) * floatSpeedX

        img.style.transform = `translate(${oscillationX}px, ${translateY}px)`
        img.style.transition = 'transform 0.1s ease-out' // smooth easing
        img.style.willChange = 'transform' // optimize for animation
      })
    },
    getImageStyle(index) {
      return {
        top: `${index * 450}px`, // 50px increment for each image
        right: index % 2 === 0 ? '0' : 'auto', // Right-aligned for even images
        left: index % 2 !== 0 ? '0' : 'auto', // Left-aligned for odd images
      }
    },
  },
}
</script>

<style scoped lang="scss">
/* Apply Flexbox to the body or a wrapper element */
html,
body {
  height: 100%;
  margin: 0;
  display: flex;
  flex-direction: column;
}

/* Main content area */
.content {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
}

.gallery {
  position: relative;
  width: 100%;
  overflow: hidden;
  height: 110vw; /* Set a proportional height between 2000px and 2250px */
  @include responsive('lgscreen') {
    height: 2200px;
  }

  @include responsive('tablet') {
    height: auto;
  }
}

.images {
  @include responsive('tablet') {
    display: none;
  }
}

.image-carousel {
  display: none;

  @include responsive('tablet') {
    display: block;

    img {
      object-fit: cover;
    }
  }
}

.images img {
  position: absolute;
  width: auto;
  transform: translate(0, 0);
  transition: transform 0.1s ease-out;
  will-change: transform;
}

.images img:nth-child(1) {
  top: clamp(
    0px,
    10vw,
    450px
  ); /* Top position, proportional to viewport width */
  right: 0;
  height: clamp(
    250px,
    30vw,
    450px
  ); /* Height, proportional to viewport width */
}

.images img:nth-child(2) {
  top: clamp(300px, 30vw, 390px); /* Top position */
  left: 0;
  height: clamp(250px, 25vw, 390px); /* Height */
}

.images img:nth-child(3) {
  top: clamp(800px, 35vw, 312px); /* Top position */
  right: clamp(145px, calc(10vw + 145px), 250px);
  height: clamp(250px, 20vw, 312px); /* Height */
}

.images img:nth-child(4) {
  top: clamp(1200px, 40vw, 416px); /* Top position */
  right: clamp(144px, calc(10vw + 10px), 300px);
  height: clamp(250px, 25vw, 416px); /* Height */
}

.gallery img:nth-child(5) {
  top: clamp(1400px, 45vw, 413px); /* Top position */
  left: 0;
  height: clamp(250px, 25vw, 413px); /* Height */
}

.parallax-bg {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-size: 20%; /* Ensure the background fully covers the section */
  background-position: center center;
  background-repeat: no-repeat;
  z-index: -1;
  height: 100%;
  background-attachment: fixed; /* Creates the parallax effect */

  /* Handle mobile and tablet with a fallback */
  @include responsive('tablet') {
    display: none;
  }
}

.images {
  position: relative; /* Parent container for absolute positioning */
  width: 100%;
}

.right {
  right: 0;
}

.left {
  left: 0;
}
</style>
