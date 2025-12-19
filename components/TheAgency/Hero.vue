<template>
  <section class="catchphrase">
    <!-- eslint-disable-next-line vue/no-v-html -->
    <div class="catchphrase-title" v-html="catchphrase.paysage"></div>
    <!-- eslint-disable-next-line vue/no-v-html -->
    <div
      class="catchphrase-title mobile"
      v-html="catchphrase.portrait ? catchphrase.portrait : catchphrase.paysage"
    ></div>
    <div class="catchphrase-connect">
      <p class="catchphrase-connect__title">Connect</p>
      <div class="catchphrase-connect__link">
        <table>
          <tr>
            <td v-for="(connectLink, index) in connectLinks" :key="index">
              <a :href="`mailto:${connectLink.connect_link}`">{{
                connectLink.connect_label
              }}</a>
            </td>
          </tr>
        </table>
      </div>
    </div>
  </section>
</template>
<script>
export default {
  name: 'TheAgencyHero',
  props: {
    catchphrase: {
      type: Object,
      default: null,
    },
  },
  data() {
    return {
      connectLinks: [],
    }
  },
  async fetch() {
    const data = this.$store.state.footer
    this.connectLinks = await data[0].acf.connect
  },
  mounted() {
    this.$fetch()
  },
}
</script>

<style lang="scss">
.catchphrase {
  padding: 20.625rem 5.625rem 25.625rem;

  &-title > h2 {
    @include h1;
    opacity: 1;
    font-weight: normal;

    @include responsive('phone') {
      display: none;
    }
  }

  .mobile {
    @media (min-width: 770px) {
      h2 {
        display: none;
      }
    }

    @include responsive('phone') {
      h2 {
        @include h1;
        display: block;
      }
    }
  }

  &-connect {
    &__title {
      @include caption;
      margin-top: 1.3rem;
      margin-bottom: 0.4375rem;
      color: $tertiary;
      opacity: 1;
      text-transform: uppercase;
    }

    &__link {
      display: flex;
      justify-content: flex-start;
      align-items: center;

      a:nth-child(1) {
        margin-right: 1.3rem !important;
      }

      a:nth-child(2) {
        margin-right: -1.3rem !important;
      }

      a {
        @include link;
        color: $primary;
        /* margin-right: 1.25rem; */
        // margin: auto;
        margin-top: 0.625rem;
        // margin-left: 70px;
        // margin-right: 70px;
        text-decoration: underline;
        // display: block;
        width: 70px;

        &:hover {
          /* font-family: $IBMPlexMonoSemiBold; */
          font-weight: 800;
        }
      }
    }
  }

  @include responsive('widescreen') {
    padding: calc(20.625rem * 0.75) calc(5.625rem * 0.75) calc(25.625rem * 0.75);
  }

  @include responsive('desktop') {
    padding: calc(20.625rem * 0.64) calc(5.625rem * 0.64) calc(25.625rem * 0.64);
  }

  @include responsive('tablet') {
    padding: calc(20.625rem * 0.51) calc(5.625rem * 0.51) calc(25.625rem * 0.51);
  }

  @include responsive('phone') {
    padding: 9.8125rem 2rem 14.4375rem 2rem;
  }
}
</style>
