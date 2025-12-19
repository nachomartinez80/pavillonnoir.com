<template>
  <header id="headerId" ref="navbar" class="displayOrNotMenu removeNotMenu">
    <div class="header">
      <div class="logo" @click="toggleMenu">
        <img
          class="logo-img"
          src="/images/logo.png"
          alt="Logo"
          width="41.084"
          height="48.001"
        />
      </div>
      <ul role="nav" class="navbar">
        <!-- 👇 Lang switcher, only shown on /training -->
        <li v-if="showTrainingLangSwitcher" class="lang-switcher">
          <a href="/training" :class="{ active: isEn }">
            EN
          </a>
          <span>/</span>
          <a href="/training-fr" :class="{ active: isFr }">
            FR
          </a>
        </li>
        <li>
          <nuxtLink to="/" class="menu-item">Home</nuxtLink>
        </li>
        <li>
          <NuxtLink to="/training" class="menu-item">AI Training</NuxtLink>
        </li>
        <li>
          <NuxtLink to="/projects" class="menu-item">Projects</NuxtLink>
        </li>
        <li>
          <NuxtLink to="/agency" class="menu-item">The Agency</NuxtLink>
        </li>
        <!-- <li>
          <NuxtLink to="/insights" class="menu-item">Veille</NuxtLink>
        </li> -->
      </ul>
      <div v-if="showTrainingLangSwitcher" class="lang-switcher mobile">
        <a href="/training" :class="{ active: isEn }">
          EN
        </a>
        <span>/</span>
        <a href="/training-fr" :class="{ active: isFr }">
          FR
        </a>
      </div>


    </div>
    <div :class="isOpen ? 'hamburger d-flex show' : 'hamburger d-flex'">
      <div class="hamburger-container">
        <div class="logo" @click="toggleMenu">
          <!-- <img
            src="/images/logo.png"
            class="logo-img"
            alt="Website Logo"
            width="41.084"
            height="48.001"
          /> -->
        </div>
        <div class="hamburger-menu">
          <ul role="nav">
            <li class="hamburger-menu__item" @click="toggleMenu">
              <nuxtLink to="/">Home</nuxtLink>
            </li>
            <li class="hamburger-menu__item" @click="toggleMenu">
              <nuxtLink to="/projects">Projects</nuxtLink>
            </li>
            <li class="hamburger-menu__item" @click="toggleMenu">
              <NuxtLink to="/training" class="menu-item">AI Training</NuxtLink>
            </li>
            <li class="hamburger-menu__item" @click="toggleMenu">
              <nuxtLink to="/agency">The Agency</nuxtLink>
            </li>
            <!-- <li class="hamburger-menu__item" @click="toggleMenu">
              <nuxtLink to="/insights">Veille</nuxtLink>
            </li> -->
          </ul>
        </div>
        <div class="hamburger-infos">
          <div class="hamburger-infos__connect">
            <h2 class="hamburger-title">connect</h2>
            <div class="jobs-connect__link">
              <a
                v-for="(connectLink, index) in connectLinks"
                :key="index"
                :href="`mailto:${connectLink.connect_link}`"
                >{{ connectLink.connect_label }}</a
              >
            </div>
          </div>
          <div class="hamburger-infos__social">
            <h3 class="hamburger-title">Follow us</h3>
            <p class="hamburger-text">
              <span v-for="(social, index) in socialLinks" :key="index">
                <a
                  :href="social.social_link"
                  rel="noreferrer"
                  target="_blank"
                  >{{ social.social_abbreviation }}</a
                >
              </span>
            </p>
          </div>
          <div class="hamburger-infos__address">
            <h2 class="hamburger-title">Address</h2>
            <a :href="addressLink" target="_blank">
              <address class="hamburger-text text-underline text-address">
                {{ address }}
              </address>
            </a>
          </div>
          <div class="hamburger-infos__phone">
            <h2 class="hamburger-title">Phone</h2>
            <p class="hamburger-text">
              <a :href="`tel:${phoneNumber}`" class="text-light"
                >{{ phoneNumber }}
              </a>
            </p>
          </div>
        </div>
      </div>
      <div v-if="isOpen" class="grey-container" @click="toggleMenu"></div>
    </div>
  </header>
</template>
<script>
export default {
  name: 'HeaderDesktop',
  data() {
    return {
      isOpen: false,
      connectLinks: [],
      socialLinks: [],
      address: '',
      phoneNumber: '',
      addressLink: '',
      currentLang: 'en', // default: EN
    }
  },
  async fetch() {
    const data = this.$store.state.footer
    this.connectLinks = await data[0].acf.connect
    this.address = await data[0].acf.address
    this.phoneNumber = await data[0].acf.phone
    this.socialLinks = await data[0].acf.social_links
    this.addressLink = await data[0].acf.address_link
  },
  // ✅ only show switcher on /training
  computed: {
    showTrainingLangSwitcher() {
      const path = (this.$route && this.$route.path) || ''

      // remove trailing slash if there is one
      const normalized = path.replace(/\/+$/, '')

      return normalized === '/training' || normalized === '/training-fr'
    },
    isEn() {
      const path = (this.$route && this.$route.path) || ''
      const normalized = path.replace(/\/+$/, '')
      return normalized === '/training'
    },
    isFr() {
      const path = (this.$route && this.$route.path) || ''
      const normalized = path.replace(/\/+$/, '')
      return normalized === '/training-fr'
    }
  },
  mounted() {
    this.$fetch()
  },
  methods: {
    toggleMenu() {
      this.isOpen = !this.isOpen
      if (this.isOpen) {
        // add class ".logo-img-phone" to apply rotation on mobile screen with css
        document.querySelector('.logo-img').classList.add('logo-img-phone')
      } else {
        // remove
        document.querySelector('.logo-img').classList.remove('logo-img-phone')
      }
    },
    closeMenu() {
      this.isOpen = false
    },
    async switchLang(lang) {
      if (lang === this.currentLang) return

      this.currentLang = lang

      const slug = lang === 'fr' ? 'ai-training-fr' : 'ai-training'
      await this.$store.dispatch('training/fetchTraining', { slug })
    },
  },
}
</script>
<style lang="scss" scoped>
header {
  position: relative;
}

.header {
  display: flex;
  justify-content: space-between;
  position: fixed;
  width: 100%;
  padding: 1.875rem 5.625rem 0 5.625rem;
  mix-blend-mode: difference !important;
  z-index: 999;

  @include responsive('widescreen') {
    padding: calc(1.875rem * 0.75) calc(5.625rem * 0.75) 0 calc(5.625rem * 0.75);
  }

  @include responsive('desktop') {
    padding: calc(1.875rem * 0.64) calc(5.625rem * 0.64) 0 calc(5.625rem * 0.64);
  }

  @include responsive('tablet') {
    padding: calc(1.875rem * 0.51) calc(5.625rem * 0.51) 0 calc(5.625rem * 0.51);
    position: absolute;
  }

  .navbar {
    padding: 0.5rem 0;

    ul {
      margin: 0rem;
    }

    .menu-item {
      font-size: 1.125rem;
      line-height: 1.5rem;
      letter-spacing: 0.0112rem;
      font-family: $IBMPlexMono;
      color: $white;
      margin: 0 0 0 30px;

      &:hover {
        color: $white;
        text-decoration: underline;
      }
    }

    @media (max-width: 770px) {
      display: none;
    }
  }
}

.logo {
  position: relative;

  &-img {
    transition: transform 0.3s ease-in-out;
    cursor: pointer;
    z-index: 999999999;

    // apply hover only if not phone
    @media (min-width: 770px) {
      &:hover {
        transform: rotate(180deg);
      }
    }

    // this one just for phone
    @include responsive('phone') {
      &-phone {
        transform: rotate(180deg);
      }
    }
  }
}

.hamburger {
  position: fixed;
  z-index: 99;
  inset: 0;
  transform: translateX(-100%);
  transition: all 0.2s ease-in-out;
  display: flex;

  @media (max-width: 770px) {
    transform: translateY(-200%);

    &-container {
      .logo {
        display: flex;
        justify-content: center;
      }
    }
  }

  &-container {
    background: $primary;
    width: 501px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;

    @include responsive('widescreen') {
      width: calc(501px * 0.75);
    }

    @include responsive('desktop') {
      width: calc(501px * 0.64);
    }

    @include responsive('tablet') {
      width: calc(501px * 0.51);
    }

    padding: 30px 90px 90px;

    @include responsive('phone') {
      padding: 30px 30px 30px;
      width: 100%;
    }
  }

  .grey-container {
    flex: 1;
    animation: fadeIn 0.5s ease-in;
    background-color: rgba(112, 112, 112, 0.5);
  }

  .grey-container {
    flex: 1;
    animation: fadeIn 0.5s ease-in;
    background-color: rgba(112, 112, 112, 0.5);
  }

  &-menu {
    margin-top: 6.25rem;

    @include responsive('widescreen') {
      margin-top: calc(6.25rem * 0.75);
    }

    @include responsive('desktop') {
      margin-top: calc(6.25rem * 0.64);
    }

    @include responsive('tablet') {
      margin-top: calc(6.25rem * 0.51);
    }

    @include responsive('phone') {
      a {
        font-size: 2.25rem;
        line-height: 2.625rem;
      }
    }

    color: $white;

    ul {
      padding: 0;
    }

    &__item {
      @include menuItem;
      margin: 5px 0;

      :hover {
        transition: all 0.2s ease-in-out;
        text-decoration: underline !important;
      }

      a {
        color: $white;
      }
    }
  }

  &.show {
    transform: translateX(0);
    transition: transform 0.2s ease-in-out;
  }

  &-infos {
    margin: 11.875rem 3rem 5.625rem 0;

    @include responsive('widescreen') {
      margin: calc(11.875rem * 0.75) calc(3rem * 0.75) calc(5.625rem * 0.75) 0;
    }

    @include responsive('desktop') {
      margin: calc(11.875rem * 0.64) calc(3rem * 0.64) calc(5.625rem * 0.64) 0;
    }

    @include responsive('tablet') {
      margin: calc(11.875rem * 0.51) calc(3rem * 0.51) calc(5.625rem * 0.51) 0;
    }

    .hamburger-title {
      @include footer-caption;
      color: $tertiary;
      text-transform: uppercase;
      font-weight: normal;
      margin-bottom: 10px;
    }

    .hamburger-text {
      @include footer;
      color: $white;
      font-weight: normal;
      margin-bottom: 1.875rem !important;

      &.text-address {
        width: 10.5rem;
      }

      &.text-underline {
        &:hover {
          text-decoration: underline;
        }
      }

      a {
        &:hover {
          text-decoration: underline;
        }
      }

      span {
        margin-right: 1.25rem;

        a {
          color: $white;

          &:hover {
            text-decoration: underline;
          }
        }
      }
    }

    .jobs-connect__link {
      display: flex;
      justify-content: start;
      align-items: center;
      margin-top: 0.625rem;
      margin-bottom: 1.875rem;

      a {
        @include footer;
        margin-right: 1.25rem;
        color: $white;
        font-weight: normal;

        &:hover {
          text-decoration: underline;
        }
      }
    }
  }
}

@include responsive('widescreen') {
  padding: calc(1.875rem * 0.75) (5.625rem * 75);
}

@include responsive('desktop') {
  padding: calc(1.875rem * 0.64) (5.625rem * 64);
}

@include responsive('tablet') {
}

@include responsive('phone') {
  .header {
    justify-content: center;
  }

  .hamburger {
    transform: translateY(-200%);

    &-container {
      .logo {
        display: flex;
        justify-content: center;
      }
    }

    &-container {
      padding: 1.875rem;
    }

    &-menu {
      margin-top: 2.375rem;
      color: $white;

      &__item {
        @include h3;
        margin: 0.3125rem 0;
      }
    }

    &.show {
      transform: translateX(0);
      transition: transform 0.2s ease-in-out;
    }

    &-infos {
      margin-top: 7.6875rem;
      margin-bottom: 5.625rem;

      .hamburger-title {
        @include footer-caption;
        color: $tertiary;
        text-transform: uppercase;
        font-weight: normal;
        margin-bottom: 10px;
      }
    }
  }
}

@keyframes fadeIn {
  0% {
    background-color: transparent;
  }

  100% {
    background-color: rgba(112, 112, 112, 0.5);
  }
}

@media (max-width: 770px) {
  .hamburger-menu {
    margin-top: 4rem;
  }

  .hamburger-infos {
    margin-top: 4rem;
    margin-bottom: 1.53rem;
  }
}

// SWITCHER
.lang-switcher {
  display: flex;
  align-items: center;
  gap: 6px;

  a {
    font-size: 1.125rem;
    font-family: $IBMPlexMono;
    color: rgba($white, 0.6);
    text-decoration: none;
    cursor: pointer;

    &.active {
      color: $white;
      font-weight: 600;
      text-decoration: underline;
    }

    &:hover {
      color: $white;
    }
  }

  span {
    color: rgba($white, 0.4);
  }
}

/* desktop vs mobile behavior */
.navbar .lang-switcher {
  display: flex;
}

.lang-switcher.mobile {
  display: none;
}

@media (max-width: 770px) {
  .navbar .lang-switcher {
    display: none;      // hide desktop switcher
  }

  .lang-switcher.mobile {
    display: flex;      // show mobile switcher
    margin-left: auto;  // push it to the right in .header
  }

  .header {
    justify-content: space-between; // align logo left, lang-switcher right
  }
}

@media (max-width: 770px) {
  .header {
    justify-content: flex-end !important;  // pushes switcher to the right
    // position: fixed;                       // KEEP IT STICKY
    top: 0;
    left: 0;
    right: 0;
    height: 70px;                          // ⬅ important (match your desktop padding visually)
    padding: 0 1.5rem;                     // tighter mobile padding
    display: flex;
    align-items: center;                   // keeps the switcher vertically aligned
    background: transparent;               // ensure no white background
  }
  /* Center the logo perfectly */
  .logo {
    position: absolute !important;
    left: 50%;
    transform: translateX(-50%);
    top: 50%;
    transform: translate(-50%, -50%);      // vertically centered inside header
    z-index: 9999;
  }

  /* Show mobile switcher */
  .lang-switcher.mobile {
    display: flex !important;
    margin-left: auto;                     // push to right edge
  }

  /* Hide desktop switcher inside <ul> */
  .navbar .lang-switcher {
    display: none !important;
  }
}

</style>
