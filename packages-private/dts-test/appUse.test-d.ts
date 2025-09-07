import { type App, type Plugin, createApp, defineComponent } from 'vue'

const app = createApp({})


const PluginWithoutType: Plugin = {
  install(app: App) {},
}

app.use(PluginWithoutType)
app.use(PluginWithoutType, 2)
app.use(PluginWithoutType, { anything: 'goes' }, true)

type PluginOptions = {
  
  option1?: string
  
  option2: number
  
  option3: boolean
}

const PluginWithObjectOptions = {
  install(app: App, options: PluginOptions) {
    options.option1
    options.option2
    options.option3
  },
}

const objectPluginOptional = {
  install(app: App, options?: PluginOptions) {},
}
app.use(objectPluginOptional)
app.use(
  objectPluginOptional,
  
  {
    option1: 'foo',
    option2: 1,
    option3: true,
  },
)

for (const Plugin of [
  PluginWithObjectOptions,
  PluginWithObjectOptions.install,
]) {
  
  app.use(Plugin)

  
  app.use(Plugin, {})
  
  app.use(Plugin, undefined)
  
  app.use(Plugin, { option2: 1, option3: true })
  app.use(Plugin, { option1: 'foo', option2: 1, option3: true })
}

const PluginNoOptions = {
  install(app: App) {},
}

for (const Plugin of [PluginNoOptions, PluginNoOptions.install]) {
  
  app.use(Plugin)
  
  app.use(Plugin, {})
  
  app.use(Plugin, undefined)
}

const PluginMultipleArgs = {
  install: (app: App, a: string, b: number) => {},
}

for (const Plugin of [PluginMultipleArgs, PluginMultipleArgs.install]) {
  
  app.use(Plugin, 'hey')
  app.use(Plugin, 'hey', 2)
}

const PluginOptionalOptions = {
  install(
    app: App,
    options: PluginOptions = { option2: 2, option3: true, option1: 'foo' },
  ) {
    options.option1
    options.option2
    options.option3
  },
}

for (const Plugin of [PluginOptionalOptions, PluginOptionalOptions.install]) {
  
  app.use(Plugin)
  app.use(Plugin, undefined)

  
  app.use(Plugin, {})
  
  app.use(Plugin, { option2: 1, option3: true })
  app.use(Plugin, { option1: 'foo', option2: 1, option3: true })
}


const PluginTyped: Plugin<PluginOptions> = (app, options) => {}


app.use(PluginTyped)
app.use(
  PluginTyped,
  
  {
    option1: '',
    option2: 2,
    option3: true,
  },
)

const functionPluginOptional = (app: App, options?: PluginOptions) => {}
app.use(functionPluginOptional)
app.use(functionPluginOptional, { option2: 2, option3: true })


const functionPluginOptional2: Plugin<[options?: PluginOptions]> = (
  app,
  options,
) => {}
app.use(functionPluginOptional2)
app.use(functionPluginOptional2, { option2: 2, option3: true })


const key: string = ''
const aliases: Record<string, any> = {}
app.component(
  key,
  defineComponent({
    ...aliases[key],
    name: key,
    aliasName: aliases[key].name,
  }),
)
