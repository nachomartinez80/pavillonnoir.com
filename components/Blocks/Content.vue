<template>
  <div v-bind="classStyle">
    <div :class="isBoxed == 'boxed' ? 'content-block-space' : ''">
      <div
        v-if="block.type === 'image'"
        :class="
          block.margin.bottom === 'large'
            ? 'block-type-image large'
            : 'block-type-image small'
        "
      >
        <div class="paysage">
          <SharedImageContent :source="block.image.paysage.sizes.large" />
        </div>
        <div class="portrait">
          <SharedImageContent
            :source="
              block.image.portrait
                ? block.image.portrait.sizes.large
                : block.image.paysage.sizes.large
            "
          />
        </div>
      </div>
      <div
        v-if="block.type === 'video'"
        class="block-type video"
        :class="block.margin.bottom === 'large' ? 'large' : 'small'"
      >
        <div class="paysage">
          <shared-video :source="block.video.paysage" />
        </div>
        <div class="portrait">
          <shared-video
            :source="
              block.video.portrait.source
                ? block.video.portrait
                : block.video.paysage
            "
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import SharedImageContent from '@/components/shared/ImageContent.vue'
export default {
  name: 'BlocksContent',
  components: {
    SharedImageContent,
  },
  props: {
    block: {
      type: Object,
      default: null,
    },
  },

  data() {
    return {
      classStyle: {
        class: 'block-content image-content ',
      },
    }
  },

  computed: {
    isBoxed() {
      return this.block.width
    },
  },

  mounted() {
    this.getMargeAndWidth(
      this.block.width,
      this.block.margin.top,
      this.block.margin.bottom
    )
  },
  methods: {
    getMargeAndWidth(width, margeTop, margeBottom) {
      this.classStyle.class += ` ${width}-${margeTop}-${margeBottom}`
      return this.classStyle
    },
  },
}
</script>
<style lang="scss" scoped>
.image-content {
  .paysage {
    @include responsive('phone') {
      display: none;
    }
  }
  .portrait {
    @media (min-width: 770px) {
      display: none;
    }
  }
}

.large {
  margin-bottom: $m-large;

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
</style>
