<template>
  <div class="image">
    <b-img-lazy
      v-bind="mainProps"
      :key="source"
      :src="source"
      alt="block Image"
    ></b-img-lazy>
  </div>
</template>

<script>
export default {
  name: 'SharedImage',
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
  width: 100%;
  max-height: max-content;

  img {
    object-fit: cover;
  }

  .loading-image {
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    right: 0;
    width: 100%;
    min-height: 700px;
    background: #bbb;
    border: none;

    @include responsive('phone') {
      height: 250px;
    }
  }
}
</style>
