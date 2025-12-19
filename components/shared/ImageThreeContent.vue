<template>
  <div class="image">
    <div v-if="lazyloading" class="loading-image"></div>
    <img
      :key="source"
      :src="source"
      alt=""
      provider="static"
      @load="loadImage"
    />
  </div>
</template>

<script>
export default {
  name: 'ImageThreeContent',
  props: {
    source: {
      type: String,
      required: true,
    },
  },
  data() {
    return {
      mainProps: {
        center: true,
        fluidGrow: true,
        blank: true,
        blankColor: '#bbb',
        class: 'img-fluid',
      },
      lazyloading: true,
    }
  },

  methods: {
    loadImage() {
      this.lazyloading = false
    },
  },
}
</script>
<style lang="scss" scoped>
.image {
  position: relative;
  display: block;
  width: 100%;
  height: 100%;
  // max-height: max-content;

  img {
    /* position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    right: 0; */
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .loading-image {
    /* position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    right: 0; */
    width: 100%;
    min-height: 450px;
    background: #bbb;
    border: none;

    @include responsive('phone') {
      min-height: 250px;
    }
  }
}
</style>
