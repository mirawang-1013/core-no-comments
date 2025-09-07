import {
  type InjectionKey,
  type Ref,
  createApp,
  defineComponent,
  inject,
  provide,
  ref,
} from 'vue'
import { expectType } from './utils'


provide('foo', 123)
provide(123, 123)

const key: InjectionKey<number> = Symbol()

provide(key, 1)

provide(key, 'foo')

provide(key, null)

expectType<number | undefined>(inject(key))
expectType<number>(inject(key, 1))
expectType<number>(inject(key, () => 1, true ))

expectType<() => number>(inject('foo', () => 1))
expectType<() => number>(inject('foo', () => 1, false))
expectType<number>(inject('foo', () => 1, true))


type Cube = {
  size: number
}

const injectionKeyRef = Symbol('key') as InjectionKey<Ref<Cube>>


provide(injectionKeyRef, ref({}))


provide<Cube>('cube', { size: 123 })
provide<Cube>(123, { size: 123 })
provide<Cube>(injectionKeyRef, { size: 123 })


provide<Cube>('cube', { size: 'foo' })

provide<Cube>(123, { size: 'foo' })


const app = createApp({})

app.provide(injectionKeyRef, ref({}))

defineComponent({
  provide: {
    [injectionKeyRef]: { size: 'foo' },
  },
})
