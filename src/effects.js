import { useEffect, useState } from 'react'

const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const colors = ['#175c2b', '#b92027', '#ffc93c', '#2f80ed', '#ff7ab6']

export function celebrate() {
  if (calm()) return
  for (let i = 0; i < 90; i++) {
    const bit = document.createElement('i')
    bit.className = 'confetti'
    bit.style.left = `${Math.random() * 100}vw`
    bit.style.background = colors[i % colors.length]
    document.body.appendChild(bit)
    bit.animate(
      [{ transform: 'translateY(0) rotate(0)' }, { transform: `translateY(110vh) rotate(${Math.random() * 900}deg)` }],
      { duration: 1600 + Math.random() * 1600, delay: Math.random() * 300, easing: 'ease-in', fill: 'forwards' },
    ).onfinish = () => bit.remove()
  }
}

// Fade sections in as they scroll into view.
export function useReveal() {
  useEffect(() => {
    if (calm() || !window.IntersectionObserver) return
    document.documentElement.classList.add('js-reveal')
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('shown')
          io.unobserve(e.target)
        }
      })
    })
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

export function useScrollState(ids) {
  const [state, setState] = useState({ progress: 0, active: '' })
  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      const active = ids.filter((id) => document.getElementById(id)?.getBoundingClientRect().top < 160).pop() || ''
      setState({ progress: max > 0 ? window.scrollY / max : 0, active })
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])
  return state
}
