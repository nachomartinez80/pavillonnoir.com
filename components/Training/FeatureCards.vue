<template>
  <div class="feature-cards-section">
    <section class="feature-cards">
      <div
        v-for="(card, index) in acf.features"
        :key="index"
        class="card"
        :class="card.card_background_type"
        :style="{ backgroundImage: `url(${card.background_image.url})` }"
      >
        <div v-if="index == acf.features.length - 1" class="top-logo-pn">
          <svg
            id="NAV_PN_LOGO"
            data-name="NAV – PN LOGO"
            xmlns="http://www.w3.org/2000/svg"
            width="38.084"
            height="45.001"
            viewBox="0 0 38.084 45.001"
          >
            <g
              id="Grupo_2"
              data-name="Grupo 2"
              style="mix-blend-mode: difference; isolation: isolate"
            >
              <path
                id="Trazado_1"
                data-name="Trazado 1"
                d="M592.981,283.706l6.744,4.064c2.893,1.735,2.36,4.027,2.227,4.464-.015.049-.024.073-.024.073l.7-.605a7.781,7.781,0,0,1,2.73-1.274,6.564,6.564,0,0,1,3.763.066,6.567,6.567,0,0,1-1.831-3.289,7.76,7.76,0,0,1-.161-3.008l.206-.9s-.017.02-.053.057c-.323.323-2.094,1.872-4.987.136l-4.46-2.688Z"
                transform="translate(-571.034 -256.394)"
                fill="#fff"
              />
              <path
                id="Trazado_2"
                data-name="Trazado 2"
                d="M562.7,174.158a7.173,7.173,0,0,1-3.375-1.972,6.465,6.465,0,0,1-1.884-3.287,6.465,6.465,0,0,1-1.884,3.287,7.172,7.172,0,0,1-3.375,1.972,7.17,7.17,0,0,1,3.375,1.972,6.465,6.465,0,0,1,1.884,3.287l0-.021a6.547,6.547,0,0,1,1.88-3.265A7.171,7.171,0,0,1,562.7,174.158Z"
                transform="translate(-538.428 -168.899)"
                fill="#fff"
              />
              <path
                id="Trazado_3"
                data-name="Trazado 3"
                d="M562.7,331.892a7.17,7.17,0,0,1-3.375-1.972,6.464,6.464,0,0,1-1.884-3.286,6.464,6.464,0,0,1-1.884,3.286,7.169,7.169,0,0,1-3.375,1.972,7.171,7.171,0,0,1,3.375,1.972,6.465,6.465,0,0,1,1.884,3.286l0-.021a6.546,6.546,0,0,1,1.88-3.265A7.173,7.173,0,0,1,562.7,331.892Z"
                transform="translate(-538.428 -292.149)"
                fill="#fff"
              />
              <path
                id="Trazado_4"
                data-name="Trazado 4"
                d="M496.711,231.416l11.5-6.633,11.554-6.715c2.682-1.551,4.324-.166,4.623.123.033.033.049.051.049.051l-.191-.805a6.692,6.692,0,0,1,.15-2.689,5.832,5.832,0,0,1,1.7-2.941,6.3,6.3,0,0,1-3.489.059,7.306,7.306,0,0,1-2.53-1.139l-.646-.542s.009.022.023.066c.124.39.618,2.439-2.064,3.991l-11.555,6.715-11.5,6.633c-2.682,1.551-4.324.166-4.623-.123-.033-.033-.049-.051-.049-.051l.191.8a6.694,6.694,0,0,1-.15,2.689,5.834,5.834,0,0,1-1.7,2.941,6.294,6.294,0,0,1,3.489-.059,7.307,7.307,0,0,1,2.53,1.138l.647.542s-.009-.022-.023-.066C494.523,235.016,494.029,232.968,496.711,231.416Z"
                transform="translate(-488.004 -200.375)"
                fill="#fff"
              />
              <path
                id="Trazado_5"
                data-name="Trazado 5"
                d="M504.14,218.788l-6.745-4.064c-2.893-1.735-2.36-4.027-2.226-4.464.015-.049.024-.073.024-.073l-.7.605a7.782,7.782,0,0,1-2.73,1.274A6.564,6.564,0,0,1,488,212a6.566,6.566,0,0,1,1.831,3.289,7.761,7.761,0,0,1,.161,3.008l-.206.9s.017-.02.053-.057c.323-.323,2.094-1.872,4.987-.136l4.46,2.688Z"
                transform="translate(-488.003 -200.265)"
                fill="#fff"
              />
            </g>
          </svg>
        </div>
        <div class="card-header">
          <p class="card-header-title">{{ card.card_header_title }}</p>
          <p class="card-header-tagline">{{ card.card_header_tagline }}</p>
        </div>

        <div class="card-content">
          <h2 class="card-content-title" v-html="card.card_content_title"></h2>
          <p class="card-content-tagline">{{ card.card_content_tagline }}</p>
          <div class="card-meta">
            <div v-if="card.duration" class="meta-item">
              <img
                class="icon-duration black"
                src="/images/icon-duration-black.svg"
              />
              <img
                class="icon-duration white"
                src="/images/icon-duration-white.svg"
              />
              <span class="duration">{{ card.duration }}</span>
            </div>
            <span v-if="card.duration" class="separator"></span>
            <div v-if="card.audience" class="meta-item">
              <img
                class="icon-audience black"
                src="/images/icon-audience-black.svg"
              />
              <img
                class="icon-audience white"
                src="/images/icon-audience-white.png"
              />
              <span class="audience">{{ card.audience }}</span>
            </div>
          </div>
          <p class="description">{{ card.description }}</p>
          <div class="card-cta">
            <a
              class="cta-button"
              href="mailto:ai-training@pavillonnoir.com"
              rel="noopener noreferrer"
            >
              {{ card.cta_text }}
            </a>
          </div>
        </div>
      </div>
    </section>
    <div v-if="showBottom && acf.chatgpt_certified" class="bottom-content">
      <span class="bottom-text">{{ acf.chatgpt_certified }}</span>
      <a
        class="bottom-logo-wrapper"
        href="https://certification.afnor.org/qualite/referentiel-national-qualite-decret-2019-formation-professionnelle"
        target="_blank"
      >
        <img src="/images/logo-qualiopi.png" />
      </a>
    </div>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'
export default {
  name: 'FeatureCards',
  data() {
    const path = (this.$route && this.$route.path) || ''
    const normalized = path.replace(/\/+$/, '')

    return {
      showBottom: normalized === '/training-fr'
    }
  },

  computed: {
    ...mapGetters('training', ['acf']),
  },
}
</script>

<style scoped lang="scss">
.feature-cards-section {
  margin-bottom: 100px;
  padding: 0 clamp(30px, 8.125vw, 156px);
  margin-top: 100px;
  @include responsive('tablet') {
    padding: 0 $p-mobile;
    margin-bottom: $m-large-mobile;
  }
}

.feature-cards {
  margin-top: 50px;
  display: grid;
  grid-template-columns: repeat(3, 1fr); /* 3 equal columns */
  gap: 20px; /* Space between the cards */
  width: 100%;
  box-sizing: border-box;
  margin-bottom: clamp(50px, 10vw, 100px); /* Proportional margin-bottom */

  @include responsive('tablet') {
    grid-template-columns: repeat(2, 1fr); /* 2 columns */
    padding: 0;
    margin-top: 0;
  }
  @include responsive('phone') {
    grid-template-columns: 1fr; /* 1 column */
    margin-bottom: $m-small-mobile;
  }
}

.card {
  position: relative;
  border-radius: 30px;
  background-size: cover;
  background-position: center;
  padding: clamp(30px, 2.34vw, 45px) clamp(28px, 2.14vw, 41px);
  box-sizing: border-box;
  border: 0;
  overflow: hidden;
  min-height: clamp(500px, 60.2vh, 650px);
  z-index: 0;

  &:first-child {
    .card-cta {
      a {
        background-color: rgba(255, 255, 255, 0.4);
      }
    }
  }

  &:first-child::before {
    content: '';
    position: absolute;
    inset: 0;
    background-image: inherit; /* reprend le background-image du parent */
    background-size: cover;
    background-position: center;
    filter: blur(32px);
    z-index: 0;
    transform: scale(1.1); /* pour compenser le flou qui dépasse */
  }
  &:first-child > * {
    z-index: 1; /* pour que le contenu passe au-dessus */
  }

  &.dark:not(:last-child)::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(0, 0, 0, 0.5);
    z-index: -1; /* Ensure the overlay is behind the content */
    &:first-child {
      backdrop-filter: blur(5px); /* Apply blur effect to the content behind */
    }
  }

  .top-logo-pn {
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
    top: 55px;
    @include responsive('phone') {
      top: 30px;
      svg {
        height: 30px;
      }
    }
  }

  @include responsive('tablet') {
    min-height: 500px;
    padding: 20px 20px;
  }

  @include responsive('phone') {
    min-height: 400px;
  }
}

.card-header {
  padding: 0 !important;
  background-color: transparent;
  border-radius: unset;
  border-bottom: unset;
  height: 28px;
}

.card-header-title,
.card-header-tagline {
  font-size: clamp(12px, 0.73vw, 14px);
  line-height: clamp(14px, 0.84vw, 16px);
  font-family: Helvetica, sans-serif;
  color: #000;
}

.card-header-tagline {
  font-family: $HelveticaBold;
}

.card-content {
  padding-top: clamp(30px, 5vw, 100px); /* Proportional padding-top */
  box-sizing: border-box;
}

.card-content-title {
  font-family: $NoeRegular;
  font-size: clamp(32px, 2.6vw, 50px);
  line-height: clamp(32px, 2.55vw, 49px);
  color: #000;
  text-align: center;
  padding: 0 1.5vw;
  word-break: keep-all;
  overflow-wrap: normal;
  margin-bottom: 28px;
  @include responsive('phone') {
    margin-bottom: 20px;
  }
}

.card-content-tagline {
  font-family: $HelveticaBold;
  font-size: clamp(16px, 0.94vw, 18px);
  line-height: clamp(20px, 1.15vw, 22px);
  color: #000;
  text-align: center;

  @include responsive('phone') {
    line-height: clamp(16px, 0.94vw, 18px);
  }
}

.card-meta {
  display: flex;
  align-items: center; /* aligns the whole row vertically */
  flex-direction: row;
  justify-content: center;
  margin-bottom: 28px;
}

.meta-item {
  white-space: nowrap;
}

.duration,
.audience {
  font-family: $HelveticaRegular, sans-serif;
  font-size: 14px; /* Font size adjusts but doesn't exceed 14px */
  line-height: 16px; /* Line height adjusts but doesn't exceed 16px */
  color: #000;
  display: inline-flex;
  align-items: center;
  vertical-align: baseline; /* Make sure text aligns with icons */

  @include responsive('desktop') {
    font-size: 12px; /* Font size adjusts but doesn't exceed 14px */
    line-height: 12px; /* Line height adjusts but doesn't exceed 16px */
  }
}

.separator {
  display: flex;
  align-items: center;
  justify-content: center;
}

.separator::before {
  content: '|'; /* Inserts the pipe symbol */
  font-size: clamp(14px, 1vw, 18px); /* Control the size of the pipe */
  color: #000; /* Adjust the color to match the theme */
  margin: 0 8px; /* Adjust spacing between the pipe and the adjacent elements */
}

.description {
  font-family: $HelveticaRegular, sans-serif;
  font-size: clamp(16px, 1vw, 18px);
  line-height: clamp(18px, 1.15vw, 20px);
  color: #000;
  margin: 1vw 0;
  text-align: center;
  padding: 0 2vw;

  @include responsive('desktop') {
    font-size: 14px;
  }

  @include responsive('tablet') {
    font-size: clamp(16px, 1vw, 18px);
  }
}

.card-cta {
  display: flex;
  justify-content: center;
  width: 100%;
  margin-top: 2rem;
}

.cta-button {
  position: absolute; /* Absolute positioning within the card */
  bottom: 44px; /* Distance from the bottom of the card */
  left: 50%; /* Center horizontally */
  transform: translateX(-50%); /* Adjust for true centering */
  background-color: rgba(255, 255, 255, 0.2); /* 50% opacity white background */
  backdrop-filter: blur(5px); /* Apply blur effect to the content behind */
  border-radius: 9999px;
  font-family: $HelveticaBold, sans-serif;
  font-size: clamp(12px, 1vw, 15px);
  line-height: clamp(22px, 1.5vw, 28px);
  color: #000;
  padding: 0.5em 1.5em;
  border: none;
  cursor: pointer;
  display: inline-block;
  text-align: center;
  text-decoration: none;
  text-transform: uppercase;
  transition: background-color 0.3s ease-in-out, color 0.3s ease-in-out;
  padding-top: 0.8rem;

  @include responsive('phone') {
    bottom: 20px;
  }

  &:hover {
    background-color: rgba(255, 255, 255, 0.8);
    color: #000 !important;
  }
}

.card.light,
.card.light svg path,
.card.light * {
  color: #000 !important;
  fill: #000 !important;
}

.card.light .icon-duration.white {
  display: none;
}

.card.light .icon-audience.white {
  display: none;
}

.card.dark,
.card.dark * {
  color: #fff;
}

.card.dark .separator::before {
  color: #fff;
}

// .card .card-cta a {
//   color: #000 !important;
// }

.icon-duration,
.icon-audience {
  height: 12px;
  width: auto;
  vertical-align: middle; /* Ensures the icons align with text */
}

.card.dark .icon-duration.black {
  display: none;
}

.card.dark .icon-audience.black {
  display: none;
}

.bottom-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin-top: 20px;

  @include responsive('tablet') {
    margin-top: 30px;
  }
}

.bottom-text {
  font-family: $HelveticaRegular;
  font-weight: 400;
  font-size: clamp(25px, 5vw, 25px); /* Proportional font size */
  line-height: clamp(28px, 6vw, 28px); /* Proportional line height */
  color: #000;
  margin-bottom: 24px;

  @include responsive('phone') {
    font-size: 15px;
    line-height: 17px;
  }
}

.bottom-logo-wrapper {
  width: 170px;
  padding: 13px 11px;
  border: 1px solid #000;
  img {
    display: inline-block;
    max-height: 37px;
  }
}
</style>
