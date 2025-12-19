<!-- eslint-disable vue/no-v-html -->
<template>
  <b-row
    :class="
      block.orientation === 'right'
        ? 'justify-content-end'
        : 'justify-content-start' || block.orientation === 'center '
        ? 'center-large'
        : null
    "
    class="description-container"
  >
    <b-col
      :md="block.orientation === 'center' ? '12' : `6 ${block.orientation}`"
      class="resume"
      :class="block.margin_bottom === 'large' ? 'large' : 'small'"
    >
      <h3 class="title" v-html="block.title"></h3>
      <!-- eslint-disable-next-line vue/no-v-html -->
      <div
        v-if="block.description"
        class="des"
        v-html="block.description"
      ></div>
    </b-col>
  </b-row>
</template>
<script>
export default {
  name: 'BlocksDescription',
  props: {
    block: {
      type: Object,
      default: null,
    },
  },
}
</script>
<style lang="scss">
.justify-content-end {
  margin: 0;
  .resume {
    margin: 0;
    padding: 0;
    .title {
      /* text-align: justify; */
    }
  }
}
.center-large {
  margin: 0;

  .resume {
    margin: 0;
    padding: 0;
  }
}
.description-container {
  padding: 0 calc(7.625rem * 0.75);

  /* margin: 0; */
  /* padding-left: unset; */
  /* padding-left: 5.625rem; */
  /* padding-right: 5.625rem; */
  padding-left: 5.625rem;
  /* padding-right: 5.625rem; */

  @include responsive('widescreen') {
    padding-left: calc(5.625rem * 0.75);
    padding-right: calc(5.625rem * 0.75);
  }

  @include responsive('desktop') {
    padding-left: calc(5.625rem * 0.64);
    padding-right: calc(5.625rem * 0.64);
  }

  @include responsive('tablet') {
    padding-left: calc(5.625rem * 0.51);
    padding-right: calc(5.625rem * 0.51);
  }

  @include responsive('phone') {
    padding: 0 24px;
  }

  /* @include responsive('desktop') {
        padding: 0 calc(5.625rem * 0.64);
      } */

  .title {
    @include h2;
  }

  .des {
    @include caption;
    margin-top: 2rem;
    font-size: 18px;
    margin-right: 0;
    p {
      /* text-align: justify; */
    }
  }

  .large {
    margin-bottom: $m-large;
    /* padding-left: 0;
    padding-right: 0; */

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
}

.description {
  .resume {
    /* padding: 0 5.625rem; */
    margin-bottom: 9.375rem;

    @include responsive('desktop') {
      /* padding: 0 calc(5.625rem * 0.75); */
      margin-bottom: calc(9.375rem * 0.75);
    }

    @include responsive('widescreen') {
      /* padding: 0 calc(5.625rem * 0.64); */
      margin-bottom: calc(9.375rem * 0.64);
    }

    @include responsive('tablet') {
      /* padding: 0 calc(5.625rem * 0.51); */
      margin-bottom: calc(9.375rem * 0.51);
    }

    display: flex;
    flex-direction: column;
    justify-content: space-between;

    h3 {
      @include description;
      margin-bottom: 0.875rem;
    }

    p {
      @include caption;
    }
  }
}

.center-large {
  width: 100%;
}
</style>
