<template>
  <div class="lang-switcher">
    <button :class="{ active: currentLang === 'en' }" @click="switchLang('en')">
      EN
    </button>
    <button :class="{ active: currentLang === 'fr' }" @click="switchLang('fr')">
      FR
    </button>
  </div>
</template>

<script>
export default {
  data() {
    return {
      currentLang: 'en', // default
    }
  },

  methods: {
    async switchLang(lang) {
      if (lang === this.currentLang) return

      this.currentLang = lang

      const slug = lang === 'fr' ? 'ai-training-fr' : 'ai-training'

      // fetch new ACF data
      await this.$store.dispatch('training/fetchTraining', { slug })
    },
  },
}
</script>

<style scoped>
.lang-switcher {
  display: flex;
  gap: 8px;
  justify-content: flex-end;
  padding: 10px 20px;
}

.lang-switcher button {
  border: none;
  background: transparent;
  color: #888;
  cursor: pointer;
  font-size: 14px;
}

.lang-switcher button.active {
  color: #fff;
  font-weight: 600;
  text-decoration: underline;
}
</style>
