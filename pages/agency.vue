<template>
  <div>
    <div v-if="loading">
      <SharedLoadingPage />
    </div>
    <div v-else class="the-agency">
      <TheAgencyHero :catchphrase="catchPhrase" />
      <TheAgencySkillsAnd360 :block360="block360" :skills="skills" />
      <TheAgencyClients :clients="dataClient" :title="clientsTitle" />
      <TheAgencyTeam :file="teamPhoto" />
      <TheAgencyMembers :teams="dataTeam" :title="membersTitle" />
      <FooterJobCrew :jobs="jobs" />
    </div>
  </div>
</template>
<script>
import { mapGetters } from 'vuex'
export default {
  name: 'AgencyPage',
  beforeRouteLeave(to, from, next) {
    const nav = document.querySelector('.displayOrNotMenu')
    nav.classList.add('removeNotMenu')
    const footer = document.querySelector('.displayFooter')
    footer.classList.add('removeFooter')
    next()
  },
  layout: 'default',
  data() {
    return {
      loading: true,
      catchPhrase: null,
      block360: null,
      skills: null,
      teamPhoto: null,
      teams: null,
      clients: null,
      jobs: null,
      dataTeam: [],
      dataClient: [],
      membersTitle: null,
      clientsTitle: null,
      // clients:[]
    }
  },
  computed: {
    ...mapGetters({
      loadingAgencyPage: 'agency/loadingAgencyPage',
      // clients: 'agency/clients',
    }),
    // getClients() {
    //   return [...this.clients]
    // },
  },
  mounted() {
    this.executeQuery()
    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0)
    }
    if (window !== undefined) {
      window.onhashchange = function () {
        window.scrollTo(0, 0)
      }
      window.onbeforeunload = function () {
        window.scrollTo(0, 0)
      }
    }

    // if (performance.navigation.type === performance.navigation.TYPE_RELOAD) {
    //   const nav = document.querySelector(".displayOrNotMenu")
    //   if (nav !== null) {
    //     nav.classList.remove("removeNotMenu")
    //   }

    //   const footer = document.querySelector(".displayFooter")

    //   if (footer !== null) {
    //     footer.classList.remove("removeFooter")
    //   }

    // }
  },
  methods: {
    async executeQuery() {
      this.$store.dispatch('agency/setLoadingAgencyPage', true)
      // await this.$store.dispatch('agency/fetchClients')

      const data = await this.$wp.pages().slug('the-agency')
      const teams = await this.$wp.cpt('team').perPage(99).embed().order('asc')
      const clients = await this.$wp
        .cpt('client')
        .perPage(99)
        .embed()
        .order('asc')
      const jobs = await this.$wp.cpt('job').perPage(99).embed()

      if (data && data[0]) {
        const { acf } = await data[0]
        const teamId = await acf.our_crew.map(
          (item) => item.team && item.team.ID
        )

        const clientId = await acf.our_client.map((item) => item.client)

        const tabs1 = teams && teams.filter((team) => teamId.includes(team.id))
        teamId.forEach((item) => {
          const result = tabs1.find((id) => id.id === item)
          this.dataTeam.push(result)
        })

        const tabs2 =
          clients && clients.filter((client) => clientId.includes(client.id))
        clientId.forEach((item) => {
          const result = tabs2.find((id) => id.id === item)
          this.dataClient.push(result)
        })
      }

      const catchPhrase = data[0].acf.catchphrase
      const block360 = data[0].acf.block_360
      const skills = data[0].acf.skills
      const teamPhoto = data[0].acf.team_photo
      this.catchPhrase = catchPhrase
      this.block360 = block360
      this.skills = skills
      this.teamPhoto = teamPhoto
      this.teams = teams
      this.clients = clients
      this.jobs = jobs
      this.loading = false
      this.membersTitle = data[0].acf.title_our_crew
      this.clientsTitle = data[0].acf.title_our_clients

      this.$store.dispatch('agency/setLoadingAgencyPage', false)

      const nav = document.querySelector('.displayOrNotMenu')
      nav.classList.remove('removeNotMenu')

      const footer = document.querySelector('.displayFooter')
      footer.classList.remove('removeFooter')

      if (typeof window !== 'undefined') {
        window.scrollTo(0, 0)
      }
    },
  },
}
</script>
