import { useEffect, useRef } from 'react'

export function CustomCursor() {
  const rootRef = useRef(null)
  const bigRef = useRef(null)
  const dotRef = useRef(null)
  const labelRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(hover: none)').matches) {
      document.body.classList.add('cursor-disabled')
      return () => {
        document.body.classList.remove('cursor-disabled')
      }
    }

    const root = rootRef.current
    const big = bigRef.current
    const dot = dotRef.current
    const label = labelRef.current

    if (!root || !big || !dot || !label) {
      return undefined
    }

    document.body.classList.remove('cursor-disabled')

    let mouseX = window.innerWidth * 0.5
    let mouseY = window.innerHeight * 0.5
    let bigX = mouseX
    let bigY = mouseY
    let rafId = 0

    const setMode = (mode) => {
      root.dataset.mode = mode
      label.textContent = mode === 'view' ? 'Vedi' : ''
    }

    const onPointerMove = (event) => {
      mouseX = event.clientX
      mouseY = event.clientY

      dot.style.transform = `translate3d(${mouseX - 2.5}px, ${mouseY - 2.5}px, 0)`
      root.style.opacity = '1'
    }

    const onMouseOver = (event) => {
      const target = event.target
      if (!(target instanceof Element)) {
        return
      }

      if (target.closest('[data-cursor="view"]')) {
        setMode('view')
        return
      }

      if (target.closest('a, button')) {
        setMode('link')
        return
      }
    }

    const onMouseOut = (event) => {
      const related = event.relatedTarget
      if (related instanceof Element && related.closest('[data-cursor="view"], a, button')) {
        return
      }
      setMode('default')
    }

    const onMouseLeaveWindow = () => {
      root.style.opacity = '0'
    }

    const onMouseEnterWindow = () => {
      root.style.opacity = '1'
    }

    const tick = () => {
      bigX += (mouseX - bigX) * 0.1
      bigY += (mouseY - bigY) * 0.1
      big.style.transform = `translate3d(${bigX - 19}px, ${bigY - 19}px, 0)`
      rafId = window.requestAnimationFrame(tick)
    }

    window.addEventListener('mousemove', onPointerMove, { passive: true })
    document.addEventListener('mouseover', onMouseOver)
    document.addEventListener('mouseout', onMouseOut)
    window.addEventListener('blur', onMouseLeaveWindow)
    window.addEventListener('focus', onMouseEnterWindow)
    setMode('default')
    rafId = window.requestAnimationFrame(tick)

    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('mousemove', onPointerMove)
      document.removeEventListener('mouseover', onMouseOver)
      document.removeEventListener('mouseout', onMouseOut)
      window.removeEventListener('blur', onMouseLeaveWindow)
      window.removeEventListener('focus', onMouseEnterWindow)
      document.body.classList.remove('cursor-disabled')
    }
  }, [])

  return (
    <div ref={rootRef} className="custom-cursor-root" data-mode="default" aria-hidden="true">
      <div ref={bigRef} className="custom-cursor-big">
        <span ref={labelRef} className="custom-cursor-label" />
      </div>
      <div ref={dotRef} className="custom-cursor-dot" />
    </div>
  )
}

// CustomCursor.propTypes = {}
