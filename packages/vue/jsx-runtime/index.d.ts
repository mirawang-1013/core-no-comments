
import type { NativeElements, ReservedProps, VNode } from '@vue/runtime-dom'


export { h as jsx, h as jsxDEV, Fragment, h as jsxs } from '@vue/runtime-dom'

export namespace JSX {
  export interface Element extends VNode {}
  export interface ElementClass {
    $props: {}
  }
  export interface ElementAttributesProperty {
    $props: {}
  }
  export interface IntrinsicElements extends NativeElements {
    
    
    [name: string]: any
  }
  export interface IntrinsicAttributes extends ReservedProps {}
}
