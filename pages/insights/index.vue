<template>
  <div v-if="loading">
    <SharedLoadingPage />
  </div>
  <div v-else>
    <div class="insight-container">
      <h2 classs="insight-container-title title desktop title-big">
        NewsRoom Week {{ insights.data.paging.currentWeek }},
        {{ insights.data.paging.currentYear }}
      </h2>
      <div
        v-for="(card, i) in insights.data.posts"
        :key="i"
        class="insight-line"
      >
        <div class="insight-card-image">
          <img :src="card.acf.thumbnail" />
        </div>

        <div class="insight-card-text">
          <h3 class="insight-card-text__title">{{ card.post_title }}</h3>
          <div class="insight-card-text__summary">{{ card.acf.summary }}</div>
          <div class="insight-card-text__tagslist">
            <span
              v-for="tag in card.tags"
              :key="tag.id"
              class="insight-card-text__tag"
              >#{{ tag.name }}</span
            >
          </div>
        </div>
      </div>
      <div class="insight-paginator">
        <span class="insight-prev"
          ><a href="#" @click="goToWeek(insights.data.paging.prevParams)"
            >&lt;&lt; Previous Week</a
          ></span
        >
        <span v-if="insights.data.paging.nextParams" class="insight-next"
          ><a href="#" @click="goToWeek(insights.data.paging.nextParams)"
            >Next Week &gt;&gt;</a
          ></span
        >
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'
import axios from 'axios'
export default {
  name: 'InsightsPage',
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
      insights: [],
      numberProjectToDisplay: 2,
      page: 1,
      displayButtonReadMore: true,
      loading: true,
      fromPag: false,
      paginateDataFilter: [],
      data: [],
      initialNumberToDisplay: 2,
      currentFilter: null,
      currentIndex: 0,
      currentInsight: {},
    }
  },
  computed: {
    ...mapGetters({
      // insights: 'insights/insights',
      skills: 'insightsjects/categories',
      projectsId: 'insights/insightsId',
      getMyProjects: 'insights/getMyInsights',
    }),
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
      // await this.$store.dispatch('projects/fetchCategories')
      // await this.$store.dispatch('projects/fetchInsights')
      // await this.$store.dispatch('projects/fetchInsightsId')

      const number = await this.$wp.pages().slug('projects-gallery')

      this.insights = await axios.get(
        process.env.BACKEND_BASE_URL + '/wp-json/wp/v2/insights-by-date-desc'
      )

      console.log(this.insights)

      // this.currentInsight = this.insights[this.currentIndex];

      this.numberProjectToDisplay = await parseInt(
        number[0].acf.number_of_projects_to_display
      )
      this.initialNumberToDisplay = await parseInt(
        number[0].acf.number_of_projects_to_display
      )

      // this.paginate(
      //   this.getProjectsByMyId,
      //   this.numberProjectToDisplay * this.page
      // )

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
    async goToWeek(params) {
      this.loading = true
      this.insights = await axios.get(
        process.env.BACKEND_BASE_URL +
          '/wp-json/wp/v2/insights-by-date-desc' +
          params
      )
      this.loading = false
    },

    backToTop() {
      if (typeof window !== 'undefined') {
        window.scrollTo({
          top: 0,
          behavior: 'smooth',
        })
      }
    },

    loadMore() {
      // if (!this.fromPag) {
      //   this.page++
      //   this.paginate(
      //     this.getProjectsByMyId,
      //     this.numberProjectToDisplay * this.page
      //   )
      //   if (this.displayProject.length === this.getProjectsByMyId.length) {
      //     this.displayButtonReadMore = false
      //   }
      // } else {
      //   this.page++
      //   this.paginateFrom(
      //     this.data,
      //     this.numberProjectToDisplay * this.page
      //   )
      //   if (this.data.length === this.paginateDataFilter.length) {
      //     this.displayButtonReadMore = false
      //   } else {
      //     this.displayButtonReadMore = true
      //   }
      // }
    },
  },
}
</script>
<style lang="scss" scoped>
body {
  min-height: 100vh !important;
}
.insight-container {
  padding: 300px 0 0;
  position: relative;
  width: 100%;

  &-title,
  h2 {
    text-align: center;
    font-family: $NoeDisplayMedium;
  }

  @media (max-width: 767px) {
    padding: 68px 0 68px 0;
  }
}

@media (max-width: 770px) {
  .insight-container {
    padding: 50px 0 0;
  }
}

.insight-line {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  grid-column-gap: calc(100vw * 0.1256);
  padding: 50px;
  height: 450px;
  &:not(:last-child) {
    margin-bottom: 30px;
  }
  &:last-child {
    margin-bottom: 60px;
  }
  @media (max-width: 1200px) {
    grid-template-columns: repeat(2, 1fr);
  }
  @media (max-width: 770px) {
    grid-template-columns: repeat(1, 1fr);
    grid-column-gap: 0;
    row-gap: calc(100vw * 0.03);
  }
}

.inside-card-image {
  height: 450px;
  padding: 30px 50px 10px;
  position: relative;
  width: 100%;
}

.insight-card-text {
  border-radius: 5px;
  padding: 30px 50px 10px;
  position: relative;
  width: 100%;
  background: none;
  transition: background-color 0.2s ease-out;

  &__title,
  h3 {
    text-align: center;
    color: #000000;
    font-family: $NoeDisplayMedium;
    margin-bottom: 20px;
  }
  &__summary {
    text-align: center;
    color: #000000;
    font-family: $IBMPlexMono;
  }
  &__tagslist {
    position: absolute;
    bottom: 10px;
    left: 10px;
  }
  &__tag {
    padding-right: 5px;
    color: #000000;
    font-family: $IBMPlexMono;
    font-size: 11pt;
  }
  &-wrapper {
    height: 450px;
    width: 100%;
    border-radius: 5px;
    &:hover .insight-card {
      transition: all 0.2s ease-out;
      background-color: rgba(255, 255, 255, 0.1);
      box-shadow: 5px 5px 5px black;
    }
  }
}

.insight-paginator {
  padding: 20px 50px;
  width: 100%;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  grid-column-gap: calc(100vw * 0.1256);
}

.insight-prev {
  text-align: left;
  width: 100%;
  font-family: $IBMPlexMono;
}
.insight-next {
  text-align: right;
  width: 100%;
  font-family: $IBMPlexMono;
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
