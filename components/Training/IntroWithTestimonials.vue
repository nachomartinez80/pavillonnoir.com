<template>
  <section v-if="acf.intro_logos && acf.intro_logos.length" class="intro">
    <div class="logos-wrapper">
      <ssr-carousel
        :slides-per-page="8"
        :responsive="[{ maxWidth: 1000, slidesPerPage: 4 }]"
        :loop="true"
        center
        :paginate-by-slide="true"
        auto-play
        :autoplay-delay="3"
        :show-dots="false"
      >
        <a
          v-for="(logo, index) in acf.intro_logos"
          :key="index"
          :href="logo.link_url || '#'"
          class="logo-link"
          target="_blank"
          rel="noopener"
        >
          <img
            :src="logo.image_url.url"
            :alt="logo.alt_text || 'Logo'"
            class="logo-image"
          />
        </a>
      </ssr-carousel>
    </div>
    <div v-if="acf.intro_text" class="intro-text" v-html="acf.intro_text"></div>
    <div v-if="acf.intro_tagline" class="intro-tagline">
      {{ acf.intro_tagline }}
    </div>
    <div
      v-if="acf.intro_key_points && acf.intro_key_points.length"
      class="key-points"
    >
      <div
        v-for="(point, index) in acf.intro_key_points"
        :key="index"
        class="key-point-card"
      >
        <div class="key-index">{{ point.index }}</div>
        <div class="key-text" v-html="point.text"></div>
      </div>
    </div>
    <div class="key-points-slider">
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
        <div
          v-for="(point, index) in acf.intro_key_points"
          :key="index"
          class="key-point-card"
        >
          <div class="key-index">{{ point.index }}</div>
          <div class="key-text" v-html="point.text"></div>
        </div>
      </ssr-carousel>
    </div>
  </section>
</template>

<script>
import { mapGetters } from 'vuex'

export default {
  name: 'IntroWithTestimonials',

  computed: {
    ...mapGetters('training', ['acf']),
  },
}
</script>

<style lang="scss" scoped>
.intro {
  height: 100vh;
  width: 100%;
  padding: 0 clamp(30px, 8.125vw, 156px);
  margin-bottom: 0; // remove extra margin if you're relying on full height

  @include responsive('tablet') {
    padding: 0 $p-mobile;
    margin-bottom: $m-small-mobile;
    justify-content: space-around;
    height: auto;
  }
}

.logos-wrapper {
  display: flex;
  flex-wrap: wrap;
  gap: 2rem;
  justify-content: center;
  align-items: center;
  margin-bottom: 180px;
  margin-top: 1.5rem;
  @include responsive('tablet') {
    column-gap: 0.5rem;
    row-gap: 0;
    margin-bottom: $m-large-mobile;
  }
}

.logo-link {
  display: inline-block;
  max-height: 80px;
}

.logo-image {
  height: 80px;
  width: auto;
  display: block;

  @include responsive('phone') {
    height: 60px;
  }
}

.intro-text {
  text-align: center;
  font-family: $NoeRegular, sans-serif;
  font-size: clamp(32px, 3.125vw, 60px);
  line-height: clamp(40px, 3.4375vw, 66px);
  margin: 0;
  margin-bottom: 36px;
  max-width: 900px;
  padding: 0 clamp(60px, 7.447vw, 143px); /* horizontal only */

  @include responsive('tablet') {
    padding: 0;
    font-size: 25px;
    line-height: 28px;
    margin-bottom: 30px;
  }
}

.intro-tagline {
  font-family: $HelveticaRegular;
  font-weight: 400;
  font-size: clamp(16px, 1.302vw, 25px);
  line-height: clamp(19px, 1.302vw, 28px);
  color: #000;
  text-align: center;
  margin-bottom: 218px;

  @include responsive('tablet') {
    padding: 0;
    margin-bottom: $m-large-mobile;
  }
}

.key-points {
  width: 100%;
  padding: 0 clamp(20px, 3.073vw, 59px);
  display: flex;
  flex-wrap: wrap;
  flex-direction: row;
  justify-content: space-between;
  gap: 2rem;

  @include responsive('tablet') {
    // padding: 0;
    // gap:0;
    // flex-direction: row;
    // flex-wrap: nowrap;
    display: none;
  }
}

.key-point-card {
  background: #fff;
  width: clamp(200px, 20vw, 400px);
  text-align: center;
  color: #000;
}

.key-points-slider {
  display: none;

  @include responsive('tablet') {
    display: block;
  }
}

.key-index {
  font-family: $HelveticaRegular;
  font-size: clamp(18px, 1.3vw, 25px);
  line-height: clamp(20px, 1.5vw, 28px);
  color: #000;
  margin-bottom: 0.5rem;
}

.key-text {
  font-family: $NoeRegular;
  font-size: clamp(28px, 2.08vw, 40px);
  line-height: clamp(28px, 2.08vw, 40px);
  color: #000;
}
</style>
