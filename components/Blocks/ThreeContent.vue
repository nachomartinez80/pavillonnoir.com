<template>
  <div v-bind="classStyle">
    <div :class="isBoxed == 'boxed' ? 'content-block-space' : ''">
      <div
        :id="block.margin.bottom === 'large' ? 'large' : 'small'"
        :class="
          block.orientation === 'reverse' ? 'content reverse' : 'content '
        "
      >
        <div class="first-part">
          <div class="first-content">
            <div
              v-if="block.content.first_content.type === 'image'"
              class="block-type-image"
            >
              <div class="paysage">
                <SharedImageContentOne
                  v-if="block.content.first_content.image.paysage.sizes.large"
                  :source="
                    block.content.first_content.image.paysage.sizes.large
                  "
                />
              </div>
              <div class="portrait">
                <SharedImageContentOne
                  :source="
                    block.content.first_content.image.portrait
                      ? block.content.first_content.image.portrait.sizes.large
                      : block.content.first_content.image.paysage.sizes.large
                  "
                />
              </div>
            </div>
            <div
              v-if="block.content.first_content.type === 'video'"
              class="block-type video"
            >
              <div class="paysage">
                <shared-video
                  :source="block.content.first_content.video.paysage"
                />
              </div>
              <div class="portrait">
                <shared-video
                  :source="
                    block.content.first_content.video.portrait
                      ? block.content.first_content.video.portrait
                      : block.content.first_content.video.paysage
                  "
                />
              </div>
            </div>
          </div>
        </div>
        <div class="second-part">
          <div class="second-content">
            <div
              v-if="block.content.second_content.type === 'image'"
              class="block-type-image"
            >
              <div class="paysage">
                <SharedImageThreeContent
                  v-if="block.content.second_content.image.paysage.sizes.large"
                  :source="
                    block.content.second_content.image.paysage.sizes.large
                  "
                />
              </div>
              <div class="portrait">
                <SharedImageThreeContent
                  :source="
                    block.content.second_content.image.portrait
                      ? block.content.second_content.image.portrait.sizes.large
                      : block.content.second_content.image.paysage.sizes.large
                  "
                />
              </div>
            </div>
            <div
              v-if="block.content.second_content.type === 'video'"
              class="block-type video"
            >
              <div class="paysage">
                <shared-video
                  :source="block.content.second_content.video.paysage"
                />
              </div>
              <div class="portrait">
                <shared-video
                  :source="
                    block.content.second_content.video.portrait
                      ? block.content.second_content.video.portrait
                      : block.content.second_content.video.paysage
                  "
                />
              </div>
            </div>
          </div>
          <div class="third-content">
            <div
              v-if="block.content.third_content.type === 'image'"
              class="block-type-image"
            >
              <div class="paysage">
                <SharedImageThreeContent
                  :source="
                    block.content.third_content.image.paysage.sizes.large
                  "
                />
              </div>
              <div class="portrait">
                <SharedImageThreeContent
                  :source="
                    block.content.third_content.image.portrait
                      ? block.content.third_content.image.portrait.sizes.large
                      : block.content.third_content.image.paysage.sizes.large
                  "
                />
              </div>
            </div>
            <div
              v-if="block.content.third_content.type === 'video'"
              class="block-type video"
            >
              <div class="paysage">
                <shared-video
                  v-if="block.content.third_content.video.paysage"
                  :source="block.content.third_content.video.paysage"
                />
              </div>
              <div class="portrait">
                <shared-video
                  :source="
                    block.content.third_content.video.portrait
                      ? block.content.third_content.video.portrait
                      : block.content.third_content.video.paysage
                  "
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import SharedImageThreeContent from '@/components/shared/ImageThreeContent.vue'
import SharedImageContentOne from '@/components/shared/ImageContentOne.vue'

export default {
  name: 'BlocksThreeContent',
  components: { SharedImageThreeContent, SharedImageContentOne },
  props: {
    block: {
      type: Object,
      default: null,
    },
  },
  data() {
    return {
      classStyle: {
        class: 'block-three-content',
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
.block-three-content {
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

  .second-content {
    margin-bottom: 1.78rem;

    @include responsive('widescreen') {
      margin-bottom: calc(1.78rem * 0.75);
    }

    @include responsive('desktop') {
      margin-bottom: calc(1.78rem * 0.64);
    }

    @include responsive('tablet') {
      margin-bottom: calc(1.78rem * 0.51);
    }

    @include responsive('phone') {
      margin-bottom: 0.75rem;
    }
  }

  @media (min-width: 771px) {
    .content {
      min-height: max-content;
      margin-bottom: 1rem;
    }
  }

  .content {
    min-height: max-content;
    display: grid;
    grid-template-columns: 1fr 1fr;

    @include responsive('phone') {
      grid-template-columns: 1fr;
    }

    grid-gap: 1.78rem;

    @include responsive('widescreen') {
      grid-gap: calc(1.78rem * 0.75);
    }

    @include responsive('desktop') {
      grid-gap: calc(1.78rem * 0.64);
    }

    @include responsive('tablet') {
      grid-gap: calc(1.78rem * 0.51);
    }

    @include responsive('phone') {
      grid-gap: 0.75rem;
    }
  }

  .reverse {
    grid-auto-flow: dense;

    .first-part {
      grid-column: 2;
      position: relative;

      @include responsive('phone') {
        grid-column: 1;
      }
    }
  }

  .first-content {
    // position: absolute;
    // top: 0;
    // right: 0;
    // bottom: 0;
    // left: 0;
    height: 100%;

    .block-type-image {
      height: 100%;

      .paysage {
        height: 100%;
      }
    }
  }

  .second-part {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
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

#large {
  margin-bottom: $m-large;

  @include responsive('phone') {
    margin-bottom: $m-large-mobile;
  }
}

#small {
  margin-bottom: $m-small;

  @include responsive('phone') {
    margin-bottom: $m-small-mobile;
  }
}
</style>
