<template>
  <section class="clients">
    <h2 class="clients-title">{{ title }}</h2>
    <div class="clients-content">
      <div v-for="(client, index) in clients" :key="index">
        <!-- <h3 class="names">
            {{ client.name }} <br />{{ client.description }}
          </h3> -->
        <!-- eslint-disable vue/no-v-html -->
        <!-- <div v-if="client.acf && client.acf.logo && client.acf.logo.url" > -->
        <img
          class="clients-content__item col-md-12 col-lg-3"
          :src="client.acf.logo.url"
        />
        <!-- </div> -->
        <!-- <a class="link" :href="`mailto:${client.acf.email}`">Contacter</a> -->
        <!--<a class="link" :href="`${client.acf.email}`" target="_blank">Contacter</a>-->
      </div>
    </div>
  </section>
</template>
<script>
export default {
  name: 'TheAgencyClients',
  props: {
    clients: {
      type: Array,
      default: null,
    },
    title: {
      type: String,
      default: null,
    },
  },
}
</script>
<style lang="scss" scoped>
.clients {
  padding: 9.375rem 0rem 0rem;

  .clients-content__item {
    width: 270px;
    // height: 270px;
    padding: 0;

    @include responsive('phone') {
      width: 157px;
      // height: 157px;
      padding: 0;
    }

    img {
      max-width: 100%;
    }
  }

  &-title {
    @include body;
    font-weight: normal;
    text-align: center;
    // margin-bottom: 7.5rem;
    margin-bottom: 60px;

    @include responsive('phone') {
      margin-bottom: 2.5rem !important;
      margin-top: 1.5rem !important;
    }
  }

  &-content {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;

    &__item {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      // margin-bottom: 2.5rem;
      margin: 12px;

      @include responsive('phone') {
        margin: 6px;
      }

      .link {
        @include footer-caption;
        color: $primary;
        font-weight: normal;
        color: $tertiary;
        text-transform: uppercase;
        text-decoration: none;

        &:hover {
          text-decoration: underline;
        }
      }
    }
  }

  @include responsive('widescreen') {
    padding: calc(9.375rem * 0.75) calc(5.625rem * 0.75) 0rem;
  }

  @include responsive('desktop') {
    padding: calc(9.375rem * 0.64) calc(5.625rem * 0.64) 0rem;
  }

  @include responsive('tablet') {
    padding: calc(9.375rem * 0.51) calc(5.625rem * 0.51) 0rem;
  }

  @include responsive('phone') {
    padding: 9.375rem 0rem 0rem;
  }
}
</style>
