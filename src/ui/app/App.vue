<template lang="pug">
language-selector
main
  RouterView
app-footer
</template>

<script lang="ts" setup>
import AppFooter from './layout/footer/footer.vue'
import LanguageSelector from '@/ui/components/langSelector/LangSelector.vue'
</script>