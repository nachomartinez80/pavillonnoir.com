<template>
  <div v-if="loading">
    <SharedLoadingPage />
  </div>
  <div v-else class="training-page">
    <LazyHydrate when-visible>
      <div ref="hero">
        <HeroSection />
      </div>
    </LazyHydrate>

    <div ref="intro" class="fade-in-section">
      <IntroWithTestimonials />
    </div>

    <div ref="featureCards" class="fade-in-section">
      <FeatureCards />
    </div>

    <LazyHydrate when-visible>
      <div ref="gallery">
        <GallerySection /></div
    ></LazyHydrate>

    <div ref="clientsBlock" class="fade-in-section">
      <ClientsBlock />
    </div>

    <div ref="testimonials" class="fade-in-section">
      <TestimonialsExperts />
    </div>

    <div ref="accordion" class="fade-in-section">
      <TrainingAccordion />
    </div>

    <div ref="accordion" class="fade-in-section">
      <CTA />
    </div>
  </div>
</template>

<script>
import LazyHydrate from 'vue-lazy-hydration'
import HeroSection from '@/components/Training/Hero.vue'
import IntroWithTestimonials from '@/components/Training/IntroWithTestimonials.vue'
import FeatureCards from '@/components/Training/FeatureCards.vue'
import GallerySection from '@/components/Training/Gallery.vue'
import ClientsBlock from '@/components/Training/ClientsBlock.vue'
import TestimonialsExperts from '@/components/Training/TestimonialsExperts.vue'
import TrainingAccordion from '@/components/Training/Accordion.vue'
import CTA from '@/components/Training/CTA.vue'

export default {
  name: 'TrainingPageFR',
  components: {
    LazyHydrate,
    HeroSection,
    IntroWithTestimonials,
    FeatureCards,
    GallerySection,
    ClientsBlock,
    TestimonialsExperts,
    TrainingAccordion,
    CTA,
  },
  data() {
    return {
      loading: true,
    }
  },
  async fetch({ store }) {
    // FR slug
    await store.dispatch('training/fetchTraining', { slug: 'ai-training-fr' })
  },
  head() {
    return {
      title: 'Formations IA – Pavillon Noir',
    }
  },
  mounted() {
    setTimeout(() => {
      this.loading = false
      const nav = document.querySelector('.displayOrNotMenu')
      nav?.classList.remove('removeNotMenu')

      const footer = document.querySelector('.displayFooter')
      footer?.classList.remove('removeFooter')

      this.addScrollEffect()
    }, 700)
  },
  beforeRouteLeave(to, from, next) {
    // ✅ put things back the way other pages expect
    const nav = document.querySelector('.displayOrNotMenu')
    nav?.classList.add('removeNotMenu')

    const footer = document.querySelector('.displayFooter')
    footer?.classList.add('removeFooter')

    next()
  },
  methods: {
    addScrollEffect() {
      this.$nextTick(() => {
        const sections = document.querySelectorAll('.fade-in-section')

        const observerOptions = {
          root: null,
          rootMargin: '0px',
          threshold: 0.1,
        }

        const observer = new IntersectionObserver((entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('animate-in')
              observer.unobserve(entry.target)
            }
          })
        }, observerOptions)

        sections.forEach((section) => observer.observe(section))
      })
    },
  },
}
</script>

<style scoped>
.training-page {
  scroll-behavior: smooth;
}

body {
  background-color: #000 !important;
}

/* Set the initial state of the section */
.fade-in-section {
  opacity: 0;
  transform: translateY(50px); /* Initial position slightly below */
  transition: opacity 0.3s, transform 0.3s; /* Smooth transition */
}

/* Apply the animation when the section comes into view */
.animate-in {
  opacity: 1;
  transform: translateY(0); /* Reset position */
}
</style>
