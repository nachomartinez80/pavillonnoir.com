export const state = () => ({
  acf: null,
  error: null,
  loading: false,
})

export const mutations = {
  SET_ACF(state, payload) {
    state.acf = payload
  },
  SET_ERROR(state, error) {
    state.error = error
  },
  SET_LOADING(state, value) {
    state.loading = value
  },
}

export const actions = {
  async fetchTraining({ commit }, { slug = 'ai-training' } = {}) {
    // commit('SET_LOADING', true)
    try {
      const res = await this.$wp.pages().slug(slug)

      if (res && res[0]) {
        commit('SET_ACF', res[0].acf)
      } else {
        commit('SET_ACF', null)
      }
    } catch (error) {
      commit('SET_ERROR', error.message)
    } finally {
      commit('SET_LOADING', false)
    }
  },
}

export const getters = {
  acf: (state) => state.acf || {},
  error: (state) => state.error,
  loading: (state) => state.loading,
}
