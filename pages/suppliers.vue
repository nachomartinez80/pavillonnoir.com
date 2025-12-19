<template>
  <section class="suppliers-page">
    <div class="suppliers-page__hero">
      <h1>Suppliers</h1>
      <!-- <p>
        Pavillon Noir collaborates with forward-thinking manufacturers, post-production
        studios, and craft specialists. Share your expertise and join our curated
        network of makers by reviewing the requirements below and sending us your work.
      </p> -->
    </div>

    <!--<div class="suppliers-page__cards">
      <article>
        <h2>What We Look For</h2>
        <ul>
          <li>Consistent quality and transparent pricing</li>
          <li>Agility for hybrid, remote, and international productions</li>
          <li>Commitment to sustainable and ethical practices</li>
        </ul>
      </article>

      <article>
        <h2>How To Apply</h2>
        <ol>
          <li>Prepare a short presentation of your workshop or studio.</li>
          <li>Include three recent case studies and a reference list.</li>
          <li>
            Email everything to
            <a href="mailto:suppliers@pavillonnoir.com">
              suppliers@pavillonnoir.com
            </a>.
          </li>
        </ol>
      </article>

      <article>
        <h2>Need More Info?</h2>
        <p>
          We organise quarterly onboarding calls to introduce new talents to the production
          crew. Mention your time zone and availability in the email so we can keep you in
          the loop.
        </p>
      </article>
    </div> -->

    <form
      class="suppliers-page__form"
      enctype="multipart/form-data"
      @submit.prevent="submitApplication"
    >
      <div class="form-intro">
        <h2>Create Your Supplier Profile</h2>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc maximus vel nunc sollicitudin rutrum. Vivamus posuere tellus vulputate condimentum finibus. Maecenas malesuada volutpat lacus id porta. Quisque id sodales nisi, ut condimentum enim. Nunc quam mauris, fringilla nec laoreet quis, tempor et eros. 
        </p>
      </div>

      <div class="form-grid">
        <div class="form-row form-row--thirds">
          <label>
            <span>Company name *</span>
            <input
              v-model="form.companyName"
              type="text"
              name="companyName"
              required
            />
          </label>

          <label>
            <span>SIRET number *</span>
            <input v-model="form.siret" type="text" name="siret" required />
          </label>

          <label>
            <span>VAT number *</span>
            <input v-model="form.vat" type="text" name="vat" required />
          </label>
        </div>

        <div class="form-row form-row--thirds">
          <label>
            <span>Address *</span>
            <input
              v-model="form.address"
              type="text"
              name="address"
              required
            />
          </label>

          <label>
            <span>Zip code *</span>
            <input
              v-model="form.zipcode"
              type="text"
              name="zipcode"
              required
            />
          </label>

          <label>
            <span>City *</span>
            <input
              v-model="form.city"
              type="text"
              name="city"
              required
            />
          </label>
        </div>

        <div class="form-row form-row--thirds">
          <label>
            <span>Primary contact *</span>
            <input
              v-model="form.contact"
              type="text"
              name="contact"
              placeholder="Name"
              required
            />
          </label>

          <label>
            <span>Email *</span>
            <input
              v-model="form.email"
              type="email"
              name="email"
              placeholder=""
              required
            />
          </label>

          <label>
            <span>Telephone *</span>
            <input
              v-model="form.phone"
              type="tel"
              name="phone"
              required
            />
          </label>
        </div>

        <div class="form-row form-row--halves">
          <label>
            <span>IBAN *</span>
            <input
              v-model="form.iban"
              type="text"
              name="iban"
              autocomplete="off"
              required
            />
          </label>

          <label>
            <span>BIC / SWIFT *</span>
            <input
              v-model="form.bic"
              type="text"
              name="bic"
              autocomplete="off"
              required
            />
          </label>
        </div>

        <label class="form-wide file-input">
          <span>Company registration extract (KBIS or equivalent) *</span>
          <input
            ref="kbis"
            type="file"
            name="kbis"
            accept=".pdf,.jpg,.jpeg,.png"
            required
            @change="handleFileUpload"
          />
        </label>
      </div>

      <div class="form-status">
        <p v-if="successMessage" class="success">{{ successMessage }}</p>
        <p v-if="errorMessage" class="error">{{ errorMessage }}</p>
      </div>

      <button :disabled="submitting" type="submit">
        {{ submitting ? 'Sending…' : 'Submit profile' }}
      </button>
    </form>
  </section>
</template>

<script>
export default {
  name: 'SuppliersPage',
  layout: 'default',
  beforeRouteLeave(to, from, next) {
    this.toggleLayoutChrome(false)
    next()
  },
  data() {
    return {
      form: {
        companyName: '',
        siret: '',
        vat: '',
        address: '',
        zipcode: '',
        city: '',
        contact: '',
        email: '',
        phone: '',
        iban: '',
        bic: '',
      },
      kbisFile: null,
      submitting: false,
      successMessage: '',
      errorMessage: '',
    }
  },
  head() {
    return {
      title: 'Suppliers | Pavillon Noir',
      meta: [
        {
          hid: 'description',
          name: 'description',
          content:
            'Information for suppliers and production partners who want to work with Pavillon Noir.',
        },
      ],
    }
  },
  mounted() {
    this.toggleLayoutChrome(true)
    if (process.env.NODE_ENV !== 'production') {
      // eslint-disable-next-line no-console
      console.log('PN API base URL:', this.$config?.pnApiBaseUrl)
      if (typeof window !== 'undefined') {
        this.prefillForLocalhost(window.location.hostname)
      }
    }
    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0)
    }
  },
  methods: {
    toggleLayoutChrome(show) {
      const nav = document.querySelector('.displayOrNotMenu')
      const footer = document.querySelector('.displayFooter')
      if (show) {
        nav?.classList.remove('removeNotMenu')
        footer?.classList.remove('removeFooter')
      } else {
        nav?.classList.add('removeNotMenu')
        footer?.classList.add('removeFooter')
      }
    },
    prefillForLocalhost(hostname) {
      const allowedHosts = ['localhost', '127.0.0.1', '192.168.1.57']
      if (!allowedHosts.includes(hostname)) {
        return
      }
      this.form = {
        companyName: 'Test Supplier Studio',
        siret: '12345678900011',
        vat: 'FR76123456789',
        address: '123 Rue de Test',
        zipcode: '75001',
        city: 'Paris',
        contact: 'Test Contact',
        email: 'test@supplier.com',
        phone: '+33 1 23 45 67 89',
        iban: 'FR7612345678901234567890123',
        bic: 'TESTFRPPXXX',
      }
    },
    handleFileUpload(event) {
      const [file] = event.target.files || []
      this.kbisFile = file || null
    },
    resetForm() {
      this.form = {
        companyName: '',
        siret: '',
        vat: '',
        address: '',
        zipcode: '',
        city: '',
        contact: '',
        email: '',
        phone: '',
        iban: '',
        bic: '',
      }
      this.kbisFile = null
      if (this.$refs.kbis) {
        this.$refs.kbis.value = ''
      }
    },
    async submitApplication() {
      this.errorMessage = ''
      this.successMessage = ''

      if (!this.kbisFile) {
        this.errorMessage = 'Please attach your KBIS or company registration extract.'
        return
      }

      this.submitting = true
      const formData = new FormData()
      Object.entries(this.form).forEach(([key, value]) =>
        formData.append(key, value)
      )
      formData.append('kbis', this.kbisFile)

      const baseUrl =
        (this.$config && this.$config.pnApiBaseUrl) ||
        process.env.PN_API_BASE_URL ||
        ''

      if (!baseUrl) {
        this.errorMessage =
          'Missing PN API base URL. Please contact an administrator.'
        this.submitting = false
        return
      }

      const normalizedBase = baseUrl.endsWith('/')
        ? baseUrl.slice(0, -1)
        : baseUrl
      const targetEnv =
        process.env.NODE_ENV === 'production' ? 'production' : 'sandbox'
      const endpoint = `${normalizedBase}/createSupplier.php?env=${targetEnv}`

      try {
        await this.$axios.$post(endpoint, formData)
        this.successMessage =
          'Thank you. Your profile has been sent to the production team.'
        this.resetForm()
      } catch (error) {
        // eslint-disable-next-line no-console
        console.error(error)
        this.errorMessage =
          'We could not send the form. Please try again or email suppliers@pavillonnoir.com.'
      } finally {
        this.submitting = false
      }
    },
  },
}
</script>

<style lang="scss" scoped>
.suppliers-page {
  min-height: 100vh;
  padding: 6rem clamp(1.5rem, 4vw, 7rem) 8rem;
  background: #f8f4ef;
  color: #1b1b1b;
  font-size: 1rem;

  &__hero {
    max-width: 760px;
    margin: 0 auto 3.5rem;
    text-align: center;

    .overline {
      font-size: 0.85rem;
      letter-spacing: 0.25em;
      text-transform: uppercase;
      color: #9b7e62;
      margin-bottom: 0.75rem;
      display: inline-block;
    }

    h1 {
      font-family: 'Noe Display Medium', serif;
      font-size: clamp(2.25rem, 4vw, 3.75rem);
      margin-bottom: 1rem;
    }
  }

  &__cards {
    display: grid;
    gap: 1.5rem;
    grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));

    article {
      background: #fff;
      border-radius: 1rem;
      padding: 2rem;
      box-shadow: 0 20px 60px rgba(15, 14, 11, 0.08);

      h2 {
        text-transform: uppercase;
        letter-spacing: 0.12em;
        font-size: 0.95rem;
        color: #a28368;
        margin-bottom: 1rem;
      }

      ul,
      ol {
        margin: 0;
        padding-left: 1rem;
        line-height: 1.7;
      }

      a {
        color: #1b1b1b;
        font-weight: 600;
        text-decoration: underline;
      }
    }
  }

  &__form {
    margin-top: 4.5rem;
    background: #fff;
    padding: clamp(1.5rem, 3vw, 3.5rem);
    border-radius: 1.2rem;
    box-shadow: 0 35px 80px rgba(12, 10, 8, 0.08);

    .form-intro {
      max-width: 640px;
      margin-bottom: 2rem;

      h2 {
        font-size: 1.4rem;
        text-transform: uppercase;
        letter-spacing: 0.15em;
        color: #a28368;
        margin-bottom: 0.75rem;
      }
    }

    .form-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
      gap: 1.25rem;

      label {
        display: flex;
        flex-direction: column;
        font-size: 0.85rem;
        text-transform: uppercase;
        letter-spacing: 0.08em;
        color: #6f5c47;

        span {
          margin-bottom: 0.4rem;
        }

        input,
        textarea {
          border: 1px solid rgba(0, 0, 0, 0.12);
          border-radius: 0.75rem;
          padding: 0.85rem 1rem;
          font-size: 1rem;
          color: #1b1b1b;
          font-family: inherit;
          background: #fafafa;

          &:focus {
            outline: none;
            border-color: #a28368;
            box-shadow: 0 0 0 3px rgba(162, 131, 104, 0.18);
            background: #fff;
          }
        }
      }

      .form-wide {
        grid-column: 1 / -1;
      }

      .form-row {
        grid-column: 1 / -1;
        display: grid;
        gap: 1.25rem;
      }

      .form-row--halves {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }

      .form-row--thirds {
        grid-template-columns: repeat(3, minmax(0, 1fr));
      }

      @media (max-width: 900px) {
        .form-row--thirds {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
      }

      @media (max-width: 640px) {
        .form-row--halves,
        .form-row--thirds {
          grid-template-columns: 1fr;
        }
      }

      .file-input input {
        padding: 0.65rem 0.8rem;
        background: transparent;
      }
    }

    .form-status {
      min-height: 1.4rem;
      margin-top: 1.5rem;

      p {
        margin: 0;
        font-size: 0.95rem;
      }

      .success {
        color: #2b8a3e;
      }

      .error {
        color: #c92a2a;
      }
    }

    button {
      margin-top: 1rem;
      background: #121212;
      color: #fff;
      border: none;
      border-radius: 999px;
      padding: 0.95rem 2.75rem;
      font-size: 0.95rem;
      text-transform: uppercase;
      letter-spacing: 0.2em;
      cursor: pointer;
      transition: opacity 0.2s ease-in-out;

      &:disabled {
        opacity: 0.4;
        cursor: not-allowed;
      }
    }
  }
}
</style>
