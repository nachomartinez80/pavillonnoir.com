export const state = () => ({
  projects: [],
  categories: [],
  error: null,
  loading: false,
  projectsId: [],
  // numberImagesSlideToDisplay:2,
  // numberVideosSlideToDisplay:3
})

export const mutations = {
  SET_PROJECTS(state, projects) {
    state.projects = projects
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
  SET_PROJECTS_ID(state, projectsId) {
    state.projectsId = projectsId
  },
  // SET_NUMBER_VIDEOS_SLIDE_TO_DISPLAY(state, count){
  //   state.numberVideosSlideToDisplay = count;
  // },
  // SET_NUMBER_IMAGES_SLIDE_TO_DISPLAY(state, count){
  //   state.numberImagesSlideToDisplay = count;
  // },
}

export const actions = {
  async fetchProjects({ commit }) {
    if (state.projects && state.projects.length > 0) return
    try {
      commit('SET_LOADING', true)
      let projects = await this.$wp.cpt('project').perPage(99).embed()

      const display = await this.$wp.pages().slug('projects-gallery')
      const projectIds = []
      display[0].acf.projects.forEach((p) => {
        projectIds.push(p.project.ID)
      })

      const filteredProjects = []

      projects.forEach((p) => {
        if (projectIds.includes(p.id)) filteredProjects.push(p)
      })

      projects = filteredProjects

      commit('SET_PROJECTS', projects)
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

  async fetchProjectsId({ commit }) {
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

  getOneProject({ commit }, slug) {
    const fetchOneProjetResult = new Promise((resolve, reject) => {
      try {
        commit('SET_LOADING', true)
        const project = this.$wp.cpt('project').slug(slug).embed()
        resolve(project)
        commit('SET_LOADING', false)
        commit('SET_CURRENT_PROJECT', project[0])
      } catch (error) {
        commit('SET_LOADING', false)
        commit('SET_ERROR', error.message)
        reject(error)
      }
    })
    return fetchOneProjetResult
  },
}

export const getters = {
  projects: (state) => state.projects,
  categories: (state) => state.categories,

  getMyProjects: (state) => (projects) => {
    const data = []
    const tabs =
      state.projects &&
      state.projects.filter((project) => projects.includes(project.id))
    projects.forEach((item) => {
      const result = tabs.find((id) => id.id === item)
      data.push(result)
    })

    return data
  },

  filterProjectsByIds: (state) => (ids) => {
    const data = []
    const tabs =
      state.projects &&
      state.projects.filter((project) => ids.includes(project.id))
    ids.forEach((item) => {
      const result = tabs.find((id) => id.id === item)
      data.push(result)
    })

    return data
  },
  projectBySlug: (state) => (slug) => {
    return (
      state.projects && state.projects.find((project) => project.slug === slug)
    )
  },
  loading: (state) => state.loading,
  projectsId: (state) => state.projectsId,
  // numberImagesSlideToDisplay: (state) => state.numberImagesSlideToDisplay,
  // numberVideosSlideToDisplay: (state) => state.numberVideosSlideToDisplay
}
