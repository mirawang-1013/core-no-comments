

import { createCompatVue } from './createCompatVue'
import { type CompatVue, warn } from '@vue/runtime-core'

const Vue: CompatVue = createCompatVue()

Vue.compile = (() => {
  if (__DEV__) {
    warn(
      `Runtime compilation is not supported in this build of Vue.` +
        (__ESM_BUNDLER__
          ? ` Configure your bundler to alias "vue" to "@vue/compat/dist/vue.esm-bundler.js".`
          : __ESM_BROWSER__
            ? ` Use "vue.esm-browser.js" instead.`
            : __GLOBAL__
              ? ` Use "vue.global.js" instead.`
              : ``) ,
    )
  }
}) as any

export default Vue
