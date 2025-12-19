<template>
  <section class="members">
    <h2 class="members-title">{{ title }}</h2>
    <div class="members-content">
      <div
        v-for="(member, index) in teams"
        :key="index"
        class="members-content__item col-md-12 col-lg-3"
      >
        <h3 class="names">
          {{ member.acf.firstname }} <br />{{ member.acf.lastname }}
        </h3>
        <!-- eslint-disable vue/no-v-html -->
        <div class="position" v-html="member.acf.position"></div>
        <!-- <a class="link" :href="`mailto:${member.acf.email}`">Contacter</a> -->
        <!--<a class="link" :href="`${member.acf.email}`" target="_blank">Contacter</a>-->
      </div>
    </div>
  </section>
</template>
<script>
export default {
  name: 'TheAgencyMembers',
  props: {
    teams: {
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
.members {
  padding: 9.375rem 5.625rem;
  &-title {
    @include body;
    font-weight: normal;
    text-align: center;
    margin-bottom: 7.5rem;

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
      margin-bottom: 2.5rem;
      .names {
        @include h3;
        font-weight: normal;
        text-align: center;
        margin-bottom: 0.625rem;
      }
      .position {
        @include link;
        text-align: center;
        text-decoration: none;
        font-weight: normal;
        margin-bottom: 0.625rem;

        &:hover {
          text-decoration: none;
        }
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
    padding: calc(9.375rem * 0.75) calc(5.625rem * 0.75);
  }
  @include responsive('desktop') {
    padding: calc(9.375rem * 0.64) calc(5.625rem * 0.64);
  }
  @include responsive('tablet') {
    padding: calc(9.375rem * 0.51) calc(5.625rem * 0.51);
  }
}
</style>
