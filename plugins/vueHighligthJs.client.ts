import 'highlight.js/lib/common';
import 'highlight.js/styles/monokai-sublime.css'
import hljs from 'highlight.js/lib/core';
import typescript from 'highlight.js/lib/languages/typescript';
import hljsVuePlugin from "@highlightjs/vue-plugin";

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.use(hljsVuePlugin)

  hljs.registerLanguage('typescript', typescript);
})
