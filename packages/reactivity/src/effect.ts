/**
 * Vue.js reactivity system effect management.
 * 
 * This module implements the core reactive effect system that powers Vue's
 * reactivity. It manages effect tracking, dependency collection, and
 * automatic re-execution when dependencies change.
 * 
 * @see {@link https://vuejs.org/guide/extras/reactivity-in-depth.html Vue Reactivity Guide}
 */

import { extend, hasChanged } from '@vue/shared'
import type { ComputedRefImpl } from './computed'
import type { TrackOpTypes, TriggerOpTypes } from './constants'
import { type Link, globalVersion } from './dep'
import { activeEffectScope } from './effectScope'
import { warn } from './warning'

/** Function type for custom effect scheduling. */
export type EffectScheduler = (...args: any[]) => any

/** Event object passed to debugger hooks during effect tracking/triggering. */
export type DebuggerEvent = {
  effect: Subscriber
} & DebuggerEventExtraInfo

/** Additional debugging information for effect events. */
export type DebuggerEventExtraInfo = {
  target: object
  type: TrackOpTypes | TriggerOpTypes
  key: any
  newValue?: any
  oldValue?: any
  oldTarget?: Map<any, any> | Set<any>
}

/** Options for debugging reactive effects. */
export interface DebuggerOptions {
  /** Called when a dependency is tracked. */
  onTrack?: (event: DebuggerEvent) => void
  /** Called when an effect is triggered. */
  onTrigger?: (event: DebuggerEvent) => void
}

/** Configuration options for reactive effects. */
export interface ReactiveEffectOptions extends DebuggerOptions {
  /** Custom scheduler for effect execution. */
  scheduler?: EffectScheduler
  /** Whether the effect can trigger itself recursively. */
  allowRecurse?: boolean
  /** Called when the effect is stopped. */
  onStop?: () => void
}

/** Function that runs a reactive effect and provides access to the effect instance. */
export interface ReactiveEffectRunner<T = any> {
  (): T
  effect: ReactiveEffect
}

/** The currently active effect subscriber during tracking. */
export let activeSub: Subscriber | undefined

/** Bit flags representing different states of reactive effects. */
export enum EffectFlags {
  /** Effect is active and can be triggered. */
  ACTIVE = 1 << 0,
  /** Effect is currently running. */
  RUNNING = 1 << 1,
  /** Effect is tracking dependencies. */
  TRACKING = 1 << 2,
  /** Effect has been notified of changes. */
  NOTIFIED = 1 << 3,
  /** Effect needs to be re-evaluated. */
  DIRTY = 1 << 4,
  /** Effect can trigger itself recursively. */
  ALLOW_RECURSE = 1 << 5,
  /** Effect execution is paused. */
  PAUSED = 1 << 6,
  /** Effect has been evaluated at least once. */
  EVALUATED = 1 << 7,
}


/** Interface for objects that can subscribe to reactive dependencies. */
export interface Subscriber extends DebuggerOptions {
  /** Head of the dependency list. */
  deps?: Link
  /** Tail of the dependency list. */
  depsTail?: Link
  /** Bit flags representing the subscriber's state. */
  flags: EffectFlags
  /** Next subscriber in the batch queue. */
  next?: Subscriber
  /** Notify the subscriber of dependency changes. */
  notify(): true | void
}

/** Set of effects that are paused and queued for later execution. */
const pausedQueueEffects = new WeakSet<ReactiveEffect>()

/**
 * A reactive effect that automatically tracks dependencies and re-runs when they change.
 * 
 * @template T The return type of the effect function
 */
export class ReactiveEffect<T = any>
  implements Subscriber, ReactiveEffectOptions
{
  
  deps?: Link = undefined
  
  depsTail?: Link = undefined
  
  flags: EffectFlags = EffectFlags.ACTIVE | EffectFlags.TRACKING
  
  next?: Subscriber = undefined
  
  cleanup?: () => void = undefined

  scheduler?: EffectScheduler = undefined
  onStop?: () => void
  onTrack?: (event: DebuggerEvent) => void
  onTrigger?: (event: DebuggerEvent) => void

  /**
   * Create a new reactive effect.
   * 
   * @param fn The function to run when dependencies change
   */
  constructor(public fn: () => T) {
    if (activeEffectScope && activeEffectScope.active) {
      activeEffectScope.effects.push(this)
    }
  }

  /** Pause the effect, preventing it from running until resumed. */
  pause(): void {
    this.flags |= EffectFlags.PAUSED
  }

  /** Resume a paused effect and trigger it if it was queued. */
  resume(): void {
    if (this.flags & EffectFlags.PAUSED) {
      this.flags &= ~EffectFlags.PAUSED
      if (pausedQueueEffects.has(this)) {
        pausedQueueEffects.delete(this)
        this.trigger()
      }
    }
  }

  /** Notify the effect that its dependencies have changed. */
  notify(): void {
    if (
      this.flags & EffectFlags.RUNNING &&
      !(this.flags & EffectFlags.ALLOW_RECURSE)
    ) {
      return
    }
    if (!(this.flags & EffectFlags.NOTIFIED)) {
      batch(this)
    }
  }

  /**
   * Execute the effect function with dependency tracking.
   * 
   * @returns The result of the effect function
   */
  run(): T {
    // If not active, run without tracking
    if (!(this.flags & EffectFlags.ACTIVE)) {
      return this.fn()
    }

    this.flags |= EffectFlags.RUNNING
    cleanupEffect(this)
    prepareDeps(this)
    const prevEffect = activeSub
    const prevShouldTrack = shouldTrack
    activeSub = this
    shouldTrack = true

    try {
      return this.fn()
    } finally {
      if (__DEV__ && activeSub !== this) {
        warn(
          'Active effect was not restored correctly - ' +
            'this is likely a Vue internal bug.',
        )
      }
      cleanupDeps(this)
      activeSub = prevEffect
      shouldTrack = prevShouldTrack
      this.flags &= ~EffectFlags.RUNNING
    }
  }

  /** Stop the effect and clean up all dependencies. */
  stop(): void {
    if (this.flags & EffectFlags.ACTIVE) {
      for (let link = this.deps; link; link = link.nextDep) {
        removeSub(link)
      }
      this.deps = this.depsTail = undefined
      cleanupEffect(this)
      this.onStop && this.onStop()
      this.flags &= ~EffectFlags.ACTIVE
    }
  }

  /** Trigger the effect to run, respecting pause state and custom schedulers. */
  trigger(): void {
    if (this.flags & EffectFlags.PAUSED) {
      pausedQueueEffects.add(this)
    } else if (this.scheduler) {
      this.scheduler()
    } else {
      this.runIfDirty()
    }
  }

  /** Run the effect only if it's dirty (dependencies have changed). */
  runIfDirty(): void {
    if (isDirty(this)) {
      this.run()
    }
  }

  /** Check if the effect is dirty and needs to be re-run. */
  get dirty(): boolean {
    return isDirty(this)
  }
}
















let batchDepth = 0
let batchedSub: Subscriber | undefined
let batchedComputed: Subscriber | undefined

/**
 * Add a subscriber to the batch queue for later execution.
 * 
 * @param sub The subscriber to batch
 * @param isComputed Whether this is a computed effect
 */
export function batch(sub: Subscriber, isComputed = false): void {
  sub.flags |= EffectFlags.NOTIFIED
  if (isComputed) {
    sub.next = batchedComputed
    batchedComputed = sub
    return
  }
  sub.next = batchedSub
  batchedSub = sub
}


/** Start a new batch of effect updates. */
export function startBatch(): void {
  batchDepth++
}


/** End the current batch and flush all queued effects. */
export function endBatch(): void {
  if (--batchDepth > 0) {
    return
  }

  if (batchedComputed) {
    let e: Subscriber | undefined = batchedComputed
    batchedComputed = undefined
    while (e) {
      const next: Subscriber | undefined = e.next
      e.next = undefined
      e.flags &= ~EffectFlags.NOTIFIED
      e = next
    }
  }

  let error: unknown
  while (batchedSub) {
    let e: Subscriber | undefined = batchedSub
    batchedSub = undefined
    while (e) {
      const next: Subscriber | undefined = e.next
      e.next = undefined
      e.flags &= ~EffectFlags.NOTIFIED
      if (e.flags & EffectFlags.ACTIVE) {
        try {
          // Trigger the effect
          ;(e as ReactiveEffect).trigger()
        } catch (err) {
          if (!error) error = err
        }
      }
      e = next
    }
  }

  if (error) throw error
}

function prepareDeps(sub: Subscriber) {
  
  for (let link = sub.deps; link; link = link.nextDep) {
    
    
    link.version = -1
    
    link.prevActiveLink = link.dep.activeLink
    link.dep.activeLink = link
  }
}

function cleanupDeps(sub: Subscriber) {
  
  let head
  let tail = sub.depsTail
  let link = tail
  while (link) {
    const prev = link.prevDep
    if (link.version === -1) {
      if (link === tail) tail = prev
      
      removeSub(link)
      
      removeDep(link)
    } else {
      
      
      head = link
    }

    
    link.dep.activeLink = link.prevActiveLink
    link.prevActiveLink = undefined
    link = prev
  }
  
  sub.deps = head
  sub.depsTail = tail
}

function isDirty(sub: Subscriber): boolean {
  for (let link = sub.deps; link; link = link.nextDep) {
    if (
      link.dep.version !== link.version ||
      (link.dep.computed &&
        (refreshComputed(link.dep.computed) ||
          link.dep.version !== link.version))
    ) {
      return true
    }
  }
  
  
  if (sub._dirty) {
    return true
  }
  return false
}


export function refreshComputed(computed: ComputedRefImpl): undefined {
  if (
    computed.flags & EffectFlags.TRACKING &&
    !(computed.flags & EffectFlags.DIRTY)
  ) {
    return
  }
  computed.flags &= ~EffectFlags.DIRTY

  
  
  if (computed.globalVersion === globalVersion) {
    return
  }
  computed.globalVersion = globalVersion

  
  
  
  
  
  
  if (
    !computed.isSSR &&
    computed.flags & EffectFlags.EVALUATED &&
    ((!computed.deps && !(computed as any)._dirty) || !isDirty(computed))
  ) {
    return
  }
  computed.flags |= EffectFlags.RUNNING

  const dep = computed.dep
  const prevSub = activeSub
  const prevShouldTrack = shouldTrack
  activeSub = computed
  shouldTrack = true

  try {
    prepareDeps(computed)
    const value = computed.fn(computed._value)
    if (dep.version === 0 || hasChanged(value, computed._value)) {
      computed.flags |= EffectFlags.EVALUATED
      computed._value = value
      dep.version++
    }
  } catch (err) {
    dep.version++
    throw err
  } finally {
    activeSub = prevSub
    shouldTrack = prevShouldTrack
    cleanupDeps(computed)
    computed.flags &= ~EffectFlags.RUNNING
  }
}

function removeSub(link: Link, soft = false) {
  const { dep, prevSub, nextSub } = link
  if (prevSub) {
    prevSub.nextSub = nextSub
    link.prevSub = undefined
  }
  if (nextSub) {
    nextSub.prevSub = prevSub
    link.nextSub = undefined
  }
  if (__DEV__ && dep.subsHead === link) {
    
    dep.subsHead = nextSub
  }

  if (dep.subs === link) {
    
    dep.subs = prevSub

    if (!prevSub && dep.computed) {
      
      
      dep.computed.flags &= ~EffectFlags.TRACKING
      for (let l = dep.computed.deps; l; l = l.nextDep) {
        
        
        removeSub(l, true)
      }
    }
  }

  if (!soft && !--dep.sc && dep.map) {
    
    
    
    
    dep.map.delete(dep.key)
  }
}

function removeDep(link: Link) {
  const { prevDep, nextDep } = link
  if (prevDep) {
    prevDep.nextDep = nextDep
    link.prevDep = undefined
  }
  if (nextDep) {
    nextDep.prevDep = prevDep
    link.nextDep = undefined
  }
}

export interface ReactiveEffectRunner<T = any> {
  (): T
  effect: ReactiveEffect
}

/**
 * Create and run a reactive effect.
 * 
 * @param fn The function to run reactively
 * @param options Configuration options for the effect
 * @returns A runner function that can re-execute the effect
 */
export function effect<T = any>(
  fn: () => T,
  options?: ReactiveEffectOptions,
): ReactiveEffectRunner<T> {
  if ((fn as ReactiveEffectRunner).effect instanceof ReactiveEffect) {
    fn = (fn as ReactiveEffectRunner).effect.fn
  }

  const e = new ReactiveEffect(fn)
  if (options) {
    extend(e, options)
  }
  try {
    e.run()
  } catch (err) {
    e.stop()
    throw err
  }
  const runner = e.run.bind(e) as ReactiveEffectRunner
  runner.effect = e
  return runner
}


/**
 * Stop a reactive effect runner.
 * 
 * @param runner The effect runner to stop
 */
export function stop(runner: ReactiveEffectRunner): void {
  runner.effect.stop()
}


/** Global flag controlling whether dependency tracking is enabled. */
export let shouldTrack = true
/** Stack for managing nested tracking states. */
const trackStack: boolean[] = []


/** Pause dependency tracking, saving the current state. */
export function pauseTracking(): void {
  trackStack.push(shouldTrack)
  shouldTrack = false
}


/** Enable dependency tracking, saving the current state. */
export function enableTracking(): void {
  trackStack.push(shouldTrack)
  shouldTrack = true
}


/** Restore the previous tracking state from the stack. */
export function resetTracking(): void {
  const last = trackStack.pop()
  shouldTrack = last === undefined ? true : last
}


/**
 * Register a cleanup function for the currently active effect.
 * 
 * @param fn The cleanup function to run when the effect is stopped
 * @param failSilently Whether to suppress warnings if no active effect
 */
export function onEffectCleanup(fn: () => void, failSilently = false): void {
  if (activeSub instanceof ReactiveEffect) {
    activeSub.cleanup = fn
  } else if (__DEV__ && !failSilently) {
    warn(
      `onEffectCleanup() was called when there was no active effect` +
        ` to associate with.`,
    )
  }
}

function cleanupEffect(e: ReactiveEffect) {
  const { cleanup } = e
  e.cleanup = undefined
  if (cleanup) {
    
    const prevSub = activeSub
    activeSub = undefined
    try {
      cleanup()
    } finally {
      activeSub = prevSub
    }
  }
}
