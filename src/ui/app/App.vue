<template lang="pug">
language-selector
main
  RouterView
app-footer
</template>

<script lang="ts">
import { Component, Vue } from 'vue-facing-decorator'
import AppFooter from './layout/footer/footer.vue'
import LanguageSelector from '@/ui/components/langSelector/LangSelector.vue'

@Component({
	components: {
    LanguageSelector,
    AppFooter,
  },
})
export default class App extends Vue {
}
</script>