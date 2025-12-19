export const state = () => ({
  socials: [],
  connect: [],
  address: '',
  phone: '',
  error: null,
})

export const mutations = {
  SET_SOCIALS(state, socials) {
    state.socials = socials
  },
  SET_CONNECT(state, connect) {
    state.connect = connect
  },
  SET_ADDRESS(state, address) {
    state.address = address
  },
  SET_PHONE(state, phone) {
    state.phone = phone
  },
  SET_ERROR(state, error) {
    state.error = error
  },
}

export const actions = {
  async fetchInfos({ commit }) {
    try {
      const data = await this.$store.state.footer
      const { acf } = await data[0]
      commit('SET_CONNECT', acf.connect)
      commit('SET_ADDRESS', acf.address)
      commit('SET_PHONE', acf.phone)
      commit('SET_SOCIALS', acf.social_links)
    } catch (error) {
      commit('SET_ERROR', error.message)
    }
  },
}

export const getters = {
  socials: (state) => state.socials,
  connect: (state) => state.connect,
  address: (state) => state.address,
  phone: (state) => state.phone,
}
