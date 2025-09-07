import type {
  ElementNode,
  Namespace,
  Namespaces,
  ParentNode,
  TemplateChildNode,
} from './ast'
import type { CompilerError } from './errors'
import type {
  DirectiveTransform,
  NodeTransform,
  TransformContext,
} from './transform'
import type { CompilerCompatOptions } from './compat/compatConfig'
import type { ParserPlugin } from '@babel/parser'

export interface ErrorHandlingOptions {
  onWarn?: (warning: CompilerError) => void
  onError?: (error: CompilerError) => void
}

export interface ParserOptions
  extends ErrorHandlingOptions,
    CompilerCompatOptions {
  
  parseMode?: 'base' | 'html' | 'sfc'
  
  ns?: Namespaces
  
  isNativeTag?: (tag: string) => boolean
  
  isVoidTag?: (tag: string) => boolean
  
  isPreTag?: (tag: string) => boolean
  
  isIgnoreNewlineTag?: (tag: string) => boolean
  
  isBuiltInComponent?: (tag: string) => symbol | void
  
  isCustomElement?: (tag: string) => boolean | void
  
  getNamespace?: (
    tag: string,
    parent: ElementNode | undefined,
    rootNamespace: Namespace,
  ) => Namespace
  
  delimiters?: [string, string]
  
  whitespace?: 'preserve' | 'condense'
  
  decodeEntities?: (rawText: string, asAttr: boolean) => string
  
  comments?: boolean
  
  prefixIdentifiers?: boolean
  
  expressionPlugins?: ParserPlugin[]
}

export type HoistTransform = (
  children: TemplateChildNode[],
  context: TransformContext,
  parent: ParentNode,
) => void

export enum BindingTypes {
  
  DATA = 'data',
  
  PROPS = 'props',
  
  PROPS_ALIASED = 'props-aliased',
  
  SETUP_LET = 'setup-let',
  
  SETUP_CONST = 'setup-const',
  
  SETUP_REACTIVE_CONST = 'setup-reactive-const',
  
  SETUP_MAYBE_REF = 'setup-maybe-ref',
  
  SETUP_REF = 'setup-ref',
  
  OPTIONS = 'options',
  
  LITERAL_CONST = 'literal-const',
}

export type BindingMetadata = {
  [key: string]: BindingTypes | undefined
} & {
  __isScriptSetup?: boolean
  __propsAliases?: Record<string, string>
}

interface SharedTransformCodegenOptions {
  
  prefixIdentifiers?: boolean
  
  ssr?: boolean
  
  inSSR?: boolean
  
  bindingMetadata?: BindingMetadata
  
  inline?: boolean
  
  isTS?: boolean
  
  filename?: string
}

export interface TransformOptions
  extends SharedTransformCodegenOptions,
    ErrorHandlingOptions,
    CompilerCompatOptions {
  
  nodeTransforms?: NodeTransform[]
  
  directiveTransforms?: Record<string, DirectiveTransform | undefined>
  
  transformHoist?: HoistTransform | null
  
  isBuiltInComponent?: (tag: string) => symbol | void
  
  isCustomElement?: (tag: string) => boolean | void
  
  prefixIdentifiers?: boolean
  
  hoistStatic?: boolean
  
  cacheHandlers?: boolean
  
  expressionPlugins?: ParserPlugin[]
  
  scopeId?: string | null
  
  slotted?: boolean
  
  ssrCssVars?: string
  
  hmr?: boolean
}

export interface CodegenOptions extends SharedTransformCodegenOptions {
  
  mode?: 'module' | 'function'
  
  sourceMap?: boolean
  
  scopeId?: string | null
  
  optimizeImports?: boolean
  
  runtimeModuleName?: string
  
  ssrRuntimeModuleName?: string
  
  runtimeGlobalName?: string
}

export type CompilerOptions = ParserOptions & TransformOptions & CodegenOptions
