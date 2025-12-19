export const state = () => ({
  indexPlayer: null,
})

export const mutations = {
  SET_INDEX_PLAYER(state, indexPlayer) {
    state.indexPlayer = indexPlayer
  },
}

export const actions = {
  setPlayerIndex({ commit }, index) {
    commit('SET_INDEX_PLAYER', index)
  },
}

export const getters = {
  indexPlayer: (state) => state.indexPlayer,
}
