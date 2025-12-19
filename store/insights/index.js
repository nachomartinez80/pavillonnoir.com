export const state = () => ({
  insights: [],
  categories: [],
  error: null,
  loading: false,
  insightsId: [],
  // numberImagesSlideToDisplay:2,
  // numberVideosSlideToDisplay:3
})

export const mutations = {
  SET_INSIGHTS(state, insights) {
    state.insights = insights
  },
  SET_LOADING(state, loading) {
    state.loading = loading
  },
  SET_ERROR(state, error) {
    state.error = error
  },
  SET_CATEGORIES(state, categories) {
    state.categories = categories
  },
  SET_INSIGHTS_ID(state, insightsId) {
    state.insightsId = insightsId
  },
  // SET_NUMBER_VIDEOS_SLIDE_TO_DISPLAY(state, count){
  //   state.numberVideosSlideToDisplay = count;
  // },
  // SET_NUMBER_IMAGES_SLIDE_TO_DISPLAY(state, count){
  //   state.numberImagesSlideToDisplay = count;
  // },
}

export const actions = {
  async fetchInsights({ commit }) {
    try {
      commit('SET_LOADING', true)
      const insights = await this.$wp.cpt('insight').perPage(99).embed()

      // const display = await this.$wp.pages().slug('projects-gallery')
      // const insightsId = [];
      // display[0].acf.insights.forEach(p => {
      //     insightsId.push(p.insight.ID);
      // });

      // const filteredProjects = [];

      // insights.forEach(p => {
      //   if (insightsId.includes(p.id)) filteredProjects.push(p);
      // })

      // insights = filteredProjects;

      commit('SET_INSIGHTS', insights)
      commit('SET_LOADING', false)
    } catch (error) {
      commit('SET_LOADING', false)
      commit('SET_ERROR', error.message)
    }
  },

  // async fetchNumberSlideToDisplay({commit}){
  //   try{
  //     const number = await this.$wp.pages().slug('projects-gallery')

  //     const imagesDisplay = await parseInt(number[0].acf.number_of_images_slide_to_display);
  //     const videosDisplay = await parseInt(number[0].acf.number_of_videos_slide_to_display);

  //     commit('SET_NUMBER_VIDEOS_SLIDE_TO_DISPLAY', videosDisplay);
  //     commit('SET_NUMBER_IMAGES_SLIDE_TO_DISPLAY', imagesDisplay);

  //   }catch(error){
  //     console.log(error);

  //   }
  // },

  async fetchInsightsId({ commit }) {
    try {
      const data = await this.$wp.pages().slug('projects-gallery')
      if (data && data[0]) {
        const { acf } = await data[0]
        const projectsId = await acf.projects.map(
          (item) => item.project && item.project.ID
        )
        commit('SET_PROJECTS_ID', projectsId)
      }
      commit('SET_LOADING', false)
    } catch (error) {
      commit('SET_ERROR', error.message)
    }
  },

  async fetchCategories({ commit }) {
    commit('SET_LOADING', true)
    const categories = await this.$wp.cpt('categories').perPage(99).embed()
    commit('SET_CATEGORIES', categories)
    commit('SET_LOADING', false)
  },
}

export const getters = {
  insights: (state) => state.insights,
  categories: (state) => state.categories,

  getMyInsights: (state) => (insights) => {
    const data = []
    const tabs =
      state.insights &&
      state.insights.filter((insight) => insights.includes(insight.id))
    insights.forEach((item) => {
      const result = tabs.find((id) => id.id === item)
      data.push(result)
    })

    return data
  },

  filterInsightsByIds: (state) => (ids) => {
    const data = []
    const tabs =
      state.insights &&
      state.insights.filter((insight) => ids.includes(insight.id))
    ids.forEach((item) => {
      const result = tabs.find((id) => id.id === item)
      data.push(result)
    })

    return data
  },
  // projectBySlug: (state) => (slug) => {
  //   return (
  //     state.projects && state.projects.find((project) => project.slug === slug)
  //   )
  // },
  loading: (state) => state.loading,
  insightsId: (state) => state.insightsId,
  // numberImagesSlideToDisplay: (state) => state.numberImagesSlideToDisplay,
  // numberVideosSlideToDisplay: (state) => state.numberVideosSlideToDisplay
}
