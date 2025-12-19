export const state = () => ({
  jobs: [],
  error: null,
})

export const mutations = {
  SET_JOBS(state, jobs) {
    state.jobs = jobs
  },

  SET_LOADING(state, loading) {
    state.loading = loading
  },
  SET_ERROR(state, error) {
    state.error = error
  },
}

export const actions = {
  async fetchJobs({ commit }) {
    try {
      const jobs = await this.$wp.cpt('job').perPage(50).embed()
      commit('SET_JOBS', jobs)
    } catch (error) {
      commit('SET_ERROR', error.message)
    }
  },
}

export const getters = {
  jobs: (state) => state.jobs,
  jobBySlug: (state) => (slug) =>
    state.jobs && state.jobs.find((job) => job.slug === slug),
}
