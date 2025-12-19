<template>
  <section class="about">
    <!-- eslint-disable-next-line vue/no-v-html -->
    <div class="about-title" v-html="catchphrase.paysage"></div>
    <!-- eslint-disable-next-line vue/no-v-html -->
    <div class="about-title-mobile" v-html="catchphrase.portrait"></div>
    <nuxt-link to="/agency" class="about-link no-capitalize"
      >Learn more</nuxt-link
    >
  </section>
</template>
<script>
export default {
  name: 'HomeAbout',
  props: {
    catchphrase: {
      type: [Array, Object, String],
      default: null,
    },
  },
}
</script>
<style lang="scss">
.about {
  padding: 23.1875rem 5.625rem;

  @include responsive('widescreen') {
    padding: calc(23.1875rem * 0.75) calc(5.625rem * 0.75);
  }

  @include responsive('desktop') {
    padding: calc(23.1875rem * 0.64) calc(5.625rem * 0.64);
  }

  @include responsive('tablet') {
    padding: calc(23.1875rem * 0.51) calc(5.625rem * 0.51);
  }

  @include responsive('phone') {
    padding: 10rem 1.375rem;
  }

  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;

  h2 {
    @include h1;
    text-align: center !important;
    margin-bottom: 0.4375rem;
    color: $primary;
  }

  .about-link {
    @include link;
    color: $primary;
    text-decoration: underline;
    margin-top: 1.5rem;
    opacity: 1;
    color: $primary;

    &:hover {
      font-weight: 800;
    }
  }

  .about-title {
    @media (max-width: 770px) {
      display: none;
    }
  }

  .about-title-mobile {
    @media (min-width: 770px) {
      display: none;
    }
  }
}
</style>
