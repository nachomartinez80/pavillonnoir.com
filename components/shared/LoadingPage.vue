<template>
  <div class="loading">
    <div class="loader">
      <b-img-lazy
        src="/loading/fillCross-white.png"
        fluid
        class="fillCross"
        alt="Loading"
        width="150"
      ></b-img-lazy>
      <b-img-lazy
        src="/loading/noir.png"
        fluid
        width="150"
        class="fillCircle"
        alt="Loading"
      ></b-img-lazy>
    </div>
  </div>
</template>

<script>
export default {
  name: 'SharedLoadingPage',
}
</script>
<style lang="scss" scoped>
.loading {
  position: fixed;
  width: 100vw;
  height: 100vh;
  margin: 0;
  z-index: 99999999999999999999;
  background: white;
  filter: alpha(opacity=100);
  opacity: 1;
  /* transition: opacity 0.5s ease-out; */
  .loader {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100vh;
    position: relative;

    .fillCircle {
      animation: fillCircle 3s infinite;
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
    }
    .fillCross {
      animation: fillCross 1s infinite;
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
    }
  }

  @keyframes fillCircle {
    0% {
      transform: translate(-50%, -50%) rotate(0deg);
    }
    100% {
      transform: translate(-50%, -50%) rotate(360deg);
    }
  }
}
</style>
