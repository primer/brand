import {useEffect, useRef, useState} from 'react'

export function useStickySidebar<T extends HTMLElement>(enabled = true) {
  const ref = useRef<T>(null)
  const [fitsViewport, setFitsViewport] = useState(false)

  useEffect(() => {
    const panel = ref.current
    if (!enabled || !panel) return

    const updateFit = () => {
      const inset = Number.parseFloat(getComputedStyle(panel).insetBlockStart) || 0
      setFitsViewport(panel.getBoundingClientRect().height + 2 * inset <= document.documentElement.clientHeight)
    }
    const observer = new ResizeObserver(updateFit)
    observer.observe(panel, {box: 'border-box'})
    // eslint-disable-next-line github/prefer-observers -- A viewport resize need not change the panel's dimensions.
    window.addEventListener('resize', updateFit)
    updateFit()
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', updateFit)
    }
  }, [enabled])

  return {ref, fitsViewport: enabled && fitsViewport}
}
