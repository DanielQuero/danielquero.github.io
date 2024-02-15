<template lang="pug">
.lang-selector
  button(v-for="lang in languages" :key="lang.code" :lang="lang.code" @click="changeSelectedLang(lang.code)")
    img(:class="{selected: selectedLang == lang.code}" :src="lang.flagSrc" :alt="`${lang.name} Flag`")
</template>

<script lang="ts">
import { Vue, Component } from 'vue-facing-decorator'
import { i18n } from '@/application/i18n/index'

@Component
export default class LanguageSelector extends Vue {
  selectedLang = i18n.global.locale
  languages = [
    { code: 'es', name: 'Spain', flagSrc: '/images/flags/spain-circle.svg' },
    { code: 'en', name: 'UK', flagSrc: '/images/flags/uk-circle.svg' }
  ]

  changeSelectedLang(langCode: string) {
    i18n.global.locale.value = langCode
  }
}
</script>

<style lang="sass" scoped>
.lang-selector
  position: fixed
  right: 0px
  padding: 10px
  z-index: 100
  button
    border: none
    cursor: pointer
    background: none
    box-shadow: none
    padding: 0
    margin: 0
  img
    margin: 0px 2px
    cursor: pointer
    width: 40px
    opacity: 0.5
    &.selected
      opacity: 1
</style>
