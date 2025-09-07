import {
  type Component,
  type DefineComponent,
  Fragment,
  type FunctionalComponent,
  Suspense,
  Teleport,
  type VNode,
  defineComponent,
  h,
  ref,
  resolveComponent,
} from 'vue'
import { describe, expectAssignable, expectType } from './utils'

describe('h inference w/ element', () => {
  
  h('div', { key: 1 })
  h('div', { key: 'foo' })
  
  h('div', { key: [] })
  
  h('div', { key: {} })
  
  h('div', { ref: 'foo' })
  h('div', { ref: ref(null) })
  h('div', { ref: _el => {} })
  
  h('div', { ref: [] })
  
  h('div', { ref: {} })
  
  h('div', { ref: 123 })
  
  const slots = { default: () => {} } 
  h('div', {}, slots)
  
  h('div', {
    onClick: e => {
      expectType<MouseEvent>(e)
    },
  })
  h('input', {
    onFocus(e) {
      expectType<FocusEvent>(e)
    },
  })
})

describe('h inference w/ Fragment', () => {
  
  h(Fragment, ['hello'])
  h(Fragment, { key: 123 }, ['hello'])
  
  h(Fragment, 'foo')
  
  h(Fragment, { key: 123 }, 'bar')
})

describe('h inference w/ Teleport', () => {
  h(Teleport, { to: '#foo' }, 'hello')
  h(Teleport, { to: '#foo' }, { default() {} })
  
  h(Teleport)
  
  h(Teleport, {})
  
  h(Teleport, { to: '#foo' })
})

describe('h inference w/ Suspense', () => {
  h(Suspense, { onRecede: () => {}, onResolve: () => {} }, 'hello')
  h(Suspense, 'foo')
  h(Suspense, () => 'foo')
  h(Suspense, null, {
    default: () => 'foo',
  })
  
  h(Suspense, { onResolve: 1 })
})

declare const fc: FunctionalComponent<
  {
    foo: string
    bar?: number
    onClick: (evt: MouseEvent) => void
  },
  ['click'],
  {
    default: () => VNode
    title: (scope: { id: number }) => VNode
  }
>
declare const vnode: VNode
describe('h inference w/ functional component', () => {
  const Func = (_props: { foo: string; bar?: number }) => ''
  h(Func, { foo: 'hello' })
  h(Func, { foo: 'hello', bar: 123 })
  
  h(Func, { foo: 123 })
  
  h(Func, {})
  
  h(Func, { bar: 123 })

  h(
    fc,
    { foo: 'hello', onClick: () => {} },
    {
      default: () => vnode,
      title: ({ id }: { id: number }) => vnode,
    },
  )
})

describe('h support w/ plain object component', () => {
  const Foo = {
    props: {
      foo: String,
    },
  }
  h(Foo, { foo: 'ok' })
  h(Foo, { foo: 'ok', class: 'extra' })
  
})

describe('h inference w/ defineComponent', () => {
  const Foo = defineComponent({
    props: {
      foo: String,
      bar: {
        type: Number,
        required: true,
      },
    },
  })

  h(Foo, { bar: 1 })
  h(Foo, { bar: 1, foo: 'ok' })
  
  h(Foo, { bar: 1, foo: 'ok', class: 'extra' })
  
  h(Foo, {})
  
  h(Foo, { foo: 'ok' })
  
  h(Foo, { bar: 1, foo: 1 })
})


































describe('h support for generic component type', () => {
  function foo(bar: Component) {
    h(bar)
    h(bar, 'hello')
    h(bar, { id: 'ok' }, 'hello')
  }
  foo({})
})


describe('describeComponent extends Component', () => {
  
  expectAssignable<Component>(
    defineComponent((_props: { foo?: string; bar: number }) => () => {}),
  )

  
  expectAssignable<Component>(defineComponent({}))

  
  expectAssignable<Component>(
    defineComponent({
      props: ['a', 'b'],
    }),
  )

  
  expectAssignable<Component>(
    defineComponent({
      props: {
        foo: String,
        bar: {
          type: Number,
          required: true,
        },
      },
    }),
  )
})


describe('component w/ props w/ default value', () => {
  const MyComponent = defineComponent({
    props: {
      message: {
        type: String,
        default: 'hello',
      },
    },
  })

  h(MyComponent, {})
})


describe('Boolean prop implicit false', () => {
  const MyComponent = defineComponent({
    props: {
      visible: Boolean,
    },
  })

  h(MyComponent, {})

  const RequiredComponent = defineComponent({
    props: {
      visible: {
        type: Boolean,
        required: true,
      },
    },
  })

  h(RequiredComponent, {
    visible: true,
  })
  
  h(RequiredComponent, {})
})


describe('resolveComponent should work', () => {
  h(resolveComponent('test'))
  h(resolveComponent('test'), {
    message: '1',
  })
})


describe('h should work with multiple types', () => {
  const serializers = {
    Paragraph: 'p',
    Component: {} as Component,
    DefineComponent: {} as DefineComponent,
  }

  const sampleComponent = serializers['' as keyof typeof serializers]

  h(sampleComponent)
  h(sampleComponent, {})
  h(sampleComponent, {}, [])
})
