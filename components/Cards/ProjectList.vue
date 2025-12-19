<!-- eslint-disable vue/no-v-html -->
<template>
  <div>
    <div class="cardlist paysage-paysage">
      <div class="left-side">
        <div ref="title" class="project-title">
          <div class="project-title__container">
            <h2 class="title desktop title-big">Featured Projects</h2>
            <h2 class="title mobile title-little">Featured <br />Projects</h2>
            <div class="filter-block" @mouseleave="hideFilter">
              <div v-b-hover="showFilter" class="link cursor">
                {{ `Filter - ${categoryFilteredDisplay}` }}
              </div>
              <div v-if="showfilter" class="cat">
                <p
                  v-if="categoryFiltered !== 'All projects'"
                  @click="onFilter('All projects')"
                >
                  All projects
                </p>
                <p
                  v-for="cat in categories"
                  :key="cat.slug"
                  class=""
                  @click="onFilter(cat.slug)"
                  v-html="
                    cat.name !== 'Uncategorized' &&
                    categoryFiltered !== cat.slug
                      ? cat.name
                      : ''
                  "
                ></p>
              </div>
            </div>
          </div>
        </div>
        <div class="project-list-left">
          <CardsProject
            v-for="(project, index) in projectsGroups.projectLeftSide"
            :key="index"
            :project="project"
            :class="`card-item card-item-${project.id}`"
            :page-project="true"
            direction="right"
          />
        </div>
      </div>
      <div class="right-side">
        <div class="project-list-right">
          <CardsProject
            v-for="(project, index) in projectsGroups.projectRightSide"
            :key="index"
            :project="project"
            :class="`card-item card-item-${project.id}`"
            :page-project="true"
          />
        </div>
      </div>
    </div>

    <div class="cardlist d-sm-block d-md-none d-lg-none">
      <div class="left-side">
        <div ref="title" class="project-title">
          <div class="project-title__container">
            <h1 class="title desktop title-big">Featured Projects</h1>
            <h1 class="title mobile title-little">Featured <br />Projects</h1>
            <!-- <div @mouseleave="hideFilter"> -->
            <div class="filter-block">
              <!-- <div v-b-hover="showFilter" class="link cursor"> -->
              <div
                class="link cursor"
                @click="showfilter ? hideFilter() : showFilter()"
              >
                {{ `Filter - ${categoryFilteredDisplay}` }}
              </div>
              <div v-if="showfilter" class="cat">
                <p
                  v-if="categoryFiltered !== 'All projects'"
                  @click="onFilter('All projects')"
                >
                  All projects
                </p>
                <p
                  v-for="cat in categories"
                  :key="cat.slug"
                  class=""
                  @click="onFilter(cat.slug)"
                  v-html="
                    cat.name !== 'Uncategorized' &&
                    categoryFiltered !== cat.slug
                      ? cat.name
                      : ''
                  "
                ></p>
              </div>
            </div>
          </div>
        </div>
        <div class="project-list-left">
          <CardsProject
            v-for="(project, index) in filteredProjects"
            :key="index"
            :project="project"
            :class="`card-item card-item-${project.id}`"
            :page-project="true"
            direction="right"
          />
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import { mapState } from 'vuex'
import CardsProject from './Project.vue'
export default {
  name: 'CardsProjectList',
  components: {
    CardsProject,
  },

  props: {
    projects: {
      type: Array,
      required: true,
    },

    bestProjects: {
      type: Array,
      required: true,
    },

    description: {
      type: Object,
      default() {
        return {}
      },
    },
    categories: {
      type: Array,
      required: true,
    },
  },
  data() {
    return {
      filteredProjects: [],
      showfilter: false,
      categoryFiltered: 'All projects',
    }
  },
  computed: {
    ...mapState({
      allProjects: (state) => state.projects.projects,
    }),
    categoryFilteredDisplay() {
      return this.categoryFiltered.replace(/-/i, ' & ')
    },
    projectsGroups() {
      const projectLeftSide = []

      for (let i = 0; i < this.filteredProjects.length; i++) {
        if (i % 2 !== 0) {
          projectLeftSide.push(this.filteredProjects[i])
        }
      }
      const projectRightSide = []

      for (let i = 0; i < this.filteredProjects.length; i++) {
        if (i % 2 === 0) {
          projectRightSide.push(this.filteredProjects[i])
        }
      }
      return {
        projectLeftSide,
        projectRightSide,
      }
    },
  },
  watch: {
    projects() {
      this.filteredProjects = this.projects
    },
  },
  created() {
    this.filteredProjects = this.projects
  },

  methods: {
    showFilter() {
      this.showfilter = true
    },
    hideFilter() {
      this.showfilter = false
    },
    onFilter(slug) {
      this.categoryFiltered = slug
      this.filteredProjects = []
      this.bestProjects.forEach((element) => {
        if (element.pure_taxonomies.categories !== undefined) {
          element.pure_taxonomies.categories.forEach((e) => {
            if (slug === e.slug) {
              this.filteredProjects.push(element)
            }
          })
        }
      })
      this.emitData()
      this.hideFilter()
    },

    emitData() {
      this.$emit('magique', {
        filter: this.categoryFiltered,
        data: this.filteredProjects,
      })
    },
  },
}
</script>
<style lang="scss" scoped>
@import '~/assets/scss/mixins/_projects';

.cat {
  position: absolute;
  z-index: 88 !important;

  @include responsive('phone') {
    position: relative;
  }

  p {
    @include link;
    cursor: pointer;
    text-decoration: none;
    position: relative;
    z-index: 88 !important;

    &:hover {
      text-decoration: underline !important;
    }
  }
}

.filter-block {
  width: fit-content;
}

@include projects;
</style>
