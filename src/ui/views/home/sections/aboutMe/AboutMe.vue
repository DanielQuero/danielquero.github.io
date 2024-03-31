<template lang="pug">
section.container(
  v-motion
  :initial="{ opacity: 0, y: 50, transition: { delay: 200, duration: 500 } }"
  :visible="{ opacity: 1, y: 0, transition: { delay: 200, duration: 500 } }"
  style="margin-top: 30px; margin-bottom: 80px; font-size: 18px;"
)
  h1.section-title {{ $t('aboutMe.title') }}

  .about-me
    .text
      div(v-html="$t('aboutMe.myDescription')")
      p
        | {{ $t('aboutMe.contactPhrase') }}
        a(@click="scrollToEndOfPage") {{ $t('aboutMe.contactMe') }}
        | .
    .cv
      a(class="link-to-cv" target="_blanc" :href="`/files/Daniel Quero CV (${capitalCurrentLanguage}).pdf`")
        img(:src="`/images/cv/DQ_cv_${currentLanguage}.webp`")
</template>

<script lang="ts">
import { Component, Vue } from 'vue-facing-decorator'
import WaveSection from '@/ui/components/waveSection/WaveSection.vue'
import { i18n } from '@/application/i18n/index'

@Component({
  components: {
    WaveSection,
  },
})
export default class AboutMe extends Vue {
  scrollToEndOfPage() {
    window.scrollTo({
      top: document.body.scrollHeight,
      behavior: 'smooth',
    })
  }

  get currentLanguage() {
    return i18n.global.locale.value
  }

  get capitalCurrentLanguage() {
    return i18n.global.locale.value.toUpperCase()
  }
}
</script>

<style lang="sass" scoped>
.about-me
  display: flex
  flex-wrap: wrap
  align-items: center
  .text
    flex: 1
    margin-bottom: 40px
  .cv
    text-align: center
    flex: 1
    img
      max-width: 300px
</style>