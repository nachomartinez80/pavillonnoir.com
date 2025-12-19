<template>
  <div>
    <div class="project-container">
      <div class="project-list">
        <CardsLatestProjectList
          :projects="projects"
          title="Latest News"
          :fromhome="true"
        />
      </div>
    </div>

    <FooterBlockCta title="See More Projects" link="/projects"></FooterBlockCta>
  </div>
</template>
<script>
export default {
  name: 'HomeLatestNews',
  props: {
    projects: {
      type: Array,
      required: true,
    },
  },
}
</script>
<style lang="scss" scoped>
.project-container {
  margin-top: 253px;
  // margin-bottom: 50px;

  @include responsive('widescreen') {
    /* padding: calc(15rem * 0.75) 0; */
  }

  @include responsive('desktop') {
    /* padding: calc(15rem * 0.64) 0; */
  }

  @include responsive('tablet') {
    /* padding: calc(15rem * 0.51) 0; */
  }

  @include responsive('phone') {
    /* padding: calc(15rem * 0.35) 0; */
    /* padding-bottom: 5rem;
    padding-top: 0; */
    padding: 0 !important;
    margin-top: 0px;
    margin-bottom: 80px;
  }
}
</style>
