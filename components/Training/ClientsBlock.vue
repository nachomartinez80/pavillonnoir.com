<template>
  <section class="clients-block">
    <div class="text" v-html="acf.clients_text"></div>

    <!-- Added .logos-title -->
    <span class="logos-title">{{ acf.client_logos_title }}</span>

    <div class="logos">
      <img
        v-for="(logo, i) in acf.clients_logos"
        :key="i"
        :src="logo.url"
        alt="Client logo"
      />
    </div>
  </section>
</template>

<script>
import { mapGetters } from 'vuex'

export default {
  name: 'GallerySection', // Changed the name to 'GallerySection'
  computed: {
    ...mapGetters('training', ['acf']),
  },
}
</script>

<style scoped lang="scss">
.clients-block {
  margin-top: clamp(150px, 10vw, 190px); /* Proportional margin-top */
  padding: 0 clamp(200px, 15vw, 288px); /* Proportional padding-left and padding-right */
  text-align: center;
  margin-bottom: clamp(120px, 150px, 180px);
  height: 100vh;
  display: flex;
  justify-content: space-around;
  flex-direction: column;
  @include responsive('tablet') {
    padding: 0 $p-mobile;
    margin-bottom: $m-large-mobile;
    height: auto;
    margin-top: $m-large-mobile;
  }
}

.text {
  font-family: $NoeRegular;
  font-size: clamp(40px, 4vw, 60px); /* Proportional font size */
  line-height: clamp(50px, 5vw, 66px); /* Proportional line height */
  color: #000;
  margin-bottom: clamp(150px, 12vw, 210px); /* Proportional margin-bottom */
  @include responsive('phone') {
    margin-bottom: $m-small-mobile;
    font-size: 30px;
    line-height: 25px;
  }
}

.logos-title {
  display: block;
  font-family: $HelveticaRegular;
  font-size: clamp(16px, 2vw, 25px); /* Proportional font size */
  line-height: clamp(20px, 2.5vw, 28px); /* Proportional line height */
  color: #000;
  margin-top: 0;
  padding-top: 3rem;
  margin-bottom: clamp(20px, 2.5vw, 29px); /* Proportional margin-bottom */
  @include responsive('tablet') {
    margin-bottom: $m-small-mobile;
  }
}

.logos {
  display: grid;
  grid-template-columns: repeat(6, 1fr); /* 6 images per row */
  gap: 9px;
  margin-top: 2rem;
  align-items: center; /* Vertically center the grid items */
  padding: 0 clamp(100px, 10vw, 139px); /* Proportional padding-left and padding-right */

  @include responsive('tablet') {
    padding: 0;
  }
}

.logos img {
  width: clamp(80px, 10vw, 106px); /* Proportional width */
  height: auto;
  display: block; /* Make the images block elements */
  margin: 0 auto; /* Center images both horizontally and vertically */
  @include responsive('tablet') {
  }
}
</style>
