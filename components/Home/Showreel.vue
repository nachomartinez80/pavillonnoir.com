<template>
  <div class="showreel">
    <video
      v-if="
        showreel !== undefined &&
        showreel.video_cover !== undefined &&
        urlVideoToDisplay
      "
      ref="showreelvideo"
      :poster="urlImageToDisplay"
      preload="metadata"
      controlsList="nodownload noplaybackrate"
      disablePictureInPicture
      controls
      :class="
        showControls
          ? 'video-player displayControls'
          : 'video-player hiddenControls'
      "
      @canplay="updatePaused($event)"
      @playing="updatePaused($event)"
      @pause="updatePaused($event)"
      @ended="reload($event)"
    >
      <source :src="urlVideoToDisplay" type="video/mp4" />
      <track kind="captions" label="English" default />
    </video>
    <!-- :class="showIcon ? 'btn-play inactive' : 'btn-play'" -->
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
export default {
  name: 'HomeShowreel',
  props: {
    showreel: {
      type: [Array, Object, String],
      default: null,
    },
  },
  data() {
    return {
      showIcon: false,
      ismuted: true,
      showButtonPause: true,
      showButtonPlay: false,
      showBigButton: true,
      showControls: false,
      urlImageToDisplay: null,
      urlVideoToDisplay: null,
    }
  },

  mounted() {
    const portrait = window.matchMedia('(orientation: portrait)')

    portrait.addEventListener('change', (e) => {
      if (e.matches) {
        this.urlImageToDisplay = this.showreel.video_cover.portrait
          ? this.showreel.video_cover.portrait.sizes.large
          : this.showreel.video_cover.paysage.sizes.large
        this.urlVideoToDisplay = this.showreel.video_url_portrait
          ? this.showreel.video_url_portrait.url
          : this.showreel.video_url.url
      } else {
        this.urlImageToDisplay = this.showreel.video_cover.paysage.sizes.large
        this.urlVideoToDisplay = this.showreel.video_url.url
      }
    })
    this.onLoaded(portrait)
  },
  methods: {
    onLoaded(e) {
      if (e.matches) {
        this.urlImageToDisplay = this.showreel.video_cover.portrait
          ? this.showreel.video_cover.portrait.sizes.large
          : this.showreel.video_cover.paysage.sizes.large
        this.urlVideoToDisplay = this.showreel.video_url_portrait
          ? this.showreel.video_url_portrait.url
          : this.showreel.video_url.url
      } else {
        this.urlImageToDisplay = this.showreel.video_cover.paysage.sizes.large
        this.urlVideoToDisplay = this.showreel.video_url.url
      }
    },
    updatePaused(event) {
      this.showIcon = !this.showIcon
      this.videoElement = event.target

      if (this.showIcon) {
        event.target.controls = true
      } else {
        event.target.controls = 'hidden'
      }
    },
    reload(event) {
      event.target.load()
      this.showBigButton = true
      this.showControls = false
    },
    play() {
      this.videoElement.play()
    },
    pause() {
      this.videoElement.pause()
    },

    playVideo() {
      const player = this.$refs.showreelvideo
      this.showBigButton = false
      this.showControls = true
      if (player.paused || player.ended) {
        player.play()
        this.showIcon = false
      } else {
        player.pause()
        this.showIcon = true
      }
    },

    fullscreen() {
      const player = this.$refs.showreelvideo
      if (player.requestFullscreen) {
        player.requestFullscreen()
      } else if (player.mozRequestFullScreen) {
        player.mozRequestFullScreen()
      } else if (player.webkitRequestFullscreen) {
        player.webkitRequestFullscreen()
      } else if (player.msRequestFullscreen) {
        player.msRequestFullscreen()
      }
    },
    handleRangeChange(e) {},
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
    cursor: pointer;
    &.inactive {
      display: none;
    }
    @include responsive('phone') {
      width: 56px !important;
    }
  }
  .video-player {
    /* width: 100%;
    height: 100%; */
    max-width: 100%;
    object-fit: cover;
    object-position: center;
    &.inactive {
      display: none;
    }
  }

  .video-player {
    @include responsive('k4') {
      /* height: 80rem; */
      max-width: 100%;
    }
    @include responsive('widescreen') {
      max-width: 100%;
      /* height: calc(67.875rem * 0.7); */
    }
    @include responsive('desktop') {
      max-width: 100%;
      /* height: calc(67.875rem * 0.7); */
    }
    @include responsive('tablet') {
      max-width: 100%;
      height: calc(67.875rem * 0.51);
    }
    @include responsive('phone') {
      max-width: 100%;
      height: auto;
    }
  }
  @media screen and (max-width: 2560px) and (min-width: 1856px) {
    .video-player {
      max-width: 100%;
      /* height: calc(100vh - 6vh); */
      /* max-height: 1980px; */
    }
  }
  .controls {
    position: absolute;
    inset: 0;
    background: transparent;
    bottom: 3rem;
    @include responsive('phone') {
      padding: 0 1.5rem;
    }
    @include responsive('k4') {
      visibility: hidden;
    }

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
}
</style>
