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
                <SharedImageTwoContent
                  v-if="block.content.first_content.image.paysage.sizes.large"
                  :source="
                    block.content.first_content.image.paysage.sizes.large
                  "
                />
              </div>
              <div class="portrait">
                <SharedImageTwoContent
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
                    block.content.first_content.video.portrait.source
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
                <SharedImageTwoContent
                  v-if="block.content.second_content.image.paysage.sizes.large"
                  :source="
                    block.content.second_content.image.paysage.sizes.large
                  "
                />
              </div>
              <div class="portrait">
                <SharedImageTwoContent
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
                    block.content.second_content.video.portrait.source
                      ? block.content.second_content.video.portrait
                      : block.content.second_content.video.paysage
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
<!-- <template>
  <div v-bind="classStyle">
    <div :class="isBoxed == 'boxed' ? 'content-block-space':''">
    <b-row id="row-b-b">
      <b-col md="12" lg="6" class="block-type-image">
        <div
          v-if="block.content.first_content.type === 'image'"
          class="block-type-image"
          :class="block.margin.bottom === 'large' ? 'large' : 'small'"
        >
          <div class="paysage">
            <SharedImageTwoContent
              :source="block.content.first_content.image.paysage.sizes.large"
            />
          </div>
          <div class="portrait">
            <SharedImageTwoContent
              :source="block.content.first_content.image.portrait ? block.content.first_content.image.portrait.sizes.large : block.content.first_content.image.paysage.sizes.large"
            />
          </div>
        </div>
        <div
          v-if="block.content.first_content.type === 'video'"
          class="block-type video"
          :class="block.margin.bottom === 'large' ? 'large' : 'small'"
        >
          <div class="paysage">
            <shared-video :source="block.content.first_content.video.paysage" />
          </div>
          <div class="portrait">
            <shared-video
              :source="block.content.first_content.video.portrait ? block.content.first_content.video.portrait : block.content.first_content.video.paysage"
            />
          </div>
        </div>
      </b-col>
      <b-col md="12" lg="6" class="block-type">
        <div
          v-if="block.content.second_content.type === 'image'"
          class="block-type-image"
          :class="block.margin.bottom === 'large' ? 'large' : 'small'"
        >
          <div class="paysage">
            <SharedImageTwoContent
              :source="block.content.second_content.image.paysage.sizes.large"
            />
          </div>
          <div class="portrait">
            <SharedImageTwoContent
              :source="block.content.second_content.image.portrait ? block.content.second_content.image.portrait.sizes.large : block.content.second_content.image.paysage.sizes.large"
            />
          </div>
        </div>
        <div
          v-if="block.content.second_content.type === 'video'"
          class="block-type video"
          :class="block.margin.bottom === 'large' ? 'large' : 'small'"
        >
          <div class="paysage">
            <shared-video
              :source="block.content.second_content.video.paysage"
            />
          </div>
          <div class="portrait">
            <shared-video
              :source="block.content.second_content.video.portrait ? block.content.second_content.video.portrait :  block.content.second_content.video.paysage"
            />
          </div>
        </div>
      </b-col>
    </b-row>
    </div>
  </div>
</template> -->
<script>
import SharedImageTwoContent from '@/components/shared/ImageTwoContent.vue'
export default {
  name: 'BlocksTwoContent',
  components: { SharedImageTwoContent },
  props: {
    block: {
      type: Object,
      default: null,
    },
  },
  data() {
    return {
      classStyle: {
        class: 'block-two-content',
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
<!-- <style lang="scss" scoped>
.block-two-content {
  background: white;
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

.row{
  margin-left: unset !important;
  margin-right: unset !important;
}

.large {
  margin-bottom: $m-large;
}

.small {
  margin-bottom: $m-small;
}

.block-type-image{
  padding-left: 0 !important;
  padding-right: 10px !important;
  /* margin-left: $m-small; */
}

.block-type{
  padding-left: 10px !important;
  padding-right: 5px !important;
}

#row-b-b{
  /* grid-gap: $m-small; */
  flex-wrap: nowrap;
}
</style> -->

<style lang="scss" scoped>
.block-two-content {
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
    /* @include responsive('widescreen') {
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
    } */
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
      @include responsive('phone') {
        grid-column: 1;
      }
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
