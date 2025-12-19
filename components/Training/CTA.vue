<template>
  <section class="cta">
    <h2>{{ acf.cta_text }}</h2>
    <a href="mailto:ai-training@pavillonnoir.com">{{ acf.cta_button }}</a>
  </section>
</template>

<script>
import { mapGetters } from 'vuex'
export default {
  computed: {
    ...mapGetters('training', ['acf']),
  },
}
</script>

<style scoped lang="scss">
.cta {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  color: #000;
  text-align: center;
  margin-bottom: clamp(100px, 120px, 150px);

  h2 {
    font-family: $NoeRegular;
    font-size: 50px;
    line-height: 50px;
  }
}

a {
  font-size: 28px;
  line-height: 30px;
  font-family: $HelveticaRegular;
  font-weight: 400;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  margin-top: 2rem;
  padding: 40px 37px;
  background-color: #000;
  color: #fff;
  border: 1px solid white;
  text-decoration: none;
  border-radius: 9999px;
  height: clamp(40px, 3.54vw, 68px);
  transition: background-color 0.3s ease-in-out, color 0.3s ease-in-out;
  text-transform: uppercase;

  &:hover {
    background-color: rgba(0, 0, 0, 0.8);
  }
}
</style>
