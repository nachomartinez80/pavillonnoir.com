<!-- eslint-disable vue/no-v-html -->
<template>
  <section class="the-agency-skills">
    <div class="skills-and-360">
      <div class="skills-and-360__container activities">
        <b-col class="skills-and-360__container-title">
          <h2 class="text-light">{{ block360.title_copy.paysage }}</h2>
          <!-- eslint-disable vue/no-v-html -->
          <div
            class="description dekstop text-light desc"
            v-html="block360.title.paysage"
          ></div>

          <div
            class="description mobile text-light desc"
            v-html="
              block360.title.portrait
                ? block360.title.portrait
                : block360.title.paysage
            "
          ></div>
        </b-col>
        <b-col class="skills-and-360__container-activities">
          <div
            v-for="(activity, index) in block360.images"
            :key="index"
            class="content"
          >
            <b-img-lazy
              :src="activity.file"
              alt="activities image"
              class="content-image"
              width="133.76px"
              height="133.76px"
            />
            <p class="text-center text-light activity-caption caption">
              {{ activity.caption }}
            </p>
          </div>
        </b-col>
      </div>
      <div class="skills-and-360__container skills">
        <b-col class="skills-and-360__container-title">
          <h2 class="text-light">{{ skills.title_copy.paysage }}</h2>
          <!-- eslint-disable vue/no-v-html -->
          <div
            class="description dekstop text-light desc"
            v-html="skills.title.paysage"
          ></div>

          <div
            class="description mobile text-light desc"
            v-html="
              skills.title.portrait
                ? skills.title.portrait
                : skills.title.paysage
            "
          ></div>

          <!-- <div v-if="skills.help.paysage || skills.help.portrait"> -->

          <div
            v-if="skills.help.paysage"
            class="text-white description-skill dekstop"
          >
            <br />
            {{ skills.help.paysage }}
          </div>

          <div
            v-if="skills.help.portrait"
            class="text-white description-skill mobile"
          >
            <br />
            {{ skills.help.portrait }}
          </div>

          <!-- </div> -->
        </b-col>
        <b-col class="skills-and-360__container-content">
          <div class="skill-svg">
            <div class="skill-svg-content mobile">
              <svg
                class="skill-icon size"
                xmlns="http://www.w3.org/2000/svg"
                xmlns:xlink="http://www.w3.org/1999/xlink"
                width="300"
                height="400"
                viewBox="0 0 750 750"
              >
                <defs>
                  <clipPath id="clip-path">
                    <rect
                      id="Rectangle_115"
                      data-name="Rectangle 115"
                      width="800"
                      height="695.688"
                      fill="#222"
                    />
                  </clipPath>
                </defs>
                <g
                  id="Groupe_411"
                  data-name="Groupe 411"
                  transform="translate(-590 -1885)"
                >
                  <!-- <g id="Groupe_402" data-name="Groupe 402" transform="translate(659.493 1927.771)">
                    <g id="Groupe_400" data-name="Groupe 400" transform="translate(0 0.001)" clip-path="url(#clip-path)">
                      <path id="Tracé_220" data-name="Tracé 220"
                        d="M121.329,171.431l97.747,58.9c41.932,25.142,34.2,58.369,32.271,64.693-.218.706-.352,1.058-.352,1.058l10.1-8.773a112.742,112.742,0,0,1,39.569-18.467c30.357-7.581,51.593-.167,54.543.957-2.381-2.062-18.917-17.326-26.534-47.668a112.442,112.442,0,0,1-2.33-43.594l2.986-13.049s-.253.286-.772.822c-4.679,4.682-30.342,27.139-72.274,1.979l-64.636-38.955Z"
                        transform="translate(240.233 256.078)" stroke="#fff" />
                      <path id="Tracé_221" data-name="Tracé 221"
                        d="M226.607,76.213S201.56,71.492,177.7,47.628,150.39,0,150.39,0s-3.442,23.769-27.3,47.629S74.176,76.213,74.176,76.213s25.047,4.723,48.911,28.587,27.3,47.629,27.3,47.629l.051-.3c.495-2.837,4.971-25.041,27.255-47.325,23.864-23.864,48.911-28.587,48.911-28.587"
                        transform="translate(146.869 -0.002)" stroke="#fff" />
                      <path id="Tracé_222" data-name="Tracé 222"
                        d="M226.607,258.516S201.56,253.8,177.7,229.931,150.39,182.3,150.39,182.3s-3.442,23.769-27.3,47.629-48.911,28.584-48.911,28.584,25.047,4.72,48.911,28.584,27.3,47.629,27.3,47.629l.051-.3c.495-2.837,4.971-25.041,27.255-47.326,23.864-23.864,48.911-28.584,48.911-28.584"
                        transform="translate(146.869 360.959)" stroke="#fff" />
                      <path id="Tracé_223" data-name="Tracé 223"
                        d="M136.131,391.916l179.73-107.534L496.515,175.517c41.932-25.154,67.6-2.7,72.274,1.985.516.53.772.82.772.82l-2.989-13.052a112.347,112.347,0,0,1,2.339-43.592c7.6-30.351,24.15-45.606,26.525-47.671-2.941,1.12-24.192,8.541-54.549.954A112.43,112.43,0,0,1,501.328,56.5l-10.105-8.782s.134.364.361,1.067c1.928,6.33,9.655,39.545-32.28,64.7L278.653,222.347,98.922,329.881c-41.935,25.151-67.6,2.7-72.274-1.985-.519-.53-.772-.819-.772-.819l2.989,13.049a112.461,112.461,0,0,1-2.339,43.592C18.924,414.069,2.376,429.327,0,431.392c2.941-1.123,24.192-8.541,54.546-.954A112.407,112.407,0,0,1,94.107,448.9l10.105,8.782s-.134-.361-.358-1.067c-1.931-6.327-9.658-39.545,32.276-64.7"
                        transform="translate(0.002 94.478)" stroke="#fff" />
                      <path id="Tracé_224" data-name="Tracé 224"
                        d="M233.874,172.37l-97.747-58.9C94.2,88.328,101.928,55.1,103.856,48.777c.218-.706.352-1.058.352-1.058l-10.1,8.773A112.742,112.742,0,0,1,54.543,74.959C24.186,82.54,2.95,75.126,0,74c2.381,2.062,18.917,17.326,26.534,47.668a112.441,112.441,0,0,1,2.33,43.595l-2.986,13.049s.253-.286.772-.822c4.679-4.682,30.342-27.139,72.274-1.979l64.636,38.955Z"
                        transform="translate(0 94.484)" stroke="#fff" />
                    </g>
                        </g> -->
                  <g
                    id="PN_Cross_Creative_Tech"
                    v-b-toggle.accordion-5
                    data-name="PN Cross – Creative Tech"
                    transform="translate(1021.055 2313.182)"
                    class="active"
                  >
                    <path
                      id="Tracé_225"
                      data-name="Tracé 225"
                      d="M121.329,171.431l97.747,58.9c41.932,25.142,34.2,58.369,32.271,64.693-.218.706-.352,1.058-.352,1.058l10.1-8.773a112.742,112.742,0,0,1,39.569-18.467c30.357-7.581,51.593-.167,54.543.957-2.381-2.062-18.917-17.326-26.534-47.668a112.442,112.442,0,0,1-2.33-43.594l2.986-13.049s-.253.286-.772.822c-4.679,4.682-30.342,27.139-72.274,1.979l-64.636-38.955Z"
                      transform="translate(-121.329 -129.332)"
                      stroke="#fff"
                      @click="getSkillText(skills.content[5])"
                    />
                  </g>
                  <g
                    id="PN_Cross_Image_Branding"
                    v-b-toggle.accordion-1
                    data-name="PN Cross – Image &amp; Branding"
                    transform="translate(591 2027)"
                    class="active"
                  >
                    <path
                      id="Tracé_226"
                      data-name="Tracé 226"
                      d="M233.874,172.37l-97.747-58.9C94.2,88.328,101.928,55.1,103.856,48.777c.218-.706.352-1.058.352-1.058l-10.1,8.773A112.742,112.742,0,0,1,54.543,74.959C24.186,82.54,2.95,75.126,0,74c2.381,2.062,18.917,17.326,26.534,47.668a112.441,112.441,0,0,1,2.33,43.595l-2.986,13.049s.253-.286.772-.822c4.679-4.682,30.342-27.139,72.274-1.979l64.636,38.955Z"
                      transform="translate(68.493 -4.744)"
                      stroke="#fff"
                      @click="getSkillText(skills.content[1])"
                    />
                  </g>
                  <g
                    id="PN_Cross_Events"
                    v-b-toggle.accordion-4
                    data-name="PN Cross – Events"
                    transform="translate(645 2313.182)"
                    class="active"
                  >
                    <path
                      id="Tracé_227"
                      data-name="Tracé 227"
                      d="M233.874,171.431l-97.747,58.9c-41.932,25.142-34.2,58.369-32.271,64.693.218.706.352,1.058.352,1.058l-10.1-8.773a112.742,112.742,0,0,0-39.569-18.467C24.186,261.26,2.95,268.674,0,269.8c2.381-2.062,18.917-17.326,26.534-47.668a112.441,112.441,0,0,0,2.33-43.594l-2.986-13.049s.253.286.772.822c4.679,4.682,30.342,27.139,72.274,1.979l64.636-38.955Z"
                      transform="translate(14.493 -129.332)"
                      stroke="#fff"
                      @click="getSkillText(skills.content[4])"
                    />
                  </g>
                  <g
                    id="PN_Cross_Experts"
                    v-b-toggle.accordion-6
                    data-name="PN Cross – Experts"
                    transform="translate(865 2471.032)"
                    class="active"
                  >
                    <path
                      id="Tracé_231"
                      data-name="Tracé 231"
                      d="M226.607,258.516S201.56,253.8,177.7,229.931,150.39,182.3,150.39,182.3s-3.442,23.769-27.3,47.629-48.911,28.584-48.911,28.584,25.047,4.72,48.911,28.584,27.3,47.629,27.3,47.629l.051-.3c.495-2.837,4.971-25.041,27.255-47.326,23.864-23.864,48.911-28.584,48.911-28.584"
                      transform="translate(-58.638 -182.302)"
                      stroke="#fff"
                      @click="getSkillText(skills.content[6])"
                    />
                  </g>
                  <g
                    id="PN_Cross_Mkt"
                    v-b-toggle.accordion-0
                    data-name="PN Cross – Mkt"
                    transform="translate(848 2232.364)"
                    class="active"
                  >
                    <path
                      id="Tracé_229"
                      data-name="Tracé 229"
                      d="M147.092,102.212,76.278,144.731l70.814,42.519,70.817-42.519Z"
                      transform="translate(-37.476 -102.212)"
                      stroke="#fff"
                      @click="getSkillText(skills.content[0])"
                    />
                  </g>
                  <g
                    id="PN_Cross_Film"
                    v-b-toggle.accordion-2
                    data-name="PN Cross – Film"
                    transform="translate(1021.055 2027)"
                    class="active"
                  >
                    <path
                      id="Tracé_228"
                      data-name="Tracé 228"
                      d="M121.329,172.37l97.747-58.9c41.932-25.142,34.2-58.369,32.271-64.693-.218-.706-.352-1.058-.352-1.058l10.1,8.773A112.742,112.742,0,0,0,300.66,74.959c30.357,7.581,51.593.167,54.543-.957-2.381,2.062-18.917,17.326-26.534,47.668a112.442,112.442,0,0,0-2.33,43.595l2.986,13.049s-.253-.286-.772-.822c-4.679-4.682-30.342-27.139-72.274-1.979l-64.636,38.955Z"
                      transform="translate(-121.329 -4.744)"
                      stroke="#fff"
                      @click="getSkillText(skills.content[2])"
                    />
                  </g>
                  <g
                    id="PN_Cross_Social"
                    v-b-toggle.accordion-3
                    data-name="PN Cross – Social"
                    transform="translate(858 1885)"
                    class="active"
                  >
                    <path
                      id="Tracé_230"
                      data-name="Tracé 230"
                      d="M226.607,76.213S201.56,71.492,177.7,47.628,150.39,0,150.39,0s-3.442,23.769-27.3,47.629S74.176,76.213,74.176,76.213s25.047,4.723,48.911,28.587,27.3,47.629,27.3,47.629l.051-.3c.495-2.837,4.971-25.041,27.255-47.325,23.864-23.864,48.911-28.587,48.911-28.587"
                      transform="translate(-51.638 42.77)"
                      stroke="#fff"
                      @click="getSkillText(skills.content[3])"
                    />
                  </g>
                </g>
              </svg>
            </div>
            <div class="skill-svg-content dekstop">
              <svg
                ref="svg"
                class="skill-icon"
                xmlns="http://www.w3.org/2000/svg"
                xmlns:xlink="http://www.w3.org/1999/xlink"
                viewBox="0 0 835 780"
              >
                <defs>
                  <clipPath id="clip-path">
                    <rect
                      id="Rectangle_115"
                      data-name="Rectangle 115"
                      width="595.439"
                      height="695.688"
                      fill="#222"
                    />
                  </clipPath>
                </defs>
                <g
                  id="Groupe_411"
                  data-name="Groupe 411"
                  transform="translate(-535 -1885)"
                >
                  <!-- <g id="Groupe_402" data-name="Groupe 402" transform="translate(659.493 1927.771)">
                    <g id="Groupe_400" data-name="Groupe 400" transform="translate(0 0.001)" clip-path="url(#clip-path)">
                      <path id="Tracé_220" data-name="Tracé 220"
                        d="M121.329,171.431l97.747,58.9c41.932,25.142,34.2,58.369,32.271,64.693-.218.706-.352,1.058-.352,1.058l10.1-8.773a112.742,112.742,0,0,1,39.569-18.467c30.357-7.581,51.593-.167,54.543.957-2.381-2.062-18.917-17.326-26.534-47.668a112.442,112.442,0,0,1-2.33-43.594l2.986-13.049s-.253.286-.772.822c-4.679,4.682-30.342,27.139-72.274,1.979l-64.636-38.955Z"
                        transform="translate(240.233 256.078)" fill="#222" />
                      <path id="Tracé_221" data-name="Tracé 221"
                        d="M226.607,76.213S201.56,71.492,177.7,47.628,150.39,0,150.39,0s-3.442,23.769-27.3,47.629S74.176,76.213,74.176,76.213s25.047,4.723,48.911,28.587,27.3,47.629,27.3,47.629l.051-.3c.495-2.837,4.971-25.041,27.255-47.325,23.864-23.864,48.911-28.587,48.911-28.587"
                        transform="translate(146.869 -0.002)" fill="#222" />
                      <path id="Tracé_222" data-name="Tracé 222"
                        d="M226.607,258.516S201.56,253.8,177.7,229.931,150.39,182.3,150.39,182.3s-3.442,23.769-27.3,47.629-48.911,28.584-48.911,28.584,25.047,4.72,48.911,28.584,27.3,47.629,27.3,47.629l.051-.3c.495-2.837,4.971-25.041,27.255-47.326,23.864-23.864,48.911-28.584,48.911-28.584"
                        transform="translate(146.869 360.959)" fill="#222" />
                      <path id="Tracé_223" data-name="Tracé 223"
                        d="M136.131,391.916l179.73-107.534L496.515,175.517c41.932-25.154,67.6-2.7,72.274,1.985.516.53.772.82.772.82l-2.989-13.052a112.347,112.347,0,0,1,2.339-43.592c7.6-30.351,24.15-45.606,26.525-47.671-2.941,1.12-24.192,8.541-54.549.954A112.43,112.43,0,0,1,501.328,56.5l-10.105-8.782s.134.364.361,1.067c1.928,6.33,9.655,39.545-32.28,64.7L278.653,222.347,98.922,329.881c-41.935,25.151-67.6,2.7-72.274-1.985-.519-.53-.772-.819-.772-.819l2.989,13.049a112.461,112.461,0,0,1-2.339,43.592C18.924,414.069,2.376,429.327,0,431.392c2.941-1.123,24.192-8.541,54.546-.954A112.407,112.407,0,0,1,94.107,448.9l10.105,8.782s-.134-.361-.358-1.067c-1.931-6.327-9.658-39.545,32.276-64.7"
                        transform="translate(0.002 94.478)" fill="#222" />
                      <path id="Tracé_224" data-name="Tracé 224"
                        d="M233.874,172.37l-97.747-58.9C94.2,88.328,101.928,55.1,103.856,48.777c.218-.706.352-1.058.352-1.058l-10.1,8.773A112.742,112.742,0,0,1,54.543,74.959C24.186,82.54,2.95,75.126,0,74c2.381,2.062,18.917,17.326,26.534,47.668a112.441,112.441,0,0,1,2.33,43.595l-2.986,13.049s.253-.286.772-.822c4.679-4.682,30.342-27.139,72.274-1.979l64.636,38.955Z"
                        transform="translate(0 94.484)" fill="#222" />
                    </g>
                        </g> -->
                  <g
                    id="PN_Cross_Creative_Tech"
                    v-b-toggle.accordion-5
                    data-name="PN Cross – Creative Tech"
                    transform="translate(1021.055 2313.182)"
                    class="active"
                  >
                    <text
                      id="Creative_Tech"
                      class="skill-text"
                      data-name="Creative Tech"
                      transform="translate(108.945 204.818)"
                      fill="#fff"
                      font-size="18"
                      font-family="IBMPlexMono-Bold, IBM Plex Mono"
                      letter-spacing="0.01em"
                      font-weight="normal"
                      @click="getSkillText(skills.content[5])"
                    >
                      <tspan x="130" y="-40">
                        {{ skills.content[5].title }}
                      </tspan>
                    </text>
                    <path
                      id="Tracé_225"
                      data-name="Tracé 225"
                      d="M121.329,171.431l97.747,58.9c41.932,25.142,34.2,58.369,32.271,64.693-.218.706-.352,1.058-.352,1.058l10.1-8.773a112.742,112.742,0,0,1,39.569-18.467c30.357-7.581,51.593-.167,54.543.957-2.381-2.062-18.917-17.326-26.534-47.668a112.442,112.442,0,0,1-2.33-43.594l2.986-13.049s-.253.286-.772.822c-4.679,4.682-30.342,27.139-72.274,1.979l-64.636-38.955Z"
                      transform="translate(-121.329 -129.332)"
                      stroke="#fff"
                      @click="getSkillText(skills.content[5])"
                    />
                  </g>
                  <g
                    id="PN_Cross_Image_Branding"
                    v-b-toggle.accordion-1
                    data-name="PN Cross – Image &amp; Branding"
                    transform="translate(591 2027)"
                    class="active"
                  >
                    <text
                      id="Image_Branding"
                      class="skill-text"
                      data-name="Image &amp; Branding"
                      transform="translate(175 18)"
                      fill="#fff"
                      font-size="18"
                      font-family="IBMPlexMono-Bold, IBM Plex Mono"
                      letter-spacing="0.01em"
                      font-weight="normal"
                      @click="getSkillText(skills.content[1])"
                    >
                      <tspan x="-210" y="40">
                        {{ skills.content[1].title }}
                      </tspan>
                    </text>
                    <path
                      id="Tracé_226"
                      data-name="Tracé 226"
                      d="M233.874,172.37l-97.747-58.9C94.2,88.328,101.928,55.1,103.856,48.777c.218-.706.352-1.058.352-1.058l-10.1,8.773A112.742,112.742,0,0,1,54.543,74.959C24.186,82.54,2.95,75.126,0,74c2.381,2.062,18.917,17.326,26.534,47.668a112.441,112.441,0,0,1,2.33,43.595l-2.986,13.049s.253-.286.772-.822c4.679-4.682,30.342-27.139,72.274-1.979l64.636,38.955Z"
                      transform="translate(68.493 -4.744)"
                      stroke="#fff"
                      @click="getSkillText(skills.content[1])"
                    />
                  </g>
                  <g
                    id="PN_Cross_Events"
                    v-b-toggle.accordion-4
                    data-name="PN Cross – Events"
                    transform="translate(645 2313.182)"
                    class="active"
                  >
                    <text
                      id="Events_XP"
                      class="skill-text"
                      data-name="Events &amp; XP"
                      transform="translate(121 204.818)"
                      fill="#fff"
                      font-size="18"
                      font-family="IBMPlexMono-Bold, IBM Plex Mono"
                      letter-spacing="0.01em"
                      font-weight="normal"
                      @click="getSkillText(skills.content[4])"
                    >
                      <tspan x="-230" y="-40">
                        {{ skills.content[4].title }}
                      </tspan>
                    </text>
                    <path
                      id="Tracé_227"
                      data-name="Tracé 227"
                      d="M233.874,171.431l-97.747,58.9c-41.932,25.142-34.2,58.369-32.271,64.693.218.706.352,1.058.352,1.058l-10.1-8.773a112.742,112.742,0,0,0-39.569-18.467C24.186,261.26,2.95,268.674,0,269.8c2.381-2.062,18.917-17.326,26.534-47.668a112.441,112.441,0,0,0,2.33-43.594l-2.986-13.049s.253.286.772.822c4.679,4.682,30.342,27.139,72.274,1.979l64.636-38.955Z"
                      transform="translate(14.493 -129.332)"
                      stroke="#fff"
                      @click="getSkillText(skills.content[4])"
                    />
                  </g>
                  <g
                    id="PN_Cross_Experts"
                    v-b-toggle.accordion-6
                    data-name="PN Cross – Experts"
                    transform="translate(865 2471.032)"
                    class="active"
                  >
                    <text
                      id="Experts_Talents"
                      class="skill-text"
                      data-name="Experts &amp; Talents"
                      transform="translate(93 184.968)"
                      fill="#fff"
                      font-size="18"
                      font-family="IBMPlexMono-Bold, IBM Plex Mono"
                      letter-spacing="0.01em"
                      opacity="0.998"
                      font-weight="normal"
                      @click="getSkillText(skills.content[6])"
                    >
                      <tspan x="-49.73" y="0">
                        {{ skills.content[6].title }}
                      </tspan>
                    </text>
                    <path
                      id="Tracé_231"
                      data-name="Tracé 231"
                      d="M226.607,258.516S201.56,253.8,177.7,229.931,150.39,182.3,150.39,182.3s-3.442,23.769-27.3,47.629-48.911,28.584-48.911,28.584,25.047,4.72,48.911,28.584,27.3,47.629,27.3,47.629l.051-.3c.495-2.837,4.971-25.041,27.255-47.326,23.864-23.864,48.911-28.584,48.911-28.584"
                      transform="translate(-58.638 -182.302)"
                      stroke="#fff"
                      @click="getSkillText(skills.content[6])"
                    />
                  </g>
                  <g
                    id="PN_Cross_Mkt"
                    v-b-toggle.accordion-0
                    data-name="PN Cross – Mkt"
                    transform="translate(848 2232.364)"
                  >
                    <path
                      id="Tracé_229"
                      data-name="Tracé 229"
                      d="M147.092,102.212,76.278,144.731l70.814,42.519,70.817-42.519Z"
                      transform="translate(-37.476 -102.212)"
                      @click="getSkillText(skills.content[0])"
                    />
                    <text
                      id="Marketing_Strategy"
                      class="skill-text"
                      data-name="Marketing &amp; Strategy"
                      transform="translate(110 47.635)"
                      fill="#fff"
                      font-size="18"
                      font-family="IBMPlexMono-Bold, IBM Plex Mono"
                      letter-spacing="0.01em"
                      opacity="0.998"
                      font-weight="normal"
                      cursor="pointer"
                      @click="getSkillText(skills.content[0])"
                    >
                      <tspan x="-30.73" y="0">
                        {{ skills.content[0].title }}
                      </tspan>
                    </text>
                  </g>
                  <g
                    id="PN_Cross_Film"
                    v-b-toggle.accordion-2
                    data-name="PN Cross – Film"
                    transform="translate(1021.055 2027)"
                    class="active"
                  >
                    <text
                      id="Film_Content"
                      class="skill-text"
                      data-name="Film &amp; Content"
                      transform="translate(108.945 18)"
                      fill="#fff"
                      font-size="18"
                      font-family="IBMPlexMono-Bold, IBM Plex Mono"
                      letter-spacing="0.01em"
                      font-weight="normal"
                      @click="getSkillText(skills.content[2])"
                    >
                      <tspan x="130" y="40">
                        {{ skills.content[2].title }}
                      </tspan>
                    </text>
                    <path
                      id="Tracé_228"
                      data-name="Tracé 228"
                      d="M121.329,172.37l97.747-58.9c41.932-25.142,34.2-58.369,32.271-64.693-.218-.706-.352-1.058-.352-1.058l10.1,8.773A112.742,112.742,0,0,0,300.66,74.959c30.357,7.581,51.593.167,54.543-.957-2.381,2.062-18.917,17.326-26.534,47.668a112.442,112.442,0,0,0-2.33,43.595l2.986,13.049s-.253-.286-.772-.822c-4.679-4.682-30.342-27.139-72.274-1.979l-64.636,38.955Z"
                      transform="translate(-121.329 -4.744)"
                      stroke="#fff"
                      @click="getSkillText(skills.content[2])"
                    />
                  </g>
                  <g
                    id="PN_Cross_Social"
                    v-b-toggle.accordion-3
                    data-name="PN Cross – Social"
                    transform="translate(858 1885)"
                    class="active"
                  >
                    <text
                      id="Social_Influence"
                      class="skill-text"
                      data-name="Social &amp; Influence"
                      transform="translate(99 18)"
                      fill="#fff"
                      font-size="18"
                      font-family="IBMPlexMono-Bold, IBM Plex Mono"
                      letter-spacing="0.01em"
                      font-weight="normal"
                      @click="getSkillText(skills.content[3])"
                    >
                      <tspan x="-60.73" y="0">
                        {{ skills.content[3].title }}
                      </tspan>
                    </text>
                    <path
                      id="Tracé_230"
                      data-name="Tracé 230"
                      d="M226.607,76.213S201.56,71.492,177.7,47.628,150.39,0,150.39,0s-3.442,23.769-27.3,47.629S74.176,76.213,74.176,76.213s25.047,4.723,48.911,28.587,27.3,47.629,27.3,47.629l.051-.3c.495-2.837,4.971-25.041,27.255-47.325,23.864-23.864,48.911-28.587,48.911-28.587"
                      transform="translate(-51.638 42.77)"
                      stroke="#fff"
                      @click="getSkillText(skills.content[3])"
                    />
                  </g>
                </g>
              </svg>
            </div>
          </div>
          <div
            class="skills-and-360__container__content-accordion accordion mobile"
            role="tablist"
          >
            <div v-for="(skill, index) in skills.content" :key="index">
              <div
                v-b-toggle="`accordion-${index}`"
                :class="`accordion__item accordion__item-${index} d-flex justify-content-between align-items-center`"
                role="tab"
              >
                <h3 class="text-white">{{ skill.title }}</h3>
                <!-- <span class="plus-button text-white">+</span> -->
                <span class="plus-button text-white when-open">-</span
                ><span class="plus-button text-white when-closed">+</span>
              </div>
              <b-collapse
                :id="`accordion-${index}`"
                accordion="my-accordion"
                role="tabpanel"
              >
                <div class="accordion__content">
                  <div class="text-white" v-html="skill.description"></div>
                </div>
              </b-collapse>
            </div>
          </div>
        </b-col>
        <b-col
          class="skills-and-360__container-title skill-text spacing-7 dekstop"
        >
          <h3 class="text-white">{{ skillText }}</h3>

          <div
            class="text-white description-skill"
            v-html="skillDescription"
          ></div>
        </b-col>
      </div>
    </div>
  </section>
</template>
<script>
export default {
  name: 'TheAgencySkillsAnd360',
  props: {
    block360: {
      type: Object,
      default: null,
    },
    skills: {
      type: Object,
      default: null,
    },
  },
  data() {
    return {
      skillText: '',
      skillDescription: '',
      dataViewBox: '',
    }
  },

  mounted() {
    // this.resizeScreen()

    // window.addEventListener('resize', this.resizeScreen);

    const desc = document.querySelectorAll('.desc')
    for (const iterator of desc) {
      iterator.firstElementChild.classList.add('h3_text')
    }

    this.setDefaultSkill()
  },
  methods: {
    resizeScreen() {
      const svg = this.$refs.svg
      // const width = window.matchMedia('(max-width: 1600px)').matches;
      // if (width) {
      //   svg.setAttribute("viewBox", "0 0 835 750")
      // } else {
      //   svg.setAttribute("viewBox", "0 0 835 780")
      // }

      if (window.matchMedia('(max-width: 992px)').matches) {
        svg.setAttribute('viewBox', '0 0 835 780')
      } else if (window.matchMedia('(max-width: 1600px)').matches) {
        svg.setAttribute('viewBox', '0 0 835 750')
      } else {
        svg.setAttribute('viewBox', '0 0 835 780')
      }
    },

    getSkillText(skill) {
      this.skillText = skill.title
      this.skillDescription = skill.description
    },

    setDefaultSkill() {
      // await this.sleep(5000);
      /* default selected skill in 360 */
      this.getSkillText(this.skills.content[0])
      // this.$nuxt.refresh();

      this.$root.$emit('bv::toggle::collapse', 'accordion-0')
    },
  },
}
</script>
<style lang="scss" scoped>
.content {
  min-height: unset;
}

.skills-and-360 {
  padding: 15rem 5.625rem;
  background-color: $primary;

  &__container {
    &.activities {
      padding: 0rem !important;
      display: grid;
      grid-template-columns: 40% 60%;

      @include responsive('tablet') {
        grid-template-columns: 100%;
      }
    }

    &.skills {
      display: grid;
      grid-template-columns: 25% 41% 25%;
      gap: 5rem;
      place-items: center;
      justify-items: left;
      margin-top: 253px;

      // @include responsive('k4') {
      //   grid-template-columns: 22% 49% 25%;
      // }

      // @include responsive('fullhd') {
      //   grid-template-columns: 20% 49% 25%;
      // }

      // @include responsive('lgscreen') {
      //   grid-template-columns: 20% 49% 25%;
      // }

      // @include responsive('widescreen') {
      //   grid-template-columns: 20% 49% 20%;
      // }

      // @include responsive('desktop') {
      //   grid-template-columns: 20% 49% 20%;
      // }

      @include responsive('tablet') {
        grid-template-columns: 100%;
        margin-top: unset;
        place-items: unset;
      }

      @include responsive('phone') {
        margin-top: unset;
      }
    }

    &-content {
      padding: 0rem !important;
    }

    &-title {
      padding: 0rem !important;
      // margin-top: 5rem;
      /* margin-top: -4rem; */
      width: 417px;
      max-width: 100%;

      @include responsive('lgscreen') {
        width: calc(417px * 0.8);
      }

      @include responsive('widescreen') {
        width: calc(417px * 0.75);
      }

      @include responsive('desktop') {
        width: calc(417px * 0.64);
      }

      @include responsive('tablet') {
        width: calc(417px * 0.64);
      }

      @include responsive('phone') {
        margin-top: 2rem;
      }

      h2 {
        font-size: 18px;
        font-family: $IBMPlexMono;
        letter-spacing: 0.0112rem;
        line-height: 1.5rem;
        margin-bottom: 1.875rem;

        @include responsive('phone') {
          font-size: 0.875rem;
        }
      }

      .description {
        margin: 0;
        padding: 0;

        h3 {
          margin-bottom: 0 !important;
        }
      }
    }

    &-activities {
      display: flex;
      column-gap: 4.5625rem;
      justify-content: space-around;
      align-items: flex-end;
      margin-left: -5.0625rem;
      margin-top: 5rem;

      @include responsive('widescreen') {
        margin-left: -5.0625rem;
        column-gap: calc(4.5625rem * 0.75);
      }

      @include responsive('desktop') {
        margin-left: -3.0625rem;
        column-gap: calc(4.5625rem * 0.64);
      }

      @include responsive('tablet') {
        margin-left: 0;
        column-gap: calc(4.5625rem * 0.51);
      }

      @include responsive('phone') {
        flex-direction: column;
        align-items: center;
        margin-top: 4.625rem;
        margin-left: 0;
      }

      .content {
        /* display: flex; */
        flex-direction: column;
        align-items: center;
        justify-content: space-around;

        @include responsive('phone') {
          margin-bottom: 5rem;
        }

        &-image {
          width: 8.36rem;
          height: 8.36rem;
          margin-bottom: 2.7313rem;
          max-width: fit-content !important;

          @include responsive('lgscreen') {
            width: calc(8.3562rem * 0.75) !important;
            height: calc(8.3562rem * 0.75) !important;
          }

          @include responsive('widescreen') {
            width: calc(8.3562rem * 0.75) !important;
            height: calc(8.3562rem * 0.75) !important;
          }

          @include responsive('desktop') {
            width: calc(8.3562rem * 0.64) !important;
            height: calc(8.3562rem * 0.64) !important;
          }

          @include responsive('phone') {
            width: 9.5rem !important;
            height: 9.5rem !important;
            // width: calc(8.3562rem * 0.50) !important;
            // height: calc(8.3562rem * 0.50) !important;
            margin-bottom: 1.3125rem;
          }
        }
      }
    }

    .caption {
      @include responsive('phone') {
        font-size: 14px !important;
      }
    }

    &__content {
      &-accordion {
        @media (min-width: 770px) {
          display: none;
        }

        &:last-child {
          border-bottom: 1px solid $white;
        }

        .accordion__item {
          border-top: 1px solid $white !important;
          padding: 1rem 0;

          &.accordion__item-6 {
            /* border-bottom: 1px solid $white; */
          }

          h3,
          span {
            @include caption;
            text-decoration: none;

            &:hover {
              text-decoration: none;
            }
          }
        }

        .accordion__content {
          @include body;
          margin-bottom: 10px;
        }
      }
    }

    .skill-svg {
      display: flex;
      justify-content: center;

      // .skill-svg-item {
      //   &:hover {
      //     path {
      //       fill: $white;
      //     }
      //   }
      // }

      &-content {
        margin: 0 auto;

        /* width: 80%; */
        .skill-icon {
          @media (min-width: 770px) {
            // width: 713px;
            width: 880px;
            // height: 776px;
            max-width: 100%;
            // max-height: 100%;
          }

          /* margin-left: 50px; */
          @include responsive('widescreen') {
            /* width: calc(413px * 0.75);
            height: calc(476px * 0.75);
            margin-top: 2rem; */
          }

          @include responsive('desktop') {
            /* width: calc(413px * 0.64);
            height: calc(476px * 0.64);
            margin-top: 2rem; */
          }

          @include responsive('tablet') {
            /* width: calc(413px * 0.51);
            height: calc(476px * 0.51); */
          }

          path {
            cursor: pointer;
          }

          .skill-text {
            cursor: pointer;
            text-align: center;
          }

          .not-collapsed {
            &.active {
              path {
                fill: $white;
              }
            }

            .skill-text {
              text-decoration: underline;
            }
          }

          .active:hover {
            path {
              fill: $white;
            }
          }
        }
      }
    }
  }

  @include responsive('widescreen') {
    padding: calc(15rem * 0.75) calc(5.625rem * 0.75);
  }

  @include responsive('desktop') {
    padding: calc(15rem * 0.64) calc(5.625rem * 0.64);
  }

  @include responsive('tablet') {
    /* padding: 0.8125rem 2rem 3rem 2rem; */
    padding: calc(15rem * 0.51) calc(5.625rem * 0.51);
  }

  @include responsive('phone') {
    padding: 0.8125rem 2rem 3rem 2rem;
  }

  /* @include responsive('phone') {
    padding: 0.8125rem 2rem 5rem 2rem;
  } */
}

.small {
  fill: #fff;
  font: 28px $NoeDisplayMedium;
  z-index: 22;
}

.first-skill {
  display: flex;
}

.activity-caption {
  @include caption;
  line-height: 1.1875rem;
  letter-spacing: 1px;
}

.skill-text {
  margin-top: 5rem;

  &.spacing-7 {
    /* padding-left: 85px !important;
    padding-right: 20px !important; */
    width: 417px;
    max-width: 100%;
    padding-left: 0 !important;
    margin-top: -1.5rem;

    h3 {
      font-size: 1.125rem;
      line-height: 1.5rem;
      letter-spacing: 0.0112rem;
      margin-bottom: 20px;
      font-family: $IBMPlexMono;
      text-decoration: underline;
    }

    p {
      font-size: 1.125rem;
      line-height: 1.5rem;
      letter-spacing: 0.0112rem;
      margin-bottom: 20px;
      font-family: $IBMPlexMono;
    }
  }

  @include responsive('phone') {
    margin-top: 0;

    &.spacing-7 {
      padding-left: 0;
    }
  }
}

.description-skill {
  @include body;
}

.size {
  @include responsive('phone') {
    margin-bottom: 2rem !important;
  }
}

.logo-petit {
  @include responsive('k4') {
    display: none !important;
  }

  @include responsive('desktop') {
    display: block !important;
  }

  @include responsive('widescreen') {
    display: block !important;
  }

  @include responsive('tablet') {
    display: block !important;
  }
}

.screen-little {
  @media screen and (max-width: 1500px) {
    display: block !important;
  }
}

.screen-large {
  @media screen and (min-width: 1500px) {
    display: none !important;
  }
}

.collapsed > .when-open,
.not-collapsed > .when-closed {
  display: none;
}

g:focus,
path:focus {
  outline: none;
}
</style>
