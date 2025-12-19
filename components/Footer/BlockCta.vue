<template>
  <div class="block-cta">
    <div class="block-cta-items">
      <NuxtLink :to="link">
        <a :href="link || '#'" class="block-cta-items__link">{{
          title || 'Back to Top'
        }}</a>
      </NuxtLink>
    </div>
    <div class="line"></div>
  </div>
</template>
<script>
export default {
  name: 'FooterBlockCta',
  props: {
    title: {
      type: String,
      default: '',
    },
    link: {
      type: String,
      default: '',
    },
  },
}
</script>
<style lang="scss" scoped>
.block-cta {
  position: relative;
  z-index: 91;
  background: #fff;

  @include responsive('phone') {
    /* position: unset;
   z-index: unset;
   background: unset; */
    /* margin-top: 10rem; */

    position: unset;
    z-index: 9;
    background: white;
  }

  .line {
    height: 7.5rem;
    width: 1px;
    background: $grey;
    display: block;
    margin-left: auto;
    margin-right: auto;
    margin-top: 1rem;

    @include responsive('phone') {
      height: 3.5rem;
    }
  }

  &-items {
    display: flex;
    justify-content: center;

    &__link {
      @include link;
      text-decoration: underline;
      margin-bottom: 1rem;

      &:hover {
        font-weight: 800;
        // text-shadow: 2px 2px 5px black;
      }
    }
  }
}
</style>
