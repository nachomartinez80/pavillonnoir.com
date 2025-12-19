<template>
  <section class="accordion-section">
    <div v-for="(item, i) in acf.accordion_blocks" :key="i" class="accordion">
      <button @click="toggle(i)">
        {{ item.title }}
        <div class="checkbox icon">
          <div class="checkbox__artwork" :style="getCheckboxStyle(i)"></div>
        </div>
      </button>
      <transition
        name="accordion"
        @before-enter="beforeEnter"
        @enter="enter"
        @after-enter="afterEnter"
        @before-leave="beforeLeave"
        @leave="leave"
        @after-leave="afterLeave"
      >
        <div v-if="openIndex === i" class="content" v-html="item.content"></div>
      </transition>
    </div>
  </section>
</template>

<script>
import { mapGetters } from 'vuex'
export default {
  name: 'TrainingAccordion',
  data() {
    return {
      openIndex: null,
    }
  },
  computed: {
    ...mapGetters('training', ['acf']),
  },
  methods: {
    toggle(index) {
      this.openIndex = this.openIndex === index ? null : index
    },
    getCheckboxStyle(i) {
      // Return styles dynamically based on whether the accordion is open or not
      if (this.openIndex === i) {
        return {
          background: '#000',
          borderRadius: '15px',
        }
      } else {
        return {} // Return an empty object when not clicked
      }
    },
    beforeEnter(el) {
      el.style.height = '0'
      el.style.opacity = '0'
      el.style.overflow = 'hidden'
    },

    enter(el) {
      el.style.transition = 'height 0.35s ease, opacity 0.35s ease'
      // Force repaint so transition triggers reliably
      void el.offsetHeight
      el.style.height = el.scrollHeight + 'px'
      el.style.opacity = '1'
      console.log(el.classList)
    },

    afterEnter(el) {
      el.style.height = 'auto' // reset height so it adapts if content changes
      el.style.transition = ''
      el.style.overflow = 'visible'
    },

    beforeLeave(el) {
      el.style.height = el.scrollHeight + 'px'
      el.style.opacity = '1'
      el.style.overflow = 'hidden'
    },

    leave(el) {
      el.style.transition = 'height 0.35s ease, opacity 0.35s ease'
      // Force repaint for transition
      void el.offsetHeight
      el.style.height = '0'
      el.style.opacity = '0'
    },

    afterLeave(el) {
      el.style.transition = ''
      el.style.height = ''
      el.style.overflow = ''
    },
  },
}
</script>

<style scoped lang="scss">
.accordion-section {
  padding-left: clamp(64px, 6.67vw, 128px);
  padding-right: clamp(64px, 6.67vw, 128px);
  margin-bottom: clamp(80px, 100px, 120px);

  @include responsive('tablet') {
    padding: 0 $p-tablet;
    margin-bottom: $m-large-mobile;
  }

  @include responsive('phone') {
    padding: 0 $p-mobile;
  }
}

.accordion {
  background-color: #f4f4f4;
  margin-bottom: 1rem;
  border-radius: 4px;
  overflow: hidden;
  transition: max-height 0.3s ease, opacity 0.3s ease-in-out;
}

button {
  width: 100%;
  text-align: left;
  padding: 24px 35px 24px 20px;
  font-family: $HelveticaMedium;
  font-size: clamp(20px, 2.5vw, 30px);
  line-height: clamp(25px, 2.5vw, 37px);
  color: #000;
  background-color: transparent;
  border: none;
  cursor: pointer;
  position: relative;
  text-transform: uppercase;
  transition: background-color 0.3s ease-in-out;

  @include responsive('phone') {
    padding-right: 35px;
  }

  &:hover {
    background-color: rgba(0, 0, 0, 0.2);
  }
}

button .icon {
  position: absolute;
  right: 20px;
  top: 50%;
  transform: translateY(-50%);
  width: clamp(24px, 2vw, 30px);
  height: clamp(24px, 2vw, 30px);
  box-sizing: border-box;

  @include responsive('phone') {
    right: 10px;
  }
}

.content {
  padding: clamp(16px, 1.5vw, 24px);
  font-family: $HelveticaRegular;
  font-size: clamp(20px, 1.8vw, 25px);
  line-height: clamp(22px, 1.9vw, 28px);
  color: #000;
  background-color: #f4f4f4;
  transition: max-height 0.3s ease, opacity 0.3s ease-in-out;
  overflow: hidden;
  max-height: 9999px; /* or fixed max */
  position: relative;
}

.accordion .content {
  overflow: hidden;
}

.inner-content {
  transform: translateY(-20px);
  opacity: 0;
  transition: transform 0.35s ease, opacity 0.35s ease;
}

.accordion-content-enter-active,
.accordion-content-leave-active {
  transition: transform 0.35s ease, opacity 0.35s ease;
}

.accordion-content-enter-to,
.accordion-content-leave {
  transform: translateY(0);
  opacity: 1;
}

.accordion-content-enter,
.accordion-content-leave-to {
  transform: translateY(-20px);
  opacity: 0;
}

.checkbox {
  position: relative;
  display: flex;
  align-items: center;
  margin-bottom: 8px;
  #home & {
    padding-bottom: 24px;
  }
  &__title {
    font-weight: 200;
    font-size: 13px;
    line-height: 15px;
    padding-left: 16px;
    display: block;
    color: #000;
    max-width: 90%;

    @include responsive('phone') {
      font-size: 10px;
      line-height: 11px;
    }
    a {
      color: #000;
    }
  }
  &__item {
    position: absolute;
    opacity: 0;
    cursor: pointer;
    height: 24px;
    width: 24px;
    left: 0;
    top: 0;
    z-index: 1000;

    &:checked ~ .artwork {
      &:after {
        background: #000;
        border-radius: 15px;
      }
    }
  }
  &__artwork {
    display: inline-block;
    height: calc(24px);
    width: calc(24px);
    position: relative;
    border: 1px solid #bebebe;
    border-radius: 15px;
    cursor: pointer;
    transition: background 0.3s ease-in-out, border-radius 0.3s ease-in-out; /* Add transition for background and border-radius */
    &:after {
      transition: all 0.3s ease-in-out;
      content: '';
      width: 16px;
      height: 16px;
      position: absolute;
      left: 50%;
      top: 50%;
      transform: translate(-50%, -50%);
    }
  }
}
</style>
