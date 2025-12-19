<template>
  <div>
    <div v-if="loading">
      <SharedLoadingPage />
    </div>
    <div v-else>
      <div class="project-container">
        <div class="project-list">
          <CardsProjectList
            :projects="fromPag ? paginateDataFilter : displayProject"
            :categories="getCategories"
            :best-projects="getProjectsByMyId"
            @magique="getDataFrontChild"
          />
        </div>
      </div>
      <div class="block-cta">
        <div class="block-cta-items">
          <button
            v-if="displayButtonReadMore"
            class="block-cta-items__link"
            @click.prevent="loadMore"
          >
            Load More
          </button>
          <button
            v-else
            class="block-cta-items__link"
            @click.prevent="backToTop"
          >
            Back to top
          </button>
        </div>
        <div class="line"></div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'
export default {
  name: 'ProjectGalleryPage',
  beforeRouteLeave(to, from, next) {
    const nav = document.querySelector('.displayOrNotMenu')
    nav.classList.add('removeNotMenu')
    const footer = document.querySelector('.displayFooter')
    footer.classList.add('removeFooter')
    next()
  },
  data() {
    return {
      categories: ['All projects'],
      displayProject: [],
      allProjects: [],
      numberProjectToDisplay: 2,
      page: 1,
      displayButtonReadMore: true,
      loading: true,
      fromPag: false,
      paginateDataFilter: [],
      data: [],
      initialNumberToDisplay: 2,
      currentFilter: null,
    }
  },
  computed: {
    ...mapGetters({
      projects: 'projects/projects',
      skills: 'projects/categories',
      projectsId: 'projects/projectsId',
      getMyProjects: 'projects/getMyProjects',
    }),
    getProjectsByMyId() {
      return this.getMyProjects(this.projectsId)
    },
    getCategories() {
      return [...this.categories, ...this.skills]
    },
  },
  mounted() {
    this.executeData()
    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0)
    }
    if (typeof window !== 'undefined') {
      window.onhashchange = function () {
        window.scrollTo(0, 0)
      }
      window.onbeforeunload = function () {
        window.scrollTo(0, 0)
      }
    }
  },

  methods: {
    async executeData() {
      await this.$store.dispatch('projects/fetchCategories')
      await this.$store.dispatch('projects/fetchProjects')
      await this.$store.dispatch('projects/fetchProjectsId')
      const number = await this.$wp.pages().slug('projects-gallery')

      this.numberProjectToDisplay = await parseInt(
        number[0].acf.number_of_projects_to_display
      )
      this.initialNumberToDisplay = await parseInt(
        number[0].acf.number_of_projects_to_display
      )

      this.paginate(
        this.getProjectsByMyId,
        this.numberProjectToDisplay * this.page
      )

      if (typeof window !== 'undefined') {
        window.scrollTo(0, 0)
      }
      this.loading = false

      const nav = document.querySelector('.displayOrNotMenu')
      nav.classList.remove('removeNotMenu')

      const footer = document.querySelector('.displayFooter')
      footer.classList.remove('removeFooter')
      // await this.getProjectsByMyId()
    },
    paginate(list, numberProjectToDisplay) {
      this.displayProject = list.slice(0, numberProjectToDisplay)
    },

    paginateFrom(list, numberProjectToDisplay) {
      this.paginateDataFilter = list.slice(0, numberProjectToDisplay)
    },

    backToTop() {
      if (typeof window !== 'undefined') {
        window.scrollTo({
          top: 0,
          behavior: 'smooth',
        })
      }
    },

    getInit(value) {},

    getDataFrontChild(value) {
      if (this.currentFilter === null) {
        this.currentFilter = value.filter
        this.paginateDataFilter = []
        if (!this.fromPag) {
          this.page = 1
        }
        this.data = value.data
        this.fromPag = true
        this.paginateFrom(value.data, this.numberProjectToDisplay * this.page)
        if (this.data.length === this.paginateDataFilter.length) {
          this.displayButtonReadMore = false
        } else {
          this.displayButtonReadMore = true
        }
      }
      if (value.filter === 'All projects' && value.filter !== null) {
        this.data = []
        this.paginateDataFilter = []
        this.fromPag = false
        this.page = 1
        this.numberProjectToDisplay = this.initialNumberToDisplay
        this.currentFilter = null

        this.paginate(
          this.getProjectsByMyId,
          this.numberProjectToDisplay * this.page
        )

        if (this.displayProject.length === this.getProjectsByMyId.length) {
          this.displayButtonReadMore = false
        } else {
          this.displayButtonReadMore = true
        }
      }
      if (this.currentFilter !== null) {
        this.currentFilter = value.filter
        this.paginateDataFilter = []
        this.page = 1
        this.data = value.data
        this.fromPag = true
        this.paginateFrom(value.data, this.numberProjectToDisplay * this.page)
        if (this.data.length === this.paginateDataFilter.length) {
          this.displayButtonReadMore = false
        } else {
          this.displayButtonReadMore = true
        }
      }
    },

    loadMore() {
      if (!this.fromPag) {
        this.page++
        this.paginate(
          this.getProjectsByMyId,
          this.numberProjectToDisplay * this.page
        )
        if (this.displayProject.length === this.getProjectsByMyId.length) {
          this.displayButtonReadMore = false
        }
      } else {
        this.page++
        this.paginateFrom(this.data, this.numberProjectToDisplay * this.page)
        if (this.data.length === this.paginateDataFilter.length) {
          this.displayButtonReadMore = false
        } else {
          this.displayButtonReadMore = true
        }
      }
    },
  },
}
</script>
<style lang="scss" scoped>
.project-container {
  padding: 350px 0 0;
  position: relative;

  @media (max-width: 767px) {
    padding: 68px 0 68px 0;
  }
}

@media (max-width: 770px) {
  .project-container {
    padding: 50px 0 0;
  }
}

.block-cta {
  /* height: 50vh; */
  &-items {
    display: flex;
    justify-content: center;

    @include responsive('phone') {
      margin-top: 5rem;
    }

    &__link {
      @include link;
      text-decoration: underline;
      margin-bottom: 1rem;
    }
  }

  .line {
    height: 7.5rem;
    width: 1px;
    background: $grey;
    display: block;
    margin-left: auto;
    margin-right: auto;

    @include responsive('phone') {
      height: 3.5rem;
    }
  }

  .block-cta-items__link {
    text-transform: none;
    background-color: transparent;
    border: none;

    &:hover {
      /* font-family: $IBMPlexMonoBold; */
      font-weight: 800;
      // text-shadow: 2px 2px 5px black;
    }
  }
}
</style>
