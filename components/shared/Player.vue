<!-- eslint-disable vue/require-default-prop -->
<template>
  <div class="showreel">
    <video
      ref="showreelvideo"
      :poster="source.video.poster.url"
      preload="metadata"
      playsinline
      controlsList="nodownload noplaybackrate"
      disablePictureInPicture
      controls
      step="0.1"
      :class="
        showControls
          ? 'video-player displayControls'
          : 'video-player hiddenControls'
      "
      :height="source.height"
      :width="source.width"
      @ended="reload($event)"
    >
      <source :src="source.video.source.url" type="video/mp4" />
      <track kind="captions" label="English" default />
    </video>
    <svg
      v-if="showBigButton"
      id="button-play"
      class="btn-play"
      data-name="button-play"
      xmlns="http://www.w3.org/2000/svg"
      width="96"
      height="96"
      viewBox="0 0 96 96"
      @click="playVideo"
    >
      <circle id="Ellipse_19" data-name="Ellipse 19" cx="48" cy="48" r="48" />
      <path
        id="Polygone_2"
        data-name="Polygone 2"
        d="M17.957,0,35.915,31.425H0Z"
        transform="translate(67.407 31.126) rotate(90)"
        fill="#fff"
      />
    </svg>
  </div>
</template>
<script>
import { mapActions, mapGetters } from 'vuex'

export default {
  name: 'SharedPlayer',
  props: {
    source: {
      type: Object,
      required: true,
    },
    // eslint-disable-next-line vue/require-default-prop
    index: {
      type: Number,
      required: false,
    },
  },
  data() {
    return {
      showIcon: true,
      ismuted: true,
      showBigButton: true,
      showControls: false,
    }
  },
  computed: {
    ...mapGetters({
      playerActiveIndex: 'ui/player/indexPlayer',
    }),
  },

  watch: {
    playerActiveIndex() {
      if (this.playerActiveIndex !== this.index) {
        this.buttonpause()
      }
    },
  },

  methods: {
    ...mapActions({
      setPlayerIndex: 'ui/player/setPlayerIndex',
    }),
    playVideo() {
      this.setPlayerIndex(this.index)
      const player = this.$refs.showreelvideo

      if (player.paused) {
        player.play()
        this.showBigButton = false
        this.showControls = true
        this.showIcon = false
      }
    },

    reload(event) {
      event.target.load()
      this.showBigButton = true
      this.showControls = false
    },

    buttonpause() {
      const player = this.$refs.showreelvideo
      player.pause()
      this.showBigButton = true
      this.showControls = false
    },
  },
}
</script>
<style lang="scss" scoped>
.showreel {
  position: relative;

  .displayControls::-webkit-media-controls {
    display: flex;
  }

  .hiddenControls::-webkit-media-controls {
    display: none !important;
  }

  .btn-play {
    position: absolute;
    inset: 0;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);

    &.inactive {
      display: none;
    }

    &:hover {
      transition: all 0.5s ease;

      circle {
        fill: $white;
      }

      path {
        fill: $primary;
      }
    }

    @include responsive('phone') {
      width: 56px !important;
    }
  }

  .video-player {
    height: 46.333125rem;

    @include responsive('widescreen') {
      height: calc(46.333125rem * 0.75);
    }

    @include responsive('desktop') {
      height: calc(46.333125rem * 0.64);
    }

    @include responsive('tablet') {
      height: calc(46.333125rem * 0.51);
    }

    @include responsive('phone') {
      height: auto;
      max-width: 100%;
    }
  }

  .controls {
    position: absolute;
    inset: 0;
    background: transparent;
    bottom: 3rem;
    padding: 0 25px;

    #progress-bar::-moz-range-thumb {
      background-color: $white !important;
      border: none;
      border-radius: 50%;
      height: 1rem;
    }

    #progress-bar::-moz-range-progress {
      background-color: $white !important;
      height: 2px;
    }

    input {
      height: 2px;
    }

    input[type='range'] {
      -webkit-appearance: none;
      width: 100%;
      background: transparent;
      position: relative;
      top: -6px;
    }

    input[type='range']:focus {
      outline: none;
    }

    input[type='range']::-webkit-slider-runnable-track {
      width: 100%;
      height: 2px;
      cursor: pointer;
      background: $grey;
    }

    input[type='range']::-webkit-slider-thumb {
      height: 15px;
      width: 15px;
      border-radius: 50%;
      background: #ffffff;
      cursor: pointer;
      -webkit-appearance: none;
      margin-top: -8px;
    }

    input[type='range']:focus::-webkit-slider-runnable-track {
      background: $grey;
    }

    input[type='range']::-moz-range-track {
      width: 100%;
      height: 2px;
      cursor: pointer;
      background: $grey;
    }

    input[type='range']::-moz-range-thumb {
      height: 15px;
      width: 15px;
      border-radius: 50%;
      background: #ffffff;
      cursor: pointer;
    }

    input[type='range']::-ms-track {
      width: 100%;
      height: 2px;
      cursor: pointer;
      background: transparent;
      border-color: transparent;
      color: transparent;
    }

    input[type='range']::-ms-fill-lower {
      background: #fff;

      border-radius: 2.6px;
    }

    input[type='range']::-ms-fill-upper {
      background: $grey;

      border-radius: 2.6px;
    }

    input[type='range']::-ms-thumb {
      height: 15px;
      width: 15px;
      border-radius: 50%;
      background: #ffffff;
      cursor: pointer;
    }

    input[type='range']:focus::-ms-fill-lower {
      background: #fff;
    }

    input[type='range']:focus::-ms-fill-upper {
      background: #fff;
    }

    button {
      background: transparent;
      border: none;
      outline: none;
      cursor: pointer;

      svg {
        font-size: 30px;
      }
    }
  }

  :not(:root):fullscreen {
    object-fit: contain !important;
    user-select: text;
    position: fixed !important;
    box-sizing: border-box !important;
    min-width: 0px !important;
    max-width: none !important;
    min-height: 0px !important;
    max-height: none !important;
    width: 100% !important;
    height: 100% !important;
    transform: none !important;
    inset: 0px !important;
    margin: 0px !important;
    cursor: default !important;
  }
}
</style>
