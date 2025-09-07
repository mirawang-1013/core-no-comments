import { type DefineComponent, type Directive, defineComponent } from 'vue'
import { expectType } from './utils'

declare module 'vue' {
  interface ComponentCustomOptions {
    test?(n: number): void
  }

  interface GlobalDirectives {
    test: Directive
  }

  interface GlobalComponents {
    RouterView: DefineComponent<{}>
  }

  interface ComponentCustomProperties {
    state?: 'stopped' | 'running'
  }

  interface ComponentCustomProps {
    custom?: number
  }
}

export const Custom = defineComponent({
  props: {
    bar: String,
    baz: {
      type: Number,
      required: true,
    },
  },

  data: () => ({ counter: 0 }),

  test(n) {
    expectType<number>(n)
  },

  methods: {
    aMethod() {
      this.counter++
      this.state = 'running'
      this.$.appContext.config.globalProperties.state = 'running'

      
      this.notExisting
      
      this.state = 'not valid'
      
      this.$.appContext.config.globalProperties.state = 'not valid'
    },
  },
})

expectType<Directive>(Custom.directives!.test)
expectType<DefineComponent<{}>>(Custom.components!.RouterView)
expectType<JSX.Element>(<Custom baz={1} />)
expectType<JSX.Element>(<Custom custom={1} baz={1} />)
expectType<JSX.Element>(<Custom bar="bar" baz={1} />)
expectType<JSX.Element>(<Custom ref={''} bar="bar" baz={1} />)


expectType<JSX.Element>(<Custom />)

;<Custom bar="bar" />

;<Custom baz="baz" />

;<Custom baz={1} notExist={1} />

;<Custom baz={1} custom="custom" />
