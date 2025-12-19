export const state = () => ({
  // clients: [],
  loadingAgencyPage: false,
})

export const mutations = {
  SET_LOADING_AGENCY_PAGE(state, loadingAgencyPage) {
    state.loadingAgencyPage = loadingAgencyPage
  },
  // SET_CLIENTS(state, clients) {
  //     state.clients = clients
  // },
}

export const actions = {
  setLoadingAgencyPage({ commit }, status) {
    commit('SET_LOADING_AGENCY_PAGE', status)
  },
}

export const getters = {
  loadingAgencyPage: (state) => state.loadingAgencyPage,
  // clients: (state) => state.clients,
}
