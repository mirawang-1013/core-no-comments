import {
  type Component,
  type FunctionalComponent,
  Text,
  type VNode,
  h,
} from 'vue'
import { expectType } from './utils'


const Foo = (props: { foo: number }) => h(Text, null, props.foo)


expectType<JSX.Element>(<Foo foo={1} />)
expectType<JSX.Element>(<Foo foo={1} key="1" />)
expectType<JSX.Element>(<Foo foo={1} ref="ref" />)

;<Foo />

;<Foo foo="bar" />

;<Foo baz="bar" />


const Bar: FunctionalComponent<
  { foo: number },
  { update: (value: number) => void }
> = (props, { emit }) => {
  expectType<number>(props.foo)

  emit('update', 123)
  
  emit('nope')
  
  emit('update')
  
  emit('update', 'nope')
}


Bar.props = {
  foo: Number,
}

Bar.props = { foo: String }

Bar.emits = {
  update: value => value > 1,
}

Bar.emits = { baz: () => void 0 }


expectType<JSX.Element>(<Bar foo={1} onUpdate={() => {}} />)

;<Foo />

;<Bar foo="bar" />

;<Foo baz="bar" />

const Baz: FunctionalComponent<{}, string[]> = (props, { emit }) => {
  expectType<{}>(props)
  expectType<(event: string) => void>(emit)
}

expectType<Component>(Baz)

const Qux: FunctionalComponent<{}, ['foo', 'bar']> = (props, { emit }) => {
  emit('foo')
  emit('foo', 1, 2)
  emit('bar')
  emit('bar', 1, 2)
}

expectType<Component>(Qux)

const Quux: FunctionalComponent<
  {},
  {},
  {
    default: { foo: number }
    optional?: { foo: number }
  }
> = (props, { emit, slots }) => {
  expectType<{
    default: (scope: { foo: number }) => VNode[]
    optional?: (scope: { foo: number }) => VNode[]
  }>(slots)

  slots.default({ foo: 123 })
  
  slots.default({ foo: 'fesf' })

  slots.optional?.({ foo: 123 })
  
  slots.optional?.({ foo: 'fesf' })
  
  slots.optional({ foo: 123 })
}
expectType<Component>(Quux)
;<Quux />
