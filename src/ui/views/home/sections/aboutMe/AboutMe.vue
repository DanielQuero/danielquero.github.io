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
      div(v-html="$t('aboutMe.myDescription', { years: yearsOfExperience })")
      p
        | {{ $t('aboutMe.contactPhrase') }}
        a(@click="scrollToEndOfPage") {{ $t('aboutMe.contactMe') }}
        | .
    .cv
      a(class="link-to-cv" target="_blanc" :href="`/files/Daniel Quero CV (${capitalCurrentLanguage}).pdf`")
        img(:src="`/images/cv/DQ_cv_${currentLanguage}.webp`")
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { locale } = useI18n()

const scrollToEndOfPage = () => {
  window.scrollTo({
    top: document.body.scrollHeight,
    behavior: 'smooth',
  })
}

const yearsOfExperience = computed(() => {
  const start = new Date('2017-09-01')
  const now = new Date()
  let years = now.getFullYear() - start.getFullYear()
  const monthDiff = now.getMonth() - start.getMonth()
  if (monthDiff < 0 || (monthDiff === 0 && now.getDate() < start.getDate())) {
    years--
  }
  return years
})

const currentLanguage = computed(() => locale.value)
const capitalCurrentLanguage = computed(() => locale.value.toUpperCase())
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