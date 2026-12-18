import type { MouseEvent } from 'react'
import gsap from 'gsap'

/** Smooth 3D Y-axis coin flip on card hover using GSAP. */
export function handleCoinFlipEnter(event: MouseEvent<HTMLElement>) {
  const target = event.currentTarget.querySelector<HTMLElement>('[data-coin-flip]')
  if (!target) return

  gsap.fromTo(
    target,
    { rotationY: 0, scale: 1 },
    {
      rotationY: 360,
      scale: 1.08,
      duration: 0.75,
      ease: 'power2.inOut',
      transformPerspective: 600,
      overwrite: 'auto',
    },
  )
}

/** Smoothly settle the icon badge back when pointer leaves. */
export function handleCoinFlipLeave(event: MouseEvent<HTMLElement>) {
  const target = event.currentTarget.querySelector<HTMLElement>('[data-coin-flip]')
  if (!target) return

  gsap.to(target, {
    rotationY: 0,
    scale: 1,
    duration: 0.55,
    ease: 'power2.out',
    transformPerspective: 600,
    overwrite: 'auto',
  })
}
