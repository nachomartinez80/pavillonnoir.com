<template>
  <section
    class="hero"
    :style="{ backgroundImage: `url(${acf.hero_background_image})` }"
  >
    <div class="hero-content">
      <h1 class="hero-title">{{ acf.hero_title }}</h1>
      <p
        v-if="acf.hero_tagline"
        class="hero-tagline"
        v-html="acf.hero_tagline"
      ></p>
      <a
        v-if="acf.hero_button_text"
        href="mailto:ai-training@pavillonnoir.com"
        class="hero-button"
      >
        {{ acf.hero_button_text }}
      </a>
    </div>
    <div class="scroll-down-indicator">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="40.818"
        height="18.818"
        viewBox="0 0 40.818 18.818"
      >
        <g transform="translate(-821.091 -912.091)">
          <line
            y1="16"
            x2="19"
            transform="translate(841.5 913.5)"
            fill="none"
            stroke="#fff"
            stroke-linecap="round"
            stroke-width="2"
          />
          <line
            x1="19"
            y1="16"
            transform="translate(822.5 913.5)"
            fill="none"
            stroke="#fff"
            stroke-linecap="round"
            stroke-width="2"
          />
        </g>
      </svg>
    </div>
  </section>
</template>

<script>
import { mapGetters } from 'vuex'

export default {
  name: 'HeroSection',
  computed: {
    ...mapGetters('training', ['acf']),
  },
}
</script>

<style lang="scss" scoped>
.hero {
  height: 100vh;
  background-size: cover;
  background-position: center center;
  background-repeat: no-repeat;
  display: flex;
  justify-content: center;
  align-items: center;
  text-align: center;
  padding: 0 1rem;
  position: relative;
  font-family: 'Lao Sangman MN', sans-serif;

  @include responsive('phone') {
    background-position: 59%;
  }
}

.hero-content {
  text-align: center; /* Ensure the text aligns properly */
  position: relative;
  z-index: 1;
  color: white;
  max-width: 700px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
}

.hero-title {
  font-size: clamp(30px, 5.208vw, 100px);
  letter-spacing: clamp(15px, 1.042vw, 20px);
  line-height: clamp(30px, 5.208vw, 100px);
  margin: 0px;
  margin-bottom: 10px;
  margin-left: 20px;
  text-align: center;
  @include responsive('phone') {
    width: 100%;
    margin-bottom: 0.5rem;
  }
}

.hero-tagline {
  font-size: clamp(16px, 1.302vw, 25px);
  font-family: 'HelveticaNeue Thin', sans-serif;
  font-weight: 100;
  margin-bottom: 1rem;
  @include responsive('tablet') {
    padding: 0 2.5rem;
  }
}

.hero-button {
  font-size: clamp(16px, 1.302vw, 25px);
  font-family: $HelveticaRegular;
  font-weight: 400;
  text-align: center;
  margin-top: $m-small;
  padding: 1rem 2rem;
  background-color: rgba(0, 0, 0, 0.6);
  color: #fff;
  border: 1px solid white;
  text-decoration: none;
  border-radius: 9999px;
  padding-top: 1.2rem;
  transition: background-color 0.3s ease-in-out, color 0.3s ease-in-out;

  &:hover {
    background-color: rgba(255, 255, 255, 0.1);
    color: #fff;
  }
}

.scroll-down-indicator {
  position: absolute;
  bottom: 30px;
  left: 50%;
  transform: translateX(-50%);
  animation: bounce 2s infinite;
  z-index: 1;
}

@keyframes bounce {
  0%,
  20%,
  50%,
  80%,
  100% {
    transform: translate(-50%, 0);
  }

  40% {
    transform: translate(-50%, 8px);
  }

  60% {
    transform: translate(-50%, 4px);
  }
}
</style>
