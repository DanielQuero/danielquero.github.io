<template lang="pug">
section.container(
    v-motion
    :initial="{ opacity: 0, y: 50, transition: { delay: 200, duration: 500 } }"
    :visible="{ opacity: 1, y: 0, transition: { delay: 200, duration: 500 } }"
    style="margin-top: 0px; margin-bottom: 100px; font-size: 18px;"
  )
  h1.section-title.primary-color {{ $t('skills.title') }}

  .skills-box
    .skill(v-for="(skill, index) in skills" :key="index")
      .xl-icon.flex.justify-center(v-if="skill.smallerIcon")
        img.lg-icon(:src="skill.icon")
      img.xl-icon(v-else :src="skill.icon")
      .title {{ skill.title }}
</template>

<script lang="ts">
import { Component, Vue } from 'vue-facing-decorator'
import { i18n } from '@/application/i18n/index'

@Component
export default class Skills extends Vue {
  get skills() {
    return [
      { title: i18n.global.t('skills.vue'), icon: '/images/skills/vue.svg' },
      { title: i18n.global.t('skills.hexagonalArchitecture'), icon: '/images/skills/hex_architecture.svg' },
      { title: i18n.global.t('skills.microfrontends'), icon: '/images/skills/single-spa.svg', smallerIcon: true },
      { title: i18n.global.t('skills.git'), icon: '/images/skills/git.svg' },
      { title: i18n.global.t('skills.typescript'), icon: '/images/skills/typescript.svg' },
      { title: i18n.global.t('skills.javascript'), icon: '/images/skills/javascript.svg' },
      { title: i18n.global.t('skills.html'), icon: '/images/skills/html.svg' },
      { title: i18n.global.t('skills.css'), icon: '/images/skills/css.svg' },
      { title: i18n.global.t('skills.sass'), icon: '/images/skills/sass.svg' },
      { title: i18n.global.t('skills.pug'), icon: '/images/skills/pug.svg' },
      { title: i18n.global.t('skills.leadership'), icon: '/images/skills/leadership.svg' },
      { title: i18n.global.t('skills.teamwork'), icon: '/images/skills/teamwork.svg' },
    ]
  }
}
</script>

<style lang="sass" scoped>
@import '@/ui/assets/styles/_breakpoints.sass'

.skills-box
  display: flex
  justify-content: center
  align-items: center
  flex-wrap: wrap
  font-size: 16px
  gap: 15px
  .skill
    display: flex
    align-items: center
    min-width: 250px
    background: var(--card-color)
    min-height: 70px
    padding: 5px 10px
    border-radius: 10px
    .title
      margin-left: 7px

@media (max-width: $mobile-breakpoint)
  .skill
    flex: 1
</style>