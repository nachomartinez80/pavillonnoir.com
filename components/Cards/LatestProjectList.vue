<template>
  <div>
    <div class="cardlist paysage-paysage">
      <div class="left-side">
        <div ref="title" class="project-title">
          <h2 class="title">{{ title }}</h2>
          <div>
            <nuxtLink to="/projects" class="link">Featured projects</nuxtLink>
          </div>
        </div>

        <div class="project-list-left">
          <CardsProject
            v-for="(project, index) in leftProjects"
            :key="index"
            :project="project"
            :class="`card-item card-item-${project.id}`"
            :fromhome="fromhome"
            direction="right"
          />
        </div>
      </div>
      <div class="right-side">
        <div class="project-list-right">
          <CardsProject
            v-for="(project, index) in rightProjects"
            :key="index"
            :project="project"
            :class="`card-item card-item-${project.id}`"
            :fromhome="fromhome"
          />
        </div>
      </div>
    </div>

    <div class="cardlist portrait-portrait d-sm-block d-md-none d-lg-none">
      <div class="left-side">
        <div ref="title" class="project-title">
          <h2 class="title">{{ title }}</h2>
          <div>
            <nuxtLink to="/projects" class="link">Featured projects</nuxtLink>
          </div>
        </div>

        <div class="project-list-left">
          <CardsProject
            v-for="(project, index) in projects"
            :key="index"
            :project="project"
            :class="`card-item card-item-${project.id}`"
            :fromhome="fromhome"
            direction="right"
          />
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import CardsProject from './Project.vue'
export default {
  name: 'CardsLatestProjectList',
  components: {
    CardsProject,
  },
  props: {
    projects: {
      type: Array,
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    fromhome: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      projectLeftSide: [],
      projectRightSide: [],
      isPortraitMode: false,
    }
  },
  computed: {
    sizeofArray() {
      return this.projects.length
    },

    leftProjects() {
      const tab = []
      for (let i = 0; i < this.projects.length; i++) {
        if (i % 2 !== 0) {
          tab.push(this.projects[i])
        }
      }
      return tab
    },
    rightProjects() {
      const tab2 = []
      for (let i = 0; i < this.projects.length; i++) {
        if (i % 2 === 0) {
          tab2.push(this.projects[i])
        }
      }
      return tab2
    },
  },

  beforeMount() {
    if (typeof window !== 'undefined') {
      window.addEventListener('scroll', this.handleScroll)
    }
  },
  beforeDestroy() {
    if (typeof window !== 'undefined') {
      window.removeEventListener('scroll', this.handleScroll)
    }
  },

  methods: {
    showFilter() {
      this.showfilter = true
    },
    hideFilter() {
      this.showfilter = false
    },
    handleClick(event) {
      this.showfilter = false
      this.categoryFiltered = event.target.innerText
      if (event.target.innerText === 'All projects') return this.projects
      this.projectLeftSide = this.projectLeftSide.filter(
        (item) => item.category === event.target.innerText
      )
      this.projectRightSide = this.projectRightSide.filter(
        (item) => item.category === event.target.innerText
      )
    },
    // handleScroll() {
    //   if (typeof window !== "undefined") {
    //     if (window.scrollY > 2880) {
    //       this.$refs.title.classList.add('project-title-fixed')
    //     } else {
    //       this.$refs.title.classList.remove('project-title-fixed')
    //     }
    //   }
    // },
  },
}
</script>
<style lang="scss" scoped>
@import '~/assets/scss/mixins/_projects';

@include projects;

.link {
  &:hover {
    /* font-family: $IBMPlexMonoBold; */
    font-weight: 800;
    // text-shadow: 2px 2px 5px black;
  }
}
</style>
