export function useEventListener(
  target: HTMLElement | Window,
  event: string,
  callback: () => void,
) {
  onMounted(() => target.addEventListener(event, callback))
  onUnmounted(() => {
    target.removeEventListener(event, callback)
  })
}
