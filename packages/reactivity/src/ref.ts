/**
 * Vue.js reactivity system ref implementation.
 * 
 * This module provides the ref() API and related utilities for creating
 * reactive references to primitive values and objects. Refs are the
 * fundamental building blocks of Vue's reactivity system.
 * 
 * @see {@link https://vuejs.org/api/reactivity-core.html#ref Vue Ref API}
 */

import {
  type IfAny,
  hasChanged,
  isArray,
  isFunction,
  isObject,
} from '@vue/shared'
import { Dep, getDepFromReactive } from './dep'
import {
  type Builtin,
  type ShallowReactiveMarker,
  isProxy,
  isReactive,
  isReadonly,
  isShallow,
  toRaw,
  toReactive,
} from './reactive'
import type { ComputedRef, WritableComputedRef } from './computed'
import { ReactiveFlags, TrackOpTypes, TriggerOpTypes } from './constants'
import { warn } from './warning'

/** Unique symbol for identifying ref objects. */
declare const RefSymbol: unique symbol
/** Unique symbol for accessing raw values. */
export declare const RawSymbol: unique symbol

/**
 * A reactive reference to a value.
 * 
 * @template T The type of the value
 * @template S The type accepted by the setter (defaults to T)
 */
export interface Ref<T = any, S = T> {
  /** Get the current value. */
  get value(): T
  /** Set a new value. */
  set value(_: S)
  /** Internal symbol marking this as a ref. */
  [RefSymbol]: true
}


/**
 * Check if a value is a ref.
 * 
 * @param r The value to check
 * @returns True if the value is a ref
 */
export function isRef<T>(r: Ref<T> | unknown): r is Ref<T>
export function isRef(r: any): r is Ref {
  return r ? r[ReactiveFlags.IS_REF] === true : false
}


/**
 * Create a reactive reference to a value.
 * 
 * @param value The initial value
 * @returns A reactive ref object
 */
export function ref<T>(
  value: T,
): [T] extends [Ref] ? IfAny<T, Ref<T>, T> : Ref<UnwrapRef<T>, UnwrapRef<T> | T>
export function ref<T = any>(): Ref<T | undefined>
export function ref(value?: unknown) {
  return createRef(value, false)
}

/** Unique symbol for marking shallow refs. */
declare const ShallowRefMarker: unique symbol

/** A ref that only tracks changes to its immediate value, not nested properties. */
export type ShallowRef<T = any, S = T> = Ref<T, S> & {
  [ShallowRefMarker]?: true
}


/**
 * Create a shallow reactive reference.
 * 
 * Unlike ref(), the inner value of a shallow ref is stored and exposed as-is,
 * and will not be made deeply reactive.
 * 
 * @param value The initial value
 * @returns A shallow reactive ref object
 */
export function shallowRef<T>(
  value: T,
): Ref extends T
  ? T extends Ref
    ? IfAny<T, ShallowRef<T>, T>
    : ShallowRef<T>
  : ShallowRef<T>
export function shallowRef<T = any>(): ShallowRef<T | undefined>
export function shallowRef(value?: unknown) {
  return createRef(value, true)
}

/**
 * Internal function to create a ref implementation.
 * 
 * @param rawValue The initial value
 * @param shallow Whether to create a shallow ref
 * @returns A ref implementation
 */
function createRef(rawValue: unknown, shallow: boolean) {
  if (isRef(rawValue)) {
    return rawValue
  }
  return new RefImpl(rawValue, shallow)
}


/**
 * Internal implementation of reactive references.
 * 
 * @template T The type of the value
 */
class RefImpl<T = any> {
  _value: T
  private _rawValue: T

  dep: Dep = new Dep()

  public readonly [ReactiveFlags.IS_REF] = true
  public readonly [ReactiveFlags.IS_SHALLOW]: boolean = false

  /**
   * Create a new ref implementation.
   * 
   * @param value The initial value
   * @param isShallow Whether this is a shallow ref
   */
  constructor(value: T, isShallow: boolean) {
    this._rawValue = isShallow ? value : toRaw(value)
    this._value = isShallow ? value : toReactive(value)
    this[ReactiveFlags.IS_SHALLOW] = isShallow
  }

  get value() {
    if (__DEV__) {
      this.dep.track({
        target: this,
        type: TrackOpTypes.GET,
        key: 'value',
      })
    } else {
      this.dep.track()
    }
    return this._value
  }

  set value(newValue) {
    const oldValue = this._rawValue
    const useDirectValue =
      this[ReactiveFlags.IS_SHALLOW] ||
      isShallow(newValue) ||
      isReadonly(newValue)
    newValue = useDirectValue ? newValue : toRaw(newValue)
    if (hasChanged(newValue, oldValue)) {
      this._rawValue = newValue
      this._value = useDirectValue ? newValue : toReactive(newValue)
      if (__DEV__) {
        this.dep.trigger({
          target: this,
          type: TriggerOpTypes.SET,
          key: 'value',
          newValue,
          oldValue,
        })
      } else {
        this.dep.trigger()
      }
    }
  }
}


/**
 * Manually trigger effects associated with a ref.
 * 
 * @param ref The ref to trigger
 */
export function triggerRef(ref: Ref): void {
  // Force trigger the ref's dependency
  if ((ref as unknown as RefImpl).dep) {
    if (__DEV__) {
      ;(ref as unknown as RefImpl).dep.trigger({
        target: ref,
        type: TriggerOpTypes.SET,
        key: 'value',
        newValue: (ref as unknown as RefImpl)._value,
      })
    } else {
      ;(ref as unknown as RefImpl).dep.trigger()
    }
  }
}

/** A value that may or may not be a ref. */
export type MaybeRef<T = any> =
  | T
  | Ref<T>
  | ShallowRef<T>
  | WritableComputedRef<T>

/** A value that may be a ref, computed ref, or getter function. */
export type MaybeRefOrGetter<T = any> = MaybeRef<T> | ComputedRef<T> | (() => T)


/**
 * Get the value of a ref or return the value as-is if it's not a ref.
 * 
 * @param ref The value to unwrap
 * @returns The unwrapped value
 */
export function unref<T>(ref: MaybeRef<T> | ComputedRef<T>): T {
  return isRef(ref) ? ref.value : ref
}


/**
 * Get the value of a ref, computed ref, or getter function.
 * 
 * @param source The source to get the value from
 * @returns The resolved value
 */
export function toValue<T>(source: MaybeRefOrGetter<T>): T {
  return isFunction(source) ? source() : unref(source)
}

/** Proxy handlers for shallow unwrapping of refs in objects. */
const shallowUnwrapHandlers: ProxyHandler<any> = {
  get: (target, key, receiver) =>
    key === ReactiveFlags.RAW
      ? target
      : unref(Reflect.get(target, key, receiver)),
  set: (target, key, value, receiver) => {
    const oldValue = target[key]
    if (isRef(oldValue) && !isRef(value)) {
      oldValue.value = value
      return true
    } else {
      return Reflect.set(target, key, value, receiver)
    }
  },
}


/**
 * Create a proxy that automatically unwraps refs in an object.
 * 
 * @param objectWithRefs An object containing refs
 * @returns A proxy that unwraps refs automatically
 */
export function proxyRefs<T extends object>(
  objectWithRefs: T,
): ShallowUnwrapRef<T> {
  return isReactive(objectWithRefs)
    ? objectWithRefs
    : new Proxy(objectWithRefs, shallowUnwrapHandlers)
}

/** Factory function for creating custom refs with manual dependency tracking. */
export type CustomRefFactory<T> = (
  track: () => void,
  trigger: () => void,
) => {
  get: () => T
  set: (value: T) => void
}

/**
 * Implementation of custom refs with manual dependency tracking.
 * 
 * @template T The type of the value
 */
class CustomRefImpl<T> {
  public dep: Dep

  private readonly _get: ReturnType<CustomRefFactory<T>>['get']
  private readonly _set: ReturnType<CustomRefFactory<T>>['set']

  public readonly [ReactiveFlags.IS_REF] = true

  public _value: T = undefined!

  /**
   * Create a custom ref implementation.
   * 
   * @param factory Factory function that receives track and trigger functions
   */
  constructor(factory: CustomRefFactory<T>) {
    const dep = (this.dep = new Dep())
    const { get, set } = factory(dep.track.bind(dep), dep.trigger.bind(dep))
    this._get = get
    this._set = set
  }

  get value() {
    return (this._value = this._get())
  }

  set value(newVal) {
    this._set(newVal)
  }
}


/**
 * Create a custom ref with explicit control over dependency tracking and updates.
 * 
 * @param factory Factory function that receives track and trigger callbacks
 * @returns A custom ref
 */
export function customRef<T>(factory: CustomRefFactory<T>): Ref<T> {
  return new CustomRefImpl(factory) as any
}

/** Convert all properties of an object to refs. */
export type ToRefs<T = any> = {
  [K in keyof T]: ToRef<T[K]>
}


/**
 * Convert a reactive object to a plain object where each property is a ref.
 * 
 * @param object The reactive object to convert
 * @returns An object with ref properties
 */
export function toRefs<T extends object>(object: T): ToRefs<T> {
  if (__DEV__ && !isProxy(object)) {
    warn(`toRefs() expects a reactive object but received a plain one.`)
  }
  const ret: any = isArray(object) ? new Array(object.length) : {}
  for (const key in object) {
    ret[key] = propertyToRef(object, key)
  }
  return ret
}

/**
 * Implementation of refs that reference object properties.
 * 
 * @template T The object type
 * @template K The key type
 */
class ObjectRefImpl<T extends object, K extends keyof T> {
  public readonly [ReactiveFlags.IS_REF] = true
  public _value: T[K] = undefined!

  /**
   * Create a ref to an object property.
   * 
   * @param _object The target object
   * @param _key The property key
   * @param _defaultValue Default value if property is undefined
   */
  constructor(
    private readonly _object: T,
    private readonly _key: K,
    private readonly _defaultValue?: T[K],
  ) {}

  get value() {
    const val = this._object[this._key]
    return (this._value = val === undefined ? this._defaultValue! : val)
  }

  set value(newVal) {
    this._object[this._key] = newVal
  }

  get dep(): Dep | undefined {
    return getDepFromReactive(toRaw(this._object), this._key)
  }
}

/**
 * Implementation of readonly refs based on getter functions.
 * 
 * @template T The return type of the getter
 */
class GetterRefImpl<T> {
  public readonly [ReactiveFlags.IS_REF] = true
  public readonly [ReactiveFlags.IS_READONLY] = true
  public _value: T = undefined!

  /**
   * Create a getter-based ref.
   * 
   * @param _getter The getter function
   */
  constructor(private readonly _getter: () => T) {}
  get value() {
    return (this._value = this._getter())
  }
}

/** Convert a value to a ref, preserving existing refs. */
export type ToRef<T> = IfAny<T, Ref<T>, [T] extends [Ref] ? T : Ref<T>>


/**
 * Convert a value, object property, or getter function to a ref.
 * 
 * @param value The value to convert
 * @returns A ref
 */
export function toRef<T>(
  value: T,
): T extends () => infer R
  ? Readonly<Ref<R>>
  : T extends Ref
    ? T
    : Ref<UnwrapRef<T>>
/**
 * Create a ref for an object property.
 * 
 * @param object The source object
 * @param key The property key
 * @returns A ref to the property
 */
export function toRef<T extends object, K extends keyof T>(
  object: T,
  key: K,
): ToRef<T[K]>
/**
 * Create a ref for an object property with a default value.
 * 
 * @param object The source object
 * @param key The property key
 * @param defaultValue Default value if property is undefined
 * @returns A ref to the property
 */
export function toRef<T extends object, K extends keyof T>(
  object: T,
  key: K,
  defaultValue: T[K],
): ToRef<Exclude<T[K], undefined>>
export function toRef(
  source: Record<string, any> | MaybeRef,
  key?: string,
  defaultValue?: unknown,
): Ref {
  if (isRef(source)) {
    return source
  } else if (isFunction(source)) {
    return new GetterRefImpl(source) as any
  } else if (isObject(source) && arguments.length > 1) {
    return propertyToRef(source, key!, defaultValue)
  } else {
    return ref(source)
  }
}

/**
 * Convert an object property to a ref.
 * 
 * @param source The source object
 * @param key The property key
 * @param defaultValue Default value if property is undefined
 * @returns A ref to the property
 */
function propertyToRef(
  source: Record<string, any>,
  key: string,
  defaultValue?: unknown,
) {
  const val = source[key]
  return isRef(val)
    ? val
    : (new ObjectRefImpl(source, key, defaultValue) as any)
}


/** Interface for types that should not be unwrapped by ref unwrapping. */
export interface RefUnwrapBailTypes {}

/** Shallow unwrap refs in an object type. */
export type ShallowUnwrapRef<T> = {
  [K in keyof T]: DistributeRef<T[K]>
}

/** Distribute ref unwrapping over union types. */
type DistributeRef<T> = T extends Ref<infer V, unknown> ? V : T

/** Recursively unwrap refs in a type. */
export type UnwrapRef<T> =
  T extends ShallowRef<infer V, unknown>
    ? V
    : T extends Ref<infer V, unknown>
      ? UnwrapRefSimple<V>
      : UnwrapRefSimple<T>

/** Simple ref unwrapping that handles built-in types and collections. */
export type UnwrapRefSimple<T> = T extends
  | Builtin
  | Ref
  | RefUnwrapBailTypes[keyof RefUnwrapBailTypes]
  | { [RawSymbol]?: true }
  ? T
  : T extends Map<infer K, infer V>
    ? Map<K, UnwrapRefSimple<V>> & UnwrapRef<Omit<T, keyof Map<any, any>>>
    : T extends WeakMap<infer K, infer V>
      ? WeakMap<K, UnwrapRefSimple<V>> &
          UnwrapRef<Omit<T, keyof WeakMap<any, any>>>
      : T extends Set<infer V>
        ? Set<UnwrapRefSimple<V>> & UnwrapRef<Omit<T, keyof Set<any>>>
        : T extends WeakSet<infer V>
          ? WeakSet<UnwrapRefSimple<V>> & UnwrapRef<Omit<T, keyof WeakSet<any>>>
          : T extends ReadonlyArray<any>
            ? { [K in keyof T]: UnwrapRefSimple<T[K]> }
            : T extends object & { [ShallowReactiveMarker]?: never }
              ? {
                  [P in keyof T]: P extends symbol ? T[P] : UnwrapRef<T[P]>
                }
              : T
