import {
  type Component,
  type ComponentOptions,
  type ComponentPublicInstance,
  type PropType,
  type SetupContext,
  type Slots,
  type SlotsType,
  type VNode,
  createApp,
  defineComponent,
  h,
  reactive,
  ref,
  withKeys,
  withModifiers,
} from 'vue'
import { type IsAny, type IsUnion, describe, expectType } from './utils'

describe('with object props', () => {
  interface ExpectedProps {
    a?: number | undefined
    aa: number
    aaa: number | null
    aaaa: number | undefined
    b: string
    e?: Function
    h: boolean
    j: undefined | (() => string | undefined)
    bb: string
    bbb: string
    bbbb: string | undefined
    bbbbb: string | undefined
    cc?: string[] | undefined
    dd: { n: 1 }
    ee?: () => string
    ff?: (a: number, b: string) => { a: boolean }
    ccc?: string[] | undefined
    ddd: string[]
    eee: () => { a: string }
    fff: (a: number, b: string) => { a: boolean }
    hhh: boolean
    ggg: 'foo' | 'bar'
    ffff: (a: number, b: string) => { a: boolean }
    iii?: (() => string) | (() => number)
    jjj: ((arg1: string) => string) | ((arg1: string, arg2: string) => string)
    kkk?: any
    validated?: string
    date?: Date
    l?: Date
    ll?: Date | number
    lll?: string | number
  }

  type GT = string & { __brand: unknown }

  const props = {
    a: Number,
    aa: {
      type: Number as PropType<number | undefined>,
      default: 1,
    },
    aaa: {
      type: Number as PropType<number | null>,
      default: 1,
    },
    aaaa: {
      type: Number as PropType<number | undefined>,
      
      required: true as const,
    },
    
    b: {
      type: String,
      required: true as true,
    },
    e: Function,
    h: Boolean,
    j: Function as PropType<undefined | (() => string | undefined)>,
    
    bb: {
      default: 'hello',
    },
    bbb: {
      
      
      default: (props: any) => (props.bb as string) || 'foo',
    },
    bbbb: {
      type: String,
      default: undefined,
    },
    bbbbb: {
      type: String,
      default: () => undefined,
    },
    
    cc: Array as PropType<string[]>,
    
    dd: {
      type: Object as PropType<{ n: 1 }>,
      required: true as true,
    },
    
    ee: Function as PropType<() => string>,
    
    ff: Function as PropType<(a: number, b: string) => { a: boolean }>,
    
    ccc: Array as () => string[],
    
    ddd: {
      type: Array as () => string[],
      required: true as true,
    },
    
    eee: {
      type: Function as PropType<() => { a: string }>,
      required: true as true,
    },
    
    fff: {
      type: Function as PropType<(a: number, b: string) => { a: boolean }>,
      required: true as true,
    },
    hhh: {
      type: Boolean,
      required: true as true,
    },
    
    ggg: {
      type: String as PropType<'foo' | 'bar'>,
      default: 'foo',
    },
    
    ffff: {
      type: Function as PropType<(a: number, b: string) => { a: boolean }>,
      default: (a: number, b: string) => ({ a: a > +b }),
    },
    
    iii: Function as PropType<(() => string) | (() => number)>,
    
    jjj: {
      type: Function as PropType<
        ((arg1: string) => string) | ((arg1: string, arg2: string) => string)
      >,
      required: true as true,
    },
    kkk: null,
    validated: {
      type: String,
      
      validator: (val: unknown) => val !== '',
    },
    date: Date,
    l: [Date],
    ll: [Date, Number],
    lll: [String, Number],
  }

  const MyComponent = defineComponent({
    props,
    setup(props) {
      
      expectType<ExpectedProps['a']>(props.a)
      expectType<ExpectedProps['aa']>(props.aa)
      expectType<ExpectedProps['aaa']>(props.aaa)

      
      expectType<number>(props.aaaa)
      expectType<ExpectedProps['aaaa']>(props.aaaa)

      expectType<ExpectedProps['b']>(props.b)
      expectType<ExpectedProps['e']>(props.e)
      expectType<ExpectedProps['h']>(props.h)
      expectType<ExpectedProps['j']>(props.j)
      expectType<ExpectedProps['bb']>(props.bb)
      expectType<ExpectedProps['bbb']>(props.bbb)
      expectType<ExpectedProps['bbbb']>(props.bbbb)
      expectType<ExpectedProps['bbbbb']>(props.bbbbb)
      expectType<ExpectedProps['cc']>(props.cc)
      expectType<ExpectedProps['dd']>(props.dd)
      expectType<ExpectedProps['ee']>(props.ee)
      expectType<ExpectedProps['ff']>(props.ff)
      expectType<ExpectedProps['ccc']>(props.ccc)
      expectType<ExpectedProps['ddd']>(props.ddd)
      expectType<ExpectedProps['eee']>(props.eee)
      expectType<ExpectedProps['fff']>(props.fff)
      expectType<ExpectedProps['hhh']>(props.hhh)
      expectType<ExpectedProps['ggg']>(props.ggg)
      expectType<ExpectedProps['ffff']>(props.ffff)
      if (typeof props.iii !== 'function') {
        expectType<undefined>(props.iii)
      }
      expectType<ExpectedProps['iii']>(props.iii)
      expectType<IsUnion<typeof props.jjj>>(true)
      expectType<ExpectedProps['jjj']>(props.jjj)
      expectType<ExpectedProps['kkk']>(props.kkk)
      expectType<ExpectedProps['validated']>(props.validated)
      expectType<ExpectedProps['date']>(props.date)
      expectType<ExpectedProps['l']>(props.l)
      expectType<ExpectedProps['ll']>(props.ll)
      expectType<ExpectedProps['lll']>(props.lll)

      
      props.a = 1

      
      return {
        c: ref(1),
        d: {
          e: ref('hi'),
        },
        f: reactive({
          g: ref('hello' as GT),
        }),
      }
    },
    provide() {
      return {}
    },
    render() {
      const props = this.$props
      expectType<ExpectedProps['a']>(props.a)
      expectType<ExpectedProps['aa']>(props.aa)
      expectType<ExpectedProps['aaa']>(props.aaa)
      expectType<ExpectedProps['b']>(props.b)
      expectType<ExpectedProps['e']>(props.e)
      expectType<ExpectedProps['h']>(props.h)
      expectType<ExpectedProps['bb']>(props.bb)
      expectType<ExpectedProps['cc']>(props.cc)
      expectType<ExpectedProps['dd']>(props.dd)
      expectType<ExpectedProps['ee']>(props.ee)
      expectType<ExpectedProps['ff']>(props.ff)
      expectType<ExpectedProps['ccc']>(props.ccc)
      expectType<ExpectedProps['ddd']>(props.ddd)
      expectType<ExpectedProps['eee']>(props.eee)
      expectType<ExpectedProps['fff']>(props.fff)
      expectType<ExpectedProps['hhh']>(props.hhh)
      expectType<ExpectedProps['ggg']>(props.ggg)
      if (typeof props.iii !== 'function') {
        expectType<undefined>(props.iii)
      }
      expectType<ExpectedProps['iii']>(props.iii)
      expectType<IsUnion<typeof props.jjj>>(true)
      expectType<ExpectedProps['jjj']>(props.jjj)
      expectType<ExpectedProps['kkk']>(props.kkk)

      
      props.a = 1

      
      expectType<ExpectedProps['a']>(this.a)
      expectType<ExpectedProps['aa']>(this.aa)
      expectType<ExpectedProps['aaa']>(this.aaa)
      expectType<ExpectedProps['b']>(this.b)
      expectType<ExpectedProps['e']>(this.e)
      expectType<ExpectedProps['h']>(this.h)
      expectType<ExpectedProps['bb']>(this.bb)
      expectType<ExpectedProps['cc']>(this.cc)
      expectType<ExpectedProps['dd']>(this.dd)
      expectType<ExpectedProps['ee']>(this.ee)
      expectType<ExpectedProps['ff']>(this.ff)
      expectType<ExpectedProps['ccc']>(this.ccc)
      expectType<ExpectedProps['ddd']>(this.ddd)
      expectType<ExpectedProps['eee']>(this.eee)
      expectType<ExpectedProps['fff']>(this.fff)
      expectType<ExpectedProps['hhh']>(this.hhh)
      expectType<ExpectedProps['ggg']>(this.ggg)
      if (typeof this.iii !== 'function') {
        expectType<undefined>(this.iii)
      }
      expectType<ExpectedProps['iii']>(this.iii)
      const { jjj } = this
      expectType<IsUnion<typeof jjj>>(true)
      expectType<ExpectedProps['jjj']>(this.jjj)
      expectType<ExpectedProps['kkk']>(this.kkk)

      
      this.a = 1

      
      expectType<number>(this.c)
      expectType<string>(this.d.e.value)
      expectType<GT>(this.f.g)

      
      this.c = 2

      return null
    },
  })

  expectType<Component>(MyComponent)

  
  expectType<JSX.Element>(
    <MyComponent
      a={1}
      aaaa={1}
      b="b"
      bb="bb"
      e={() => {}}
      cc={['cc']}
      dd={{ n: 1 }}
      ee={() => 'ee'}
      ccc={['ccc']}
      ddd={['ddd']}
      eee={() => ({ a: 'eee' })}
      fff={(a, b) => ({ a: a > +b })}
      hhh={false}
      ggg="foo"
      jjj={() => ''}
      
      class="bar"
      style={{ color: 'red' }}
      
      key={'foo'}
      
      ref={'foo'}
      ref_for={true}
    />,
  )

  expectType<Component>(
    <MyComponent
      aaaa={1}
      b="b"
      dd={{ n: 1 }}
      ddd={['ddd']}
      eee={() => ({ a: 'eee' })}
      fff={(a, b) => ({ a: a > +b })}
      hhh={false}
      jjj={() => ''}
    />,
  )

  
  let c = <MyComponent />
  
  c = <MyComponent a={'wrong type'} b="foo" dd={{ n: 1 }} ddd={['foo']} />
  
  c = <MyComponent ggg="baz" />

  
  ;<MyComponent b="foo" dd={{ n: 'string' }} ddd={['foo']} />

  
  defineComponent({
    props: {
      myProp: {
        type: Number,
        validator(val: unknown): boolean {
          
          return val !== this.otherProp
        },
        default(): number {
          
          return this.otherProp + 1
        },
      },
      otherProp: {
        type: Number,
        required: true,
      },
    },
  })
})

describe('type inference w/ optional props declaration', () => {
  const MyComponent = defineComponent<{ a: string[]; msg: string }>({
    setup(props) {
      expectType<string>(props.msg)
      expectType<string[]>(props.a)
      return {
        b: 1,
      }
    },
  })

  expectType<JSX.Element>(<MyComponent msg="1" a={['1']} />)
  
  ;<MyComponent />
  
  ;<MyComponent msg="1" />
})

describe('type inference w/ direct setup function', () => {
  const MyComponent = defineComponent((_props: { msg: string }) => () => {})
  expectType<JSX.Element>(<MyComponent msg="foo" />)
  
  ;<MyComponent />
  
  ;<MyComponent msg={1} />
})

describe('type inference w/ array props declaration', () => {
  const MyComponent = defineComponent({
    props: ['a', 'b'],
    setup(props) {
      
      props.a = 1
      expectType<any>(props.a)
      expectType<any>(props.b)
      return {
        c: 1,
      }
    },
    render() {
      expectType<any>(this.$props.a)
      expectType<any>(this.$props.b)
      
      this.$props.a = 1
      expectType<any>(this.a)
      expectType<any>(this.b)
      expectType<number>(this.c)
    },
  })
  expectType<JSX.Element>(<MyComponent a={[1, 2]} b="b" />)
  
  ;<MyComponent other="other" />
})

describe('type inference w/ options API', () => {
  defineComponent({
    props: { a: Number },
    setup() {
      return {
        b: 123,
      }
    },
    data() {
      
      
      expectType<number | undefined>(this.a)
      return {
        c: this.a || 123,
        someRef: ref(0),
      }
    },
    computed: {
      d() {
        expectType<number>(this.b)
        return this.b + 1
      },
      e: {
        get() {
          expectType<number>(this.b)
          expectType<number>(this.d)

          return this.b + this.d
        },
        set(v: number) {
          expectType<number>(this.b)
          expectType<number>(this.d)
          expectType<number>(v)
        },
      },
    },
    watch: {
      a() {
        expectType<number>(this.b)
        this.b + 1
      },
    },
    created() {
      
      expectType<number | undefined>(this.a)
      
      expectType<number>(this.b)
      
      expectType<number>(this.c)
      
      expectType<number>(this.d)
      
      expectType<number>(this.e)
      expectType<number>(this.someRef)
    },
    methods: {
      doSomething() {
        
        expectType<number | undefined>(this.a)
        
        expectType<number>(this.b)
        
        expectType<number>(this.c)
        
        expectType<number>(this.d)
        
        expectType<number>(this.e)
      },
      returnSomething() {
        return this.a
      },
    },
    render() {
      
      expectType<number | undefined>(this.a)
      
      expectType<number>(this.b)
      
      expectType<number>(this.c)
      
      expectType<number>(this.d)
      
      expectType<number>(this.e)
      
      expectType<() => number | undefined>(this.returnSomething)
    },
  })
})


describe('type inference w/ empty prop object', () => {
  const MyComponent = defineComponent({
    props: {},
    setup(props) {
      return {}
    },
    render() {},
  })
  expectType<JSX.Element>(<MyComponent />)
  
  expectType<JSX.Element>(<MyComponent class={'foo'} />)
  
  expectType<JSX.Element>(<MyComponent custom={1} />)
  
  expectType<JSX.Element>(<MyComponent key="1" />)
  
  expectError(<MyComponent other="other" />)
})

describe('with mixins', () => {
  const MixinA = defineComponent({
    emits: ['bar'],
    props: {
      aP1: {
        type: String,
        default: 'aP1',
      },
      aP2: Boolean,
    },
    data() {
      return {
        a: 1,
      }
    },
  })
  const MixinB = defineComponent({
    props: ['bP1', 'bP2'],
    data() {
      return {
        b: 2,
      }
    },
  })
  const MixinC = defineComponent({
    data() {
      return {
        c: 3,
      }
    },
  })
  const MixinD = defineComponent({
    mixins: [MixinA],
    data() {
      
      expectError<number>(this.dC1)
      
      expectError<string>(this.dC2)

      return {
        d: 4,
      }
    },
    setup(props) {
      expectType<string>(props.aP1)
    },
    computed: {
      dC1() {
        return this.d + this.a
      },
      dC2() {
        return this.aP1 + 'dC2'
      },
    },
  })
  const MyComponent = defineComponent({
    mixins: [MixinA, MixinB, MixinC, MixinD],
    emits: ['click'],
    props: {
      
      z: {
        type: String,
        required: true,
      },
    },

    data(vm) {
      expectType<number>(vm.a)
      expectType<number>(vm.b)
      expectType<number>(vm.c)
      expectType<number>(vm.d)

      
      expectType<number>(this.a)
      expectType<string>(this.aP1)
      expectType<boolean | undefined>(this.aP2)
      expectType<number>(this.b)
      expectType<any>(this.bP1)
      expectType<number>(this.c)
      expectType<number>(this.d)

      return {}
    },

    setup(props) {
      expectType<string>(props.z)
      
      expectType<((...args: any[]) => any) | undefined>(props.onClick)
      
      expectType<((...args: any[]) => any) | undefined>(props.onBar)
      expectType<string>(props.aP1)
      expectType<boolean | undefined>(props.aP2)
      expectType<any>(props.bP1)
      expectType<any>(props.bP2)
      expectType<string>(props.z)
    },
    render() {
      const props = this.$props
      
      expectType<((...args: any[]) => any) | undefined>(props.onClick)
      
      expectType<((...args: any[]) => any) | undefined>(props.onBar)
      expectType<string>(props.aP1)
      expectType<boolean | undefined>(props.aP2)
      expectType<any>(props.bP1)
      expectType<any>(props.bP2)
      expectType<string>(props.z)

      const data = this.$data
      expectType<number>(data.a)
      expectType<number>(data.b)
      expectType<number>(data.c)
      expectType<number>(data.d)

      
      expectType<number>(this.a)
      expectType<string>(this.aP1)
      expectType<boolean | undefined>(this.aP2)
      expectType<number>(this.b)
      expectType<any>(this.bP1)
      expectType<number>(this.c)
      expectType<number>(this.d)
      expectType<number>(this.dC1)
      expectType<string>(this.dC2)

      
      
      this.aP1 = 'new'
      
      this.z = 1

      
      
      this.bP1 = 1

      
      
      this.c = '1'

      
      this.d = 5

      return null
    },
  })

  
  expectType<JSX.Element>(
    <MyComponent aP1={'aP'} aP2 bP1={1} bP2={[1, 2]} z={'z'} />,
  )

  
  
  ;<MyComponent />

  
  
  ;<MyComponent aP1="ap" aP2={'wrong type'} bP1="b" z={'z'} />
  
  ;<MyComponent aP1={1} bP2={[1]} />
})

describe('with extends', () => {
  const Base = defineComponent({
    props: {
      aP1: Boolean,
      aP2: {
        type: Number,
        default: 2,
      },
    },
    data() {
      return {
        a: 1,
      }
    },
    computed: {
      c(): number {
        return this.aP2 + this.a
      },
    },
  })
  const MyComponent = defineComponent({
    extends: Base,
    props: {
      
      z: {
        type: String,
        required: true,
      },
    },
    render() {
      const props = this.$props
      
      expectType<boolean | undefined>(props.aP1)
      expectType<number>(props.aP2)
      expectType<string>(props.z)

      const data = this.$data
      expectType<number>(data.a)

      
      expectType<number>(this.a)
      expectType<boolean | undefined>(this.aP1)
      expectType<number>(this.aP2)

      
      this.a = 5

      return null
    },
  })

  
  expectType<JSX.Element>(<MyComponent aP2={3} aP1 z={'z'} />)

  
  
  ;<MyComponent />

  
  
  ;<MyComponent aP2={'wrong type'} z={'z'} />
  
  ;<MyComponent aP1={3} />
})

describe('extends with mixins', () => {
  const Mixin = defineComponent({
    emits: ['bar'],
    props: {
      mP1: {
        type: String,
        default: 'mP1',
      },
      mP2: Boolean,
      mP3: {
        type: Boolean,
        required: true,
      },
    },
    data() {
      return {
        a: 1,
      }
    },
  })
  const Base = defineComponent({
    emits: ['foo'],
    props: {
      p1: Boolean,
      p2: {
        type: Number,
        default: 2,
      },
      p3: {
        type: Boolean,
        required: true,
      },
    },
    data() {
      return {
        b: 2,
      }
    },
    computed: {
      c(): number {
        return this.p2 + this.b
      },
    },
  })
  const MyComponent = defineComponent({
    extends: Base,
    mixins: [Mixin],
    emits: ['click'],
    props: {
      
      z: {
        type: String,
        required: true,
      },
    },
    render() {
      const props = this.$props
      
      expectType<((...args: any[]) => any) | undefined>(props.onClick)
      
      expectType<((...args: any[]) => any) | undefined>(props.onBar)
      
      expectType<((...args: any[]) => any) | undefined>(props.onFoo)
      expectType<boolean | undefined>(props.p1)
      expectType<number>(props.p2)
      expectType<string>(props.z)
      expectType<string>(props.mP1)
      expectType<boolean | undefined>(props.mP2)

      const data = this.$data
      expectType<number>(data.a)
      expectType<number>(data.b)

      
      expectType<number>(this.a)
      expectType<number>(this.b)
      expectType<boolean | undefined>(this.p1)
      expectType<number>(this.p2)
      expectType<string>(this.mP1)
      expectType<boolean | undefined>(this.mP2)

      
      this.a = 5

      return null
    },
  })

  
  expectType<JSX.Element>(<MyComponent mP1="p1" mP2 mP3 p1 p2={1} p3 z={'z'} />)

  
  expectType<JSX.Element>(<MyComponent mP3 p3 z={'z'} />)

  
  
  ;<MyComponent mP3 p3  />
  
  
  ;<MyComponent  p3 z="z" />
  
  
  ;<MyComponent mP3  z="z" />

  
  
  ;<MyComponent p2={'wrong type'} z={'z'} />
  
  ;<MyComponent mP1={3} />

  
  const CompWithD = defineComponent({
    data() {
      return { foo: 1 }
    },
  })
  const CompWithC = defineComponent({
    computed: {
      foo() {
        return 1
      },
    },
  })
  const CompWithM = defineComponent({ methods: { foo() {} } })
  const CompEmpty = defineComponent({})

  defineComponent({
    mixins: [CompWithD, CompEmpty],
    mounted() {
      expectType<number>(this.foo)
    },
  })
  defineComponent({
    mixins: [CompWithC, CompEmpty],
    mounted() {
      expectType<number>(this.foo)
    },
  })
  defineComponent({
    mixins: [CompWithM, CompEmpty],
    mounted() {
      expectType<() => void>(this.foo)
    },
  })
})

describe('compatibility w/ createApp', () => {
  const comp = defineComponent({})
  createApp(comp).mount('#hello')

  const comp2 = defineComponent({
    props: { foo: String },
  })
  createApp(comp2).mount('#hello')

  const comp3 = defineComponent({
    setup() {
      return {
        a: 1,
      }
    },
  })
  createApp(comp3).mount('#hello')
})

describe('defineComponent', () => {
  describe('should accept components defined with defineComponent', () => {
    const comp = defineComponent({})
    defineComponent({
      components: { comp },
    })
  })

  describe('should accept class components with receiving constructor arguments', () => {
    class Comp {
      static __vccOpts = {}
      constructor(_props: { foo: string }) {}
    }
    defineComponent({
      components: { Comp },
    })
  })
})

describe('emits', () => {
  
  
  

  
  
  
  

  
  defineComponent({
    emits: {
      click: (n: number) => typeof n === 'number',
      input: (b: string) => b.length > 1,
      Focus: (f: boolean) => !!f,
    },
    setup(props, { emit }) {
      expectType<((n: number) => boolean) | undefined>(props.onClick)
      expectType<((b: string) => boolean) | undefined>(props.onInput)
      expectType<((f: boolean) => boolean) | undefined>(props.onFocus)
      emit('click', 1)
      emit('input', 'foo')
      emit('Focus', true)
      
      emit('nope')
      
      emit('click')
      
      emit('click', 'foo')
      
      emit('input')
      
      emit('input', 1)
      
      emit('focus')
      
      emit('focus', true)
    },
    created() {
      this.$emit('click', 1)
      this.$emit('input', 'foo')
      
      this.$emit('nope')
      
      this.$emit('click')
      
      this.$emit('click', 'foo')
      
      this.$emit('input')
      
      this.$emit('input', 1)
      
      this.$emit('focus')
      
      this.$emit('focus', true)
    },
    mounted() {
      
      this.$nextTick(function () {
        

        this.$emit('click', 1)
        this.$emit('input', 'foo')
        
        this.$emit('nope')
        
        this.$emit('click')
        
        this.$emit('click', 'foo')
        
        this.$emit('input')
        
        this.$emit('input', 1)
        
        this.$emit('focus')
        
        this.$emit('focus', true)
      })
    },
  })

  
  defineComponent({
    emits: ['foo', 'bar'],
    setup(props, { emit }) {
      expectType<((...args: any[]) => any) | undefined>(props.onFoo)
      expectType<((...args: any[]) => any) | undefined>(props.onBar)
      emit('foo')
      emit('foo', 123)
      emit('bar')
      
      emit('nope')
    },
    created() {
      this.$emit('foo')
      this.$emit('foo', 123)
      this.$emit('bar')
      
      this.$emit('nope')
    },
  })

  
  const Component = defineComponent({
    emits: {
      click: (n: number) => typeof n === 'number',
    },
    setup(props, { emit }) {
      expectType<((n: number) => any) | undefined>(props.onClick)
      emit('click', 1)
      
      emit('click')
      
      emit('click', 'foo')
    },
  })

  defineComponent({
    render() {
      return (
        <Component
          onClick={(n: number) => {
            return n + 1
          }}
        />
      )
    },
  })

  
  const Hello = defineComponent({
    name: 'HelloWorld',
    inheritAttrs: false,
    props: { foo: String },
    emits: {
      customClick: (args: string) => typeof args === 'string',
    },
    setup(props: { foo?: string }) {},
  })
  ;<Hello onCustomClick={() => {}} />

  
  defineComponent({
    setup(props, { emit }) {
      emit('test', 1)
      emit('test')
    },
  })

  
  const instance = {} as ComponentPublicInstance
  instance.$emit('test', 1)
  instance.$emit('test')

  
  defineComponent({
    props: ['bar'],
    emits: {
      foo(): boolean {
        
        return this.bar === 3
      },
    },
  })
})

describe('inject', () => {
  
  defineComponent({
    props: {
      a: String,
    },
    inject: {
      foo: 'foo',
      bar: 'bar',
    },
    created() {
      expectType<unknown>(this.foo)
      expectType<unknown>(this.bar)
      
      this.foobar = 1
    },
  })

  
  defineComponent({
    props: ['a', 'b'],
    inject: ['foo', 'bar'],
    created() {
      expectType<unknown>(this.foo)
      expectType<unknown>(this.bar)
      
      this.foobar = 1
    },
  })

  
  defineComponent({
    inject: {
      foo: {
        from: 'pfoo',
        default: 'foo',
      },
      bar: {
        from: 'pbar',
        default: 'bar',
      },
    },
    created() {
      expectType<unknown>(this.foo)
      expectType<unknown>(this.bar)
      
      this.foobar = 1
    },
  })

  
  defineComponent({
    props: ['a', 'b'],
    created() {
      
      this.foo = 1
      
      this.bar = 1
    },
  })
})

describe('componentOptions setup should be `SetupContext`', () => {
  expectType<ComponentOptions['setup']>(
    {} as (props: Record<string, any>, ctx: SetupContext) => any,
  )
})

describe('extract instance type', () => {
  const Base = defineComponent({
    props: {
      baseA: {
        type: Number,
        default: 1,
      },
    },
  })
  const MixinA = defineComponent({
    props: {
      mA: {
        type: String,
        default: '',
      },
    },
  })
  const CompA = defineComponent({
    extends: Base,
    mixins: [MixinA],
    props: {
      a: {
        type: Boolean,
        default: false,
      },
      b: {
        type: String,
        required: true,
      },
      c: Number,
    },
  })

  const compA = {} as InstanceType<typeof CompA>

  expectType<boolean>(compA.a)
  expectType<string>(compA.b)
  expectType<number | undefined>(compA.c)
  
  expectType<string>(compA.mA)
  
  expectType<number>(compA.baseA)

  
  compA.a = true
  
  compA.b = 'foo'
  
  compA.c = 1
  
  compA.mA = 'foo'
  
  compA.baseA = 1
})

describe('async setup', () => {
  type GT = string & { __brand: unknown }
  const Comp = defineComponent({
    async setup() {
      
      return {
        a: ref(1),
        b: {
          c: ref('hi'),
        },
        d: reactive({
          e: ref('hello' as GT),
        }),
      }
    },
    render() {
      
      expectType<number>(this.a)
      expectType<string>(this.b.c.value)
      expectType<GT>(this.d.e)

      
      this.a = 2
    },
  })

  const vm = {} as InstanceType<typeof Comp>
  
  expectType<number>(vm.a)
  expectType<string>(vm.b.c.value)
  expectType<GT>(vm.d.e)

  
  vm.a = 2
})


describe('DefineComponent should infer correct types when assigning to Component', () => {
  let component: Component
  component = defineComponent({
    setup(_, { attrs, slots }) {
      
      expectType<[]>(attrs)
      
      expectType<[]>(slots)
    },
  })
  expectType<Component>(component)
})


describe('should allow to assign props', () => {
  const Child = defineComponent({
    props: {
      bar: String,
    },
  })

  const Parent = defineComponent({
    props: {
      ...Child.props,
      foo: String,
    },
  })

  const child = new Child()
  expectType<JSX.Element>(<Parent {...child.$props} />)
})


describe('prop starting with `on*` is broken', () => {
  defineComponent({
    props: {
      onX: {
        type: Function as PropType<(a: 1) => void>,
        required: true,
      },
    },
    setup(props) {
      expectType<(a: 1) => void>(props.onX)
      props.onX(1)
    },
  })

  defineComponent({
    props: {
      onX: {
        type: Function as PropType<(a: 1) => void>,
        required: true,
      },
    },
    emits: {
      test: (a: 1) => true,
    },
    setup(props) {
      expectType<(a: 1) => void>(props.onX)
      expectType<undefined | ((a: 1) => any)>(props.onTest)
    },
  })
})

describe('function syntax w/ generics', () => {
  const Comp = defineComponent(
    
    
    <T extends string | number>(props: { msg: T; list: T[] }) => {
      
      const count = ref(0)

      return () => (
        
        <div>
          {props.msg} {count.value}
        </div>
      )
    },
  )

  expectType<JSX.Element>(<Comp msg="fse" list={['foo']} />)
  expectType<JSX.Element>(<Comp msg={123} list={[123]} />)

  expectType<JSX.Element>(
    
    <Comp msg={123} />,
  )

  expectType<JSX.Element>(
    
    <Comp msg="fse" list={[123]} />,
  )
  expectType<JSX.Element>(
    
    <Comp msg={123} list={['123']} />,
  )
})

describe('function syntax w/ emits', () => {
  const Foo = defineComponent(
    (props: { msg: string }, ctx) => {
      ctx.emit('foo')
      
      ctx.emit('bar')
      return () => {}
    },
    {
      emits: ['foo'],
    },
  )
  expectType<JSX.Element>(<Foo msg="hi" onFoo={() => {}} />)
  
  expectType<JSX.Element>(<Foo msg="hi" onBar={() => {}} />)

  defineComponent(
    (props: { msg: string }, ctx) => {
      ctx.emit('foo', 'hi')
      
      ctx.emit('foo')
      
      ctx.emit('bar')
      return () => {}
    },
    {
      emits: {
        foo: (a: string) => true,
      },
    },
  )
})

describe('function syntax w/ runtime props', () => {
  
  
  defineComponent(
    (_props: { msg: string }) => {
      return () => {}
    },
    {
      props: ['msg'],
    },
  )

  defineComponent(
    <T extends string>(_props: { msg: T }) => {
      return () => {}
    },
    {
      props: ['msg'],
    },
  )

  defineComponent(
    <T extends string>(_props: { msg: T }) => {
      return () => {}
    },
    {
      props: {
        msg: String,
      },
    },
  )

  
  defineComponent(
    (_props: { msg: string }) => {
      return () => {}
    },
    {
      props: ['bar'],
    },
  )

  defineComponent(
    (_props: { msg: string }) => {
      return () => {}
    },
    {
      props: {
        
        msg: Number,
      },
    },
  )

  
  defineComponent(
    (_props: { msg: string }, ctx) => {
      return () => {}
    },
    {
      props: {
        msg: String,
        bar: String,
      },
    },
  )
})


export default {
  
  a: defineComponent(_ => () => h('div')),
  
  b: defineComponent({
    data() {
      return {}
    },
  }),
  c: defineComponent({
    props: ['a'],
  }),
  d: defineComponent({
    props: {
      a: Number,
    },
  }),
}

describe('slots', () => {
  const comp1 = defineComponent({
    slots: Object as SlotsType<{
      default: { foo: string; bar: number }
      optional?: { data: string }
      undefinedScope: undefined | { data: string }
      optionalUndefinedScope?: undefined | { data: string }
    }>,
    setup(props, { slots }) {
      expectType<(scope: { foo: string; bar: number }) => VNode[]>(
        slots.default,
      )
      expectType<((scope: { data: string }) => VNode[]) | undefined>(
        slots.optional,
      )

      slots.default({ foo: 'foo', bar: 1 })

      
      slots.optional({ data: 'foo' })
      slots.optional?.({ data: 'foo' })

      expectType<{
        (): VNode[]
        (scope: undefined | { data: string }): VNode[]
      }>(slots.undefinedScope)

      expectType<
        | { (): VNode[]; (scope: undefined | { data: string }): VNode[] }
        | undefined
      >(slots.optionalUndefinedScope)

      slots.default({ foo: 'foo', bar: 1 })
      
      slots.optional({ data: 'foo' })
      slots.optional?.({ data: 'foo' })
      slots.undefinedScope()
      slots.undefinedScope(undefined)
      
      slots.undefinedScope('foo')

      slots.optionalUndefinedScope?.()
      slots.optionalUndefinedScope?.(undefined)
      slots.optionalUndefinedScope?.({ data: 'foo' })
      
      slots.optionalUndefinedScope()
      
      slots.optionalUndefinedScope?.('foo')

      expectType<typeof slots | undefined>(new comp1().$slots)
    },
  })

  const comp2 = defineComponent({
    setup(props, { slots }) {
      
      expectType<Slots>(slots)
      expectType<((...args: any[]) => VNode[]) | undefined>(slots.default)
    },
  })
  expectType<Slots | undefined>(new comp2().$slots)
})


describe('should work when props type is incompatible with setup returned type ', () => {
  type SizeType = 'small' | 'big'
  const Comp = defineComponent({
    props: {
      size: {
        type: String as PropType<SizeType>,
        required: true,
      },
    },
    setup(props) {
      expectType<SizeType>(props.size)
      return {
        size: 1,
      }
    },
  })
  type CompInstance = InstanceType<typeof Comp>

  const CompA = {} as CompInstance
  expectType<ComponentPublicInstance>(CompA)
  expectType<number>(CompA.size)
  expectType<SizeType>(CompA.$props.size)
})

describe('withKeys and withModifiers as pro', () => {
  const onKeydown = withKeys(e => {}, [''])
  const onClick = withModifiers(e => {}, [])
  ;<input onKeydown={onKeydown} onClick={onClick} />
})


describe('expose component types', () => {
  const child = defineComponent({
    props: {
      a: String,
    },
  })

  const parent = defineComponent({
    components: {
      child,
      child2: {
        template: `<div></div>`,
      },
    },
  })

  expectType<typeof child>(parent.components!.child)
  expectType<Component>(parent.components!.child2)

  
  expectType<Readonly<KeepAliveProps>>(
    new parent.components!.KeepAlive().$props,
  )
  expectType<Readonly<KeepAliveProps>>(new child.components!.KeepAlive().$props)

  
  expectType<Readonly<TransitionProps>>(
    new parent.components!.Transition().$props,
  )
  expectType<Readonly<TransitionProps>>(
    new child.components!.Transition().$props,
  )
})

describe('directive typing', () => {
  const customDirective: Directive = {
    created(_) {},
  }

  const comp = defineComponent({
    props: {
      a: String,
    },
    directives: {
      customDirective,
      localDirective: {
        created(_, { arg }) {
          expectType<string | undefined>(arg)
        },
      },
    },
  })

  expectType<typeof customDirective>(comp.directives!.customDirective)
  expectType<Directive>(comp.directives!.localDirective)

  
  expectType<typeof vShow>(comp.directives!.vShow)
})

describe('expose typing', () => {
  const Comp = defineComponent({
    expose: ['a', 'b'],
    props: {
      some: String,
    },
    data() {
      return { a: 1, b: '2', c: 1 }
    },
  })

  expectType<Array<'a' | 'b'>>(Comp.expose!)

  const vm = new Comp()
  
  vm.$props

  expectType<number>(vm.a)
  expectType<string>(vm.b)

  
  vm.c
})

import type {
  AllowedComponentProps,
  ComponentCustomProps,
  ComponentInstance,
  ComponentOptionsMixin,
  DefineComponent,
  Directive,
  EmitsOptions,
  ExtractPropTypes,
  KeepAliveProps,
  TransitionProps,
  VNodeProps,
  vShow,
} from 'vue'



declare const MyButton: DefineComponent<
  {},
  () => JSX.Element,
  {},
  {},
  {},
  ComponentOptionsMixin,
  ComponentOptionsMixin,
  EmitsOptions,
  string,
  VNodeProps & AllowedComponentProps & ComponentCustomProps,
  Readonly<ExtractPropTypes<{}>>,
  {},
  {}
>
;<MyButton class="x" />

describe('__typeProps backdoor for union type for conditional props', () => {
  interface CommonProps {
    size?: 'xl' | 'l' | 'm' | 's' | 'xs'
  }

  type ConditionalProps =
    | {
        color?: 'normal' | 'primary' | 'secondary'
        appearance?: 'normal' | 'outline' | 'text'
      }
    | {
        color: 'white'
        appearance: 'outline'
      }

  type Props = CommonProps & ConditionalProps

  const Comp = defineComponent({
    __typeProps: {} as Props,
  })
  
  ;<Comp color="white" />
  
  ;<Comp color="white" appearance="normal" />
  ;<Comp color="white" appearance="outline" />

  const c = new Comp()

  
  c.$props = { color: 'white' }
  
  c.$props = { color: 'white', appearance: 'text' }
  c.$props = { color: 'white', appearance: 'outline' }
})

describe('__typeEmits backdoor, 3.3+ object syntax', () => {
  type Emits = {
    change: [id: number]
    update: [value: string]
  }

  const Comp = defineComponent({
    __typeEmits: {} as Emits,
    mounted() {
      this.$props.onChange?.(123)
      
      this.$props.onChange?.('123')
      this.$props.onUpdate?.('foo')
      
      this.$props.onUpdate?.(123)

      
      this.$emit('foo')

      this.$emit('change', 123)
      
      this.$emit('change', '123')

      this.$emit('update', 'test')
      
      this.$emit('update', 123)
    },
  })

  ;<Comp onChange={id => id.toFixed(2)} />
  ;<Comp onUpdate={id => id.toUpperCase()} />
  
  ;<Comp onChange={id => id.slice(1)} />
  
  ;<Comp onUpdate={id => id.toFixed(2)} />

  const c = new Comp()
  
  c.$emit('foo')

  c.$emit('change', 123)
  
  c.$emit('change', '123')

  c.$emit('update', 'test')
  
  c.$emit('update', 123)
})

describe('__typeEmits backdoor, call signature syntax', () => {
  type Emits = {
    (e: 'change', id: number): void
    (e: 'update', value: string): void
  }

  const Comp = defineComponent({
    __typeEmits: {} as Emits,
    mounted() {
      this.$props.onChange?.(123)
      
      this.$props.onChange?.('123')
      this.$props.onUpdate?.('foo')
      
      this.$props.onUpdate?.(123)

      
      this.$emit('foo')

      this.$emit('change', 123)
      
      this.$emit('change', '123')

      this.$emit('update', 'test')
      
      this.$emit('update', 123)
    },
  })

  ;<Comp onChange={id => id.toFixed(2)} />
  ;<Comp onUpdate={id => id.toUpperCase()} />
  
  ;<Comp onChange={id => id.slice(1)} />
  
  ;<Comp onUpdate={id => id.toFixed(2)} />

  const c = new Comp()
  
  c.$emit('foo')

  c.$emit('change', 123)
  
  c.$emit('change', '123')

  c.$emit('update', 'test')
  
  c.$emit('update', 123)
})

describe('__typeRefs backdoor, object syntax', () => {
  type Refs = {
    foo: number
  }

  const Parent = defineComponent({
    __typeRefs: {} as { child: ComponentInstance<typeof Child> },
  })
  const Child = defineComponent({
    __typeRefs: {} as Refs,
  })
  const c = new Parent()
  const refs = c.$refs

  expectType<ComponentInstance<typeof Child>>(refs.child)
  expectType<number>(refs.child.$refs.foo)
})

describe('__typeEl backdoor', () => {
  const Comp = defineComponent({
    __typeEl: {} as HTMLAnchorElement,
  })
  const c = new Comp()

  expectType<HTMLAnchorElement>(c.$el)
})

defineComponent({
  props: {
    foo: [String, null],
  },
  setup(props) {
    expectType<IsAny<typeof props.foo>>(false)
    expectType<string | null | undefined>(props.foo)
  },
})

import type * as vue from 'vue'

interface ErrorMessageSlotProps {
  message: string | undefined
}

declare const ErrorMessage: {
  new (...args: any[]): vue.CreateComponentPublicInstance<
    Readonly<
      vue.ExtractPropTypes<{
        as: {
          type: StringConstructor
          default: any
        }
        name: {
          type: StringConstructor
          required: true
        }
      }>
    >,
    () =>
      | VNode<
          vue.RendererNode,
          vue.RendererElement,
          {
            [key: string]: any
          }
        >
      | vue.Slot<any>
      | VNode<
          vue.RendererNode,
          vue.RendererElement,
          {
            [key: string]: any
          }
        >[]
      | {
          default: () => VNode<
            vue.RendererNode,
            vue.RendererElement,
            {
              [key: string]: any
            }
          >[]
        },
    unknown,
    {},
    {},
    vue.ComponentOptionsMixin,
    vue.ComponentOptionsMixin,
    {},
    vue.VNodeProps &
      vue.AllowedComponentProps &
      vue.ComponentCustomProps &
      Readonly<
        vue.ExtractPropTypes<{
          as: {
            type: StringConstructor
            default: any
          }
          name: {
            type: StringConstructor
            required: true
          }
        }>
      >,
    {
      as: string
    },
    true,
    {},
    {},
    {
      P: {}
      B: {}
      D: {}
      C: {}
      M: {}
      Defaults: {}
    },
    Readonly<
      vue.ExtractPropTypes<{
        as: {
          type: StringConstructor
          default: any
        }
        name: {
          type: StringConstructor
          required: true
        }
      }>
    >,
    () =>
      | VNode<
          vue.RendererNode,
          vue.RendererElement,
          {
            [key: string]: any
          }
        >
      | vue.Slot<any>
      | VNode<
          vue.RendererNode,
          vue.RendererElement,
          {
            [key: string]: any
          }
        >[]
      | {
          default: () => VNode<
            vue.RendererNode,
            vue.RendererElement,
            {
              [key: string]: any
            }
          >[]
        },
    {},
    {},
    {},
    {
      as: string
    }
  >
  __isFragment?: never
  __isTeleport?: never
  __isSuspense?: never
} & vue.ComponentOptionsBase<
  Readonly<
    vue.ExtractPropTypes<{
      as: {
        type: StringConstructor
        default: any
      }
      name: {
        type: StringConstructor
        required: true
      }
    }>
  >,
  () =>
    | VNode<
        vue.RendererNode,
        vue.RendererElement,
        {
          [key: string]: any
        }
      >
    | vue.Slot<any>
    | VNode<
        vue.RendererNode,
        vue.RendererElement,
        {
          [key: string]: any
        }
      >[]
    | {
        default: () => VNode<
          vue.RendererNode,
          vue.RendererElement,
          {
            [key: string]: any
          }
        >[]
      },
  unknown,
  {},
  {},
  vue.ComponentOptionsMixin,
  vue.ComponentOptionsMixin,
  {},
  string,
  {
    as: string
  },
  {},
  string,
  {}
> &
  vue.VNodeProps &
  vue.AllowedComponentProps &
  vue.ComponentCustomProps &
  (new () => {
    $slots: {
      default: (arg: ErrorMessageSlotProps) => VNode[]
    }
  })
;<ErrorMessage name="password" class="error" />


createApp({}).component(
  'SomeComponent',
  defineComponent({
    props: {
      title: String,
    },
    setup(props) {
      expectType<string | undefined>(props.title)
      return {}
    },
  }),
)

const Comp = defineComponent({
  props: {
    actionText: {
      type: {} as PropType<string>,
      default: 'Become a sponsor',
    },
  },
  __typeProps: {} as {
    actionText?: string
  },
})

const instance = new Comp()
function expectString(s: string) {}

expectString(instance.actionText)



expectString(instance.$props.actionText)


defineComponent({
  props: { foo: String },
  render() {
    expectType<{ readonly foo?: string }>(this.$props)
    
    expectType<string>(this.$props)
  },
})
