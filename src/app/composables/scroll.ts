import { useEventListener } from './event'

interface WindowScroll {
  x: Ref<number>
  y: Ref<number>
}
export function useWindowScroll(): WindowScroll {
  const x = ref(0)
  const y = ref(0)

  useEventListener(window, 'scroll', () => {
    x.value = window.scrollX
    y.value = window.scrollY
  })

  return {
    x,
    y,
  }
}
