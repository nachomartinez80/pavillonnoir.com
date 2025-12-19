<template>
  <footer v-if="display" class="footer displayFooter removeFooter">
    <div class="footer-container">
      <div class="footer-item footer-newsletter footer-newsletter-mobile">
        <div class="footer-item__newsletter">
          <h2 class="footer-title">GET OUR NEWS</h2>
          <form class="newsletter">
            <!-- <input v-model="email" type="text" name="email" placeholder="Your email Address" /> -->
            <button type="button" @click="openPage">
              <p>Subscribe to our newsletter</p>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="21.707"
                height="20.123"
                viewBox="0 0 21.707 20.123"
              >
                <g
                  id="Desktop_BUTTON_Send_Arrow"
                  data-name="Desktop – BUTTON Send Arrow"
                  transform="translate(0 0.354)"
                >
                  <line
                    id="Ligne_4"
                    data-name="Ligne 4"
                    x2="21"
                    transform="translate(0 9.708)"
                    fill="none"
                    stroke="#707070"
                    stroke-width="1"
                  />
                  <path
                    id="Tracé_140"
                    data-name="Tracé 140"
                    d="M930,3164.674l9.708-9.708,9.708,9.708"
                    transform="translate(3175.967 -930) rotate(90)"
                    fill="none"
                    stroke="#707070"
                    stroke-width="1"
                  />
                </g>
              </svg>
            </button>
          </form>
          <div class="checkbox">
            <!--<label for="checkbox" class="containerA"> 
              <input v-model="checkbox" type="checkbox" class="myCheck" name="checkbox" />
              <span class="lbl padding-8" >I accept Pavillon Noir's terms & conditions</span>
            </label>-->
            <!-- <label class="containerA">
              <input v-model="checkbox" type="checkbox" checked="checked" name="checkbox">
              <span class="check"></span>
            </label> -->
            <!-- <span class="checkmarks">I accept Pavillon Noir's <span class="checkmark" @click="openLink">terms &
                conditions</span></span> -->
            <span class="checkmarks">We promise we won't Spam!</span>
          </div>
        </div>
        <span v-show="error" class="error">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="8.707"
            height="8.707"
            viewBox="0 0 8.707 8.707"
          >
            <line
              id="Ligne_5"
              data-name="Ligne 5"
              x1="8"
              y2="8"
              transform="translate(0.354 0.354)"
              fill="none"
              stroke="#707070"
              stroke-width="1"
            />
            <line
              id="Ligne_6"
              data-name="Ligne 6"
              x2="8"
              y2="8"
              transform="translate(0.354 0.354)"
              fill="none"
              stroke="#707070"
              stroke-width="1"
            />
          </svg>
          {{ error }}
        </span>
        <span v-show="success" class="success">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="12.962"
            height="8.896"
            viewBox="0 0 12.962 8.896"
          >
            <path
              id="Tracé_141"
              data-name="Tracé 141"
              d="M946.274,155l4.419,4.419,7.836-7.836"
              transform="translate(-945.921 -151.23)"
              fill="none"
              stroke="#707070"
              stroke-width="1"
            />
          </svg>
          {{ success }}
        </span>
      </div>
      <div class="design-desktop footer-item footer-info col-md-12 col-lg-6">
        <div class="footer-item__adress footer-info__item">
          <h3 class="footer-title">Address</h3>
          <a :href="addressLink" target="_blank">
            <address class="footer-text">{{ address }}</address>
          </a>
        </div>
        <div class="footer-item__connect footer-info__item fixe">
          <h3 class="footer-title">connect</h3>
          <div class="jobs-connect__link">
            <a
              v-for="(connectLink, index) in connectLinks"
              :key="index"
              :href="`mailto:${connectLink.connect_link}`"
              >{{ connectLink.connect_label }}</a
            >
          </div>
        </div>
        <div class="footer-item__phone footer-info__item">
          <h3 class="footer-title">Phone</h3>
          <p class="footer-text">
            <a :href="`tel:${phoneNumber.trim()}`" class="text-light">{{
              phoneNumber
            }}</a>
          </p>
        </div>
        <div class="footer-item__social footer-info__item fixe">
          <h3 class="footer-title">Follow us</h3>
          <p class="footer-text">
            <span v-for="(social, index) in socialLinks" :key="index">
              <a :href="social.social_link" rel="noreferrer" target="_blank">{{
                social.social_abbreviation
              }}</a>
            </span>
          </p>
        </div>
      </div>
      <div class="footer-item footer-info col-md-12 col-lg-6 design-mobile">
        <div class="footer-item__connect footer-info__item">
          <h3 class="footer-title">connect</h3>
          <div class="jobs-connect__link">
            <a
              v-for="(connectLink, index) in connectLinks"
              :key="index"
              :href="`mailto:${connectLink.connect_link}`"
              >{{ connectLink.connect_label }}</a
            >
          </div>
        </div>

        <div class="footer-item__social footer-info__item">
          <h3 class="footer-title">Follow us</h3>
          <p class="footer-text">
            <span v-for="(social, index) in socialLinks" :key="index">
              <a :href="social.social_link" rel="noreferrer" target="_blank">{{
                social.social_abbreviation
              }}</a>
            </span>
          </p>
        </div>

        <div class="footer-item__adress footer-info__item">
          <h3 class="footer-title">Address</h3>
          <a :href="addressLink" target="_blank">
            <address class="footer-text">{{ address }}</address>
          </a>
        </div>

        <div class="footer-item__phone footer-info__item">
          <h3 class="footer-title">Phone</h3>
          <p class="footer-text">
            <a :href="`tel:${phoneNumber.trim()}`" class="text-light">{{
              phoneNumber
            }}</a>
          </p>
        </div>
      </div>
      <div class="footer-item footer-newsletter news">
        <div class="footer-item__newsletter">
          <h3 class="footer-title">GET OUR NEWS</h3>
          <form class="newsletter">
            <!-- <input v-model="email" type="text" name="email" placeholder="Your email Address" /> -->
            <button type="button" @click="openPage">
              <p>Subscribe to our newsletter</p>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="21.707"
                height="20.123"
                viewBox="0 0 21.707 20.123"
              >
                <g
                  id="Desktop_BUTTON_Send_Arrow"
                  data-name="Desktop – BUTTON Send Arrow"
                  transform="translate(0 0.354)"
                >
                  <line
                    id="Ligne_4"
                    data-name="Ligne 4"
                    x2="21"
                    transform="translate(0 9.708)"
                    fill="none"
                    stroke="#707070"
                    stroke-width="1"
                  />
                  <path
                    id="Tracé_140"
                    data-name="Tracé 140"
                    d="M930,3164.674l9.708-9.708,9.708,9.708"
                    transform="translate(3175.967 -930) rotate(90)"
                    fill="none"
                    stroke="#707070"
                    stroke-width="1"
                  />
                </g>
              </svg>
            </button>
          </form>
          <div class="checkbox">
            <!--<label for="checkbox" class="containerA"> 
              <input v-model="checkbox" type="checkbox" class="myCheck" name="checkbox" />
              <span class="lbl padding-8" >I accept Pavillon Noir's terms & conditions</span>
            </label>-->
            <!-- <label class="containerA">
              <input v-model="checkbox" type="checkbox" checked="checked" name="checkbox">
              <span class="check"></span>
            </label> -->
            <!-- <span class="checkmarks">I accept Pavillon Noir's <span class="checkmark" @click="openLink">terms &
                conditions</span></span> -->
            <span class="checkmarks">We promise we won't Spam!</span>
          </div>
        </div>
        <span v-show="error" class="error">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="8.707"
            height="8.707"
            viewBox="0 0 8.707 8.707"
          >
            <line
              id="Ligne_5"
              data-name="Ligne 5"
              x1="8"
              y2="8"
              transform="translate(0.354 0.354)"
              fill="none"
              stroke="#707070"
              stroke-width="1"
            />
            <line
              id="Ligne_6"
              data-name="Ligne 6"
              x2="8"
              y2="8"
              transform="translate(0.354 0.354)"
              fill="none"
              stroke="#707070"
              stroke-width="1"
            />
          </svg>
          {{ error }}
        </span>
        <span v-show="success" class="success">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="12.962"
            height="8.896"
            viewBox="0 0 12.962 8.896"
          >
            <path
              id="Tracé_141"
              data-name="Tracé 141"
              d="M946.274,155l4.419,4.419,7.836-7.836"
              transform="translate(-945.921 -151.23)"
              fill="none"
              stroke="#707070"
              stroke-width="1"
            />
          </svg>
          {{ success }}
        </span>
      </div>

      <div class="footer-item footer-item__mentions">
        <a :href="linkPdf" target="_blank" style="text-decoration: none">
          <p class="mentions">Legal Mentions</p>
        </a>
        <p>@ Pavillon Noir {{ date }}</p>
      </div>
    </div>
  </footer>
</template>
<script>
export default {
  name: 'FooterDesktop',
  data() {
    return {
      isOpen: false,
      connectLinks: [],
      socialLinks: [],
      address: '',
      phoneNumber: '',
      date: new Date().getFullYear(),
      email: '',
      error: '',
      success: '',
      subscribers: [],
      addressLink: '',
      linkPdf: '',
      display: false,
      checkbox: false,
    }
  },
  async fetch() {
    const data = await this.$wp.cpt('website-info').slug('footer')
    this.subscribers = await this.$wp.cpt('subscriber')
    this.connectLinks = await data[0].acf.connect
    this.address = await data[0].acf.address
    this.phoneNumber = await data[0].acf.phone
    this.socialLinks = await data[0].acf.social_links
    this.addressLink = await data[0].acf.address_link
    this.linkPdf = await data[0].acf.legal_mentions_pdf.url
    this.linkBravo = await data[0].acf.newsletter_form_url
  },
  mounted() {
    this.$fetch()
    this.display = true
  },
  methods: {
    openLink() {
      window.open(this.linkPdf, '_blank')
    },

    openPage() {
      window.open(this.linkBravo, '_blank')
    },

    handleSubmit(e) {
      e.preventDefault()
      if (this.checkbox) {
        const subscribers = this.subscribers.map(
          (subscriber) => subscriber.title.rendered
        )
        // eslint-disable-next-line no-useless-escape
        if (this.email.match(/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/)) {
          if (subscribers.includes(this.email)) {
            this.error = 'You are already subscribed.'
          } else {
            this.$wp
              .cpt('subscriber')
              .create({
                title: this.email,
                rgpd: true,
                status: 'publish',
              })
              .then((response) => {
                this.email = ''
                this.error = ''
                this.success = 'Subscription successful.'
                setTimeout(() => {
                  this.success = ''
                }, 4000)
              })
              .catch((err) => {
                this.error = err.message
                setTimeout(() => {
                  this.error = ''
                }, 4000)
              })
          }
        } else {
          this.error = 'Insert a valid email address.'
          setTimeout(() => {
            this.error = ''
          }, 4000)
        }
      } else {
        this.error = 'Sorry, but all fields are required.'
        setTimeout(() => {
          this.error = ''
        }, 4000)
      }
    },
  },
}
</script>
<style lang="scss">
.footer {
  position: relative;
  z-index: 91;

  &-container {
    position: relative;
    max-height: 300px;
    padding: 5.125rem 5.625rem 5.4375rem;
    background-color: $primary;
    display: flex;
    z-index: 1;
    justify-content: space-between;
    flex-wrap: wrap;
    row-gap: 1.875rem;

    .design-mobile {
      display: none !important;
    }

    @include responsive('k4') {
      .design-desktop {
        display: flex;
      }

      .design-mobile {
        display: none !important;
      }
    }

    @include responsive('widescreen') {
      max-height: calc(300px * 0.75);
      padding: calc(5.125rem * 0.75) calc(5.625rem * 0.75)
        calc(5.4375rem * 0.75);
      row-gap: calc(1.875rem * 0.75);

      .design-desktop {
        display: flex;
      }

      .design-mobile {
        display: none !important;
      }
    }

    @include responsive('desktop') {
      max-height: calc(300px * 0.64);
      padding: calc(5.125rem * 0.64) calc(5.625rem * 0.64)
        calc(5.4375rem * 0.64);
      row-gap: calc(1.875rem * 0.64);

      .design-desktop {
        display: flex;
      }

      .design-mobile {
        display: none !important;
      }
    }

    @include responsive('tablet') {
      max-height: 100%;
      padding: calc(5.125rem * 0.51) calc(5.625rem * 0.51)
        calc(5.4375rem * 0.51);
      row-gap: calc(1.875rem * 0.51);

      .design-desktop {
        display: none !important;
      }

      .design-mobile {
        display: block !important;
        padding-left: unset !important;
      }
    }

    @include responsive('phone') {
      .design-desktop {
        display: none !important;
      }

      .design-mobile {
        display: block !important;
      }
    }

    @media (max-width: 767px) {
      padding: 82px 30px 88px;
      max-height: 100%;
    }
  }

  &-info {
    display: flex;
    flex-wrap: wrap;
    row-gap: 2.5rem;

    @include responsive('widescreen') {
      row-gap: calc(2.5rem * 0.75);
    }

    @include responsive('desktop') {
      row-gap: calc(2.5rem * 0.64);
    }

    @include responsive('tablet') {
      row-gap: calc(2.5rem * 0.51);
    }

    @include responsive('phone') {
      padding: 0;
      margin-bottom: 2rem;
    }

    &__item {
      width: 50%;

      @include responsive('phone') {
        width: 100%;

        &:last-child {
          padding-top: 1rem !important;
        }

        &:nth-child(2) {
          padding-top: 0.6rem !important;
        }

        &:nth-child(3) {
          padding-top: 1.8rem !important;
          padding-bottom: 0rem !important;
        }
      }
    }
  }

  &-title {
    @include footer-caption;
    color: $tertiary;
    text-transform: uppercase;
    margin-bottom: 0.625rem;
  }

  &-text {
    @include footer;
    color: $white;

    span {
      margin-right: 1.25rem;

      a {
        color: $white;
      }
    }
  }

  .jobs-connect__link {
    display: flex;
    justify-content: flex-start;
    align-items: center;

    a {
      @include footer;
      margin-right: 1rem;
      color: $white;
      display: inline-block;
      padding: 0;
    }
  }

  &-newsletter {
    &.footer-newsletter-mobile {
      display: none;
    }
  }

  .news {
    @include responsive('k4') {
      margin-left: -190px !important;
    }

    @include responsive('desktop') {
      margin-left: -190px !important;
    }

    @include responsive('widescreen') {
      margin-left: -190px !important;
    }

    @include responsive('tablet') {
      margin-left: unset !important;
    }
  }

  .fixe {
    @include responsive('k4') {
      margin-left: -20px !important;
    }

    @include responsive('desktop') {
      margin-left: -20px !important;
    }

    @include responsive('widescreen') {
      margin-left: -20px !important;
    }
  }

  &-item__newsletter {
    margin-bottom: 24px;

    .newsletter {
      padding-bottom: 10.5px;
      border-bottom: 2px solid $tertiary;
      width: 406px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      @media (max-width: 767px) {
        width: 100%;
        display: inline-block;
      }

      button {
        display: flex;
        align-items: center;
        padding-left: 0;
        width: 100%;
      }

      p {
        text-align: left;
      }

      input,
      p {
        width: 406px;
        border: none;
        color: $white;
        @include footer-caption;
        background: transparent;

        &::placeholder {
          color: $white;
          @include footer-caption;
        }

        &:focus {
          outline: none;
        }

        @media (max-width: 767px) {
          width: 100%;
        }
      }

      button {
        border: none;
        background: transparent;

        svg {
          fill: $tertiary;
        }
      }
    }
  }

  &-item__mentions {
    display: flex;
    flex-direction: column;
    justify-content: flex-end;

    .mentions {
      margin-bottom: 0.6rem !important;

      &:hover {
        text-decoration: underline;
      }
    }

    p {
      @include footer;
      color: $tertiary;
      margin-bottom: 0;
      text-align: right;

      @include responsive('phone') {
        text-align: left;
      }
    }
  }

  @include responsive('widescreen') {
    &-container {
      padding: calc(5.125rem * 0.75) calc(5.625rem * 0.75) calc(5.5rem * 0.75);
      background-color: $primary;
      display: flex;
      justify-content: space-between;
      flex-wrap: wrap;
      row-gap: calc(1.875rem * 0.75);
    }
  }

  @include responsive('desktop') {
    &-container {
      padding: calc(5.125rem * 0.64) calc(5.625rem * 0.64) calc(5.5rem * 0.64);
      background-color: $primary;
      display: flex;
      justify-content: space-between;
      flex-wrap: wrap;
      row-gap: calc(1.875rem * 0.64);
    }
  }

  @include responsive('tablet') {
    &-container {
      padding: calc(5.125rem * 0.51) calc(5.625rem * 0.51) calc(5.5rem * 0.51);
      background-color: $primary;
      display: flex;
      justify-content: space-between;
      flex-wrap: wrap;
      row-gap: calc(1.875rem * 0.51);
    }
  }

  @include responsive('phone') {
    &-container {
      padding: calc(5.125rem * 0.35) calc(5.625rem * 0.35) calc(5.5rem * 0.35);
      background-color: $primary;
      display: flex;
      justify-content: space-between;
      flex-wrap: wrap;
      row-gap: calc(1.875rem * 0.35);
    }

    &-newsletter {
      width: 100%;
      display: none;
      margin-bottom: 28px;
      /* margin-left: -159px !important; */

      &.footer-newsletter-mobile {
        display: block;
        margin-bottom: 7px;
      }
    }

    .jobs-connect__link {
      margin-bottom: calc(3.75rem * 0.35);
    }
  }

  address {
    &:hover {
      text-decoration: underline;
    }
  }

  .error {
    color: $grey;
    @include body;
    font-size: 14px !important;
  }

  .success {
    color: $grey;
    @include body;
  }
}

.checkbox {
  padding-top: 5px;

  .checkmarks {
    cursor: pointer;
    @include footer;
    color: $tertiary;
    // margin-left: 2rem;
  }

  .checkmark {
    cursor: pointer;
    text-decoration: underline;
    @include footer;
    color: $tertiary;

    &:hover {
      font-weight: 800;
    }
  }

  /* input[type='checkbox'] {
      accent-color: $tertiary;
      background-color: #FA9E57;
    } */
  /* input[type="checkbox"] {
          appearance: none;
          width: 12px;
          height: 12px;
          border: 1px solid $tertiary;;
          background-clip: content-box;
         
        } */

  /* input[type="checkbox"]:checked {
          background-color: $tertiary;
        } */
}

.containerA {
  display: block;
  position: relative;
  padding-left: 35px;
  margin-bottom: 12px;
  cursor: pointer;
  font-size: 22px;
  -webkit-user-select: none;
  -moz-user-select: none;
  -ms-user-select: none;
  user-select: none;
}

/* Hide the browser's default checkbox */
.containerA input {
  position: absolute;
  opacity: 0;
  cursor: pointer;
  height: 0;
  width: 0;
}

/* Create a custom checkbox */
.check {
  position: absolute;
  top: 0.3rem;
  left: 0;
  height: 17px;
  width: 17px;
  background-color: black;
  border: 1px solid $tertiary;
}

/* When the checkbox is checked, add a blue background */
.containerA input:checked ~ .check {
  background-color: $tertiary;
}

/* Create the checkmark/indicator (hidden when not checked) */
.check:after {
  content: '';
  position: absolute;
  display: none;
}

/* Show the checkmark when checked */
.containerA input:checked ~ .check:after {
  display: block;
}

/* Style the checkmark/indicator */
.containerA .check:after {
  left: 5px;
  top: 2px;
  width: 5px;
  height: 10px;
  border: solid $white;
  border-width: 0 2px 2px 0;
  -webkit-transform: rotate(45deg);
  -ms-transform: rotate(45deg);
  transform: rotate(45deg);
}
</style>
