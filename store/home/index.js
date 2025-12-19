export const state = () => ({
  catchphrases: null,
  cover: null,
  latestNews: [],
  showreel: null,
  loading: false,
  error: null,
  loadingHomePage: false,
})

export const mutations = {
  SET_CATCHPHRASES(state, catchphrases) {
    state.catchphrases = catchphrases
  },
  SET_COVER(state, cover) {
    state.cover = cover
  },
  SET_LATEST_NEWS(state, latestNews) {
    state.latestNews = latestNews
  },
  SET_SHOWREEL(state, showreel) {
    state.showreel = showreel
  },
  SET_LOADING(state, loading) {
    state.loading = loading
  },
  SET_ERROR(state, error) {
    state.error = error
  },
  SET_LOADING_HOME_PAGE(state, loadingHomePage) {
    state.loadingHomePage = loadingHomePage
  },
}

export const actions = {
  async fetchHomePageData({ commit }) {
    try {
      commit('SET_LOADING', true)
      const data = await this.$wp.pages().slug('home-page')

      if (data && data[0]) {
        const { acf } = await data[0]
        const catchphrases = await acf.catchphrase
        const cover = await acf.cover
        const showreel = await acf.showreel

        const latest = await acf.latest_news.map(
          (item) => item.project && item.project.ID
        )
        commit('SET_CATCHPHRASES', catchphrases)
        commit('SET_COVER', cover)
        commit('SET_SHOWREEL', showreel)
        commit('SET_LATEST_NEWS', latest)
        commit('SET_LOADING', false)
      }
    } catch (error) {
      commit('SET_LOADING', false)
      commit('SET_ERROR', error.message)
    }
  },
  setLoadingHomePage({ commit }, status) {
    try {
      commit('SET_LOADING_HOME_PAGE', status)
    } catch (error) {
      commit('SET_LOADING_HOME_PAGE', true)
      commit('SET_ERROR', error.message)
    }
  },
}

export const getters = {
  catchphrases: (state) => state.catchphrases,
  cover: (state) => state.cover,
  latestNews: (state) => state.latestNews,
  showreel: (state) => state.showreel,
  loading: (state) => state.loading,
  error: (state) => state.error,
  loadingHomePage: (state) => state.loadingHomePage,
}
