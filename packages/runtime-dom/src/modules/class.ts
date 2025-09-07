import { type ElementWithTransition, vtcKey } from '../components/Transition'



export function patchClass(
  el: Element,
  value: string | null,
  isSVG: boolean,
): void {
  
  
  
  const transitionClasses = (el as ElementWithTransition)[vtcKey]
  if (transitionClasses) {
    value = (
      value ? [value, ...transitionClasses] : [...transitionClasses]
    ).join(' ')
  }
  if (value == null) {
    el.removeAttribute('class')
  } else if (isSVG) {
    el.setAttribute('class', value)
  } else {
    el.className = value
  }
}
