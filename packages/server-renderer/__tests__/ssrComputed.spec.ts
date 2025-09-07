import { computed, createSSRApp, defineComponent, h, reactive, ref } from 'vue'
import { renderToString } from '../src/renderToString'









test('computed reactivity during SSR', async () => {
  const store = {
    
    state: reactive({ items: null }) as any,

    
    async fetchData() {
      this.state.items = ['hello', 'world']
    },
  }

  const getterSpy = vi.fn()

  const App = defineComponent(async () => {
    const msg = computed(() => {
      getterSpy()
      return store.state.items?.join(' ')
    })

    
    
    
    if (!msg.value) await store.fetchData()

    return () => h('div', null, msg.value + msg.value + msg.value)
  })

  const app = createSSRApp(App)

  const html = await renderToString(app)
  expect(html).toMatch('hello world')

  
  
  expect(getterSpy).toHaveBeenCalledTimes(2)
})



test('computed mutation during render', async () => {
  const App = defineComponent(async () => {
    const n = ref(0)
    const m = computed(() => n.value + 1)

    m.value 

    return () => {
      n.value++
      return h('div', null, `value: ${m.value}`)
    }
  })

  const app = createSSRApp(App)
  const html = await renderToString(app)
  expect(html).toMatch('value: 2')
})
