<template>
  <section class="testimonials-experts">
    <div class="quotes">
      <blockquote v-for="(item, i) in acf.testimonial_cards" :key="i">
        <q>{{ item.quote }}</q>
        <footer>
          <span>{{ item.author }}</span> - {{ item.author_position }}
        </footer>
      </blockquote>
    </div>
    <h2 class="experts-title">{{ acf.experts_title }}</h2>
    <div class="experts">
      <div v-for="(img, i) in acf.experts_photos" :key="i" class="expert">
        <img :src="img.photo.url" alt="Expert photo" />
        <span class="expert-name">{{ img.name }}</span>
      </div>
    </div>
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

<style lang="scss" scoped>
.testimonials-experts {
  padding: 0 clamp(30px, 8.125vw, 156px);
  margin-bottom: clamp(150px, 200px, 250px);

  @include responsive('tablet') {
    padding: $p-tablet;
  }

  @include responsive('phone') {
    padding: $p-mobile;
    margin-bottom: $m-large-mobile;
  }
}

.quotes {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: clamp(30px, 50px, 60px);
  margin-bottom: clamp(100px, 150px, 200px);

  @include responsive('widescreen') {
    gap: 10px;
  }

  @include responsive('tablet') {
    grid-template-columns: repeat(1, 1fr);
    gap: 20px;
    margin-bottom: $m-large-mobile;
  }

  blockquote {
    position: relative;
    padding: 2rem;
    margin: 0;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    background: linear-gradient(to right, #707070 1px, transparent 1px) 0 0,
      linear-gradient(to right, #707070 1px, transparent 1px) 0 100%,
      linear-gradient(to left, #707070 1px, transparent 1px) 100% 0,
      linear-gradient(to left, #707070 1px, transparent 1px) 100% 100%,
      linear-gradient(to bottom, #707070 1px, transparent 1px) 0 0,
      linear-gradient(to bottom, #707070 1px, transparent 1px) 100% 0,
      linear-gradient(to top, #707070 1px, transparent 1px) 0 100%,
      linear-gradient(to top, #707070 1px, transparent 1px) 100% 100%;
    background-repeat: no-repeat;
    background-size: 20px 20px;
    min-height: 190px;
    align-items: stretch;
    font-family: $HelveticaRegular;
    font-size: clamp(20px, 2vw, 25px);
    line-height: clamp(28px, 2.5vw, 34px);
    color: #000;

    @include responsive('widescreen') {
      padding: 1.5rem;
      font-size: clamp(20px, 2vw, 20px);
      line-height: clamp(28px, 2.5vw, 25px);
    }

    footer {
      span {
        font-family: $HelveticaBold;
      }
    }

    q {
      quotes: '«' '»' '‹' '›';
    }

    footer {
      margin-top: $m-small;

      @include responsive('phone') {
        margin-top: $m-small-mobile;
      }
    }
  }
}

.experts-title {
  font-family: $NoeRegular;
  font-size: clamp(60px, 5vw, 100px);
  line-height: clamp(66px, 6vw, 110px);
  color: #000;
  text-align: center;
  margin-bottom: 40px;
}

.experts {
  margin-top: 2rem;
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  width: 100%;
  gap: 26px;

  @include responsive('phone') {
    gap: 10px;
  }
}

.expert {
  flex: 1 1 calc(20% - 26px);
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 0;

  @include responsive('phone') {
    flex: 1 1 100%;
  }
}

.experts img {
  width: 100%;
  height: auto;
  border-radius: 0;
  margin-bottom: clamp(20px, 28px, 36px);
  object-fit: contain;

  @include responsive('phone') {
    height: 400px;
    margin-bottom: 20px;
  }
}

.expert-name {
  font-family: $HelveticaRegular;
  font-size: clamp(20px, 2vw, 25px);
  line-height: clamp(28px, 2.5vw, 34px);
  color: #000;

  @include responsive('phone') {
    margin-bottom: 20px;
  }
}
</style>
