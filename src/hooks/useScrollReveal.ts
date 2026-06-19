import { useEffect } from 'react'

/**
 * Scroll reveal por componente (portado de edwardsinfante.com).
 * Declarativo por atributos en el JSX:
 *   data-reveal="up|down|left|right"   dirección de entrada
 *   data-reveal-delay="120"            delay manual en ms (stagger a mano)
 *   data-reveal-group="80"             auto-stagger: reparte delays a los
 *                                      hijos [data-reveal] sin delay propio
 *
 * Anima una sola vez (once) usando solo opacity + transform (GPU).
 * El gate `.reveal-ready` en <html> lo agrega este hook: si el JS no corre
 * (o hay prefers-reduced-motion), nada queda oculto.
 */
export function useScrollReveal() {
  useEffect(() => {
    const root = document.documentElement
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    const els = Array.from(
      document.querySelectorAll<HTMLElement>('[data-reveal]'),
    )
    if (
      !('IntersectionObserver' in window) ||
      prefersReduced ||
      els.length === 0
    ) {
      return
    }

    // Recién ahora ocultamos los bloques (gate). Si esto no corre, todo se ve.
    root.classList.add('reveal-ready')

    // Auto-stagger: cada [data-reveal-group] reparte delays incrementales
    // a sus hijos [data-reveal] que no tengan delay explícito.
    document
      .querySelectorAll<HTMLElement>('[data-reveal-group]')
      .forEach((group) => {
        const step = Number(group.dataset.revealGroup) || 80
        group
          .querySelectorAll<HTMLElement>('[data-reveal]')
          .forEach((child, i) => {
            if (child.dataset.revealDelay == null) {
              child.dataset.revealDelay = String(i * step)
            }
          })
      })

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          const el = entry.target as HTMLElement
          const delay = Number(el.dataset.revealDelay) || 0
          el.style.transitionDelay = `${delay}ms`
          el.classList.add('is-visible')
          io.unobserve(el) // once
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -10% 0px' },
    )

    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}
