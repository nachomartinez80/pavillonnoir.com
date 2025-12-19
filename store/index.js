export const state = () => ({
  footer: [],
})

export const mutations = {
  SET_FOOTER(state, footer) {
    state.footer = footer
  },
}

export const actions = {
  async fetchFooterData({ commit }) {
    try {
      const data = await this.$wp.cpt('website-info').slug('footer')

      if (data[0]) {
        commit('SET_FOOTER', data)
      }
    } catch (error) {}
  },
}

export const getters = {
  footer: (state) => this.fetchFooterData,
}
