import { Component, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import { Menu, X } from 'lucide-react'

export class Boundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() { return this.state.failed ? null : this.props.children }
}

export function Magnetic({ children }) {
  const ref = useRef(); const reduce = useReducedMotion()
  const move = e => {
    if (reduce) return
    const r = ref.current.getBoundingClientRect()
    ref.current.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px,${(e.clientY - r.top - r.height / 2) * 0.25}px)`
  }
  return <span className="magnetic" ref={ref} onMouseMove={move} onMouseLeave={() => (ref.current.style.transform = '')}>{children}</span>
}

export function Tilt({ children, className = '', max = 10 }) {
  const ref = useRef(); const reduce = useReducedMotion()
  const move = e => {
    if (reduce) return
    const r = ref.current.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5
    ref.current.style.transform = `perspective(900px) rotateY(${x * max}deg) rotateX(${-y * max}deg) translateZ(0)`
    ref.current.style.setProperty('--mx', (x + 0.5) * 100 + '%'); ref.current.style.setProperty('--my', (y + 0.5) * 100 + '%')
  }
  return <div ref={ref} className={'tilt ' + className} onMouseMove={move} onMouseLeave={() => (ref.current.style.transform = '')}>{children}</div>
}

export function Reveal({ children, delay = 0, className = '' }) {
  return <motion.div className={className} initial={{ opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>
}

export function SplitText({ text, className = '' }) {
  return (
    <span className={className} aria-label={text}>
      {text.split(' ').map((w, i) => (
        <span key={i} className="word" aria-hidden>
          {w.split('').map((c, j) => (
            <motion.span key={j} className="char" initial={{ y: '105%' }} whileInView={{ y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 + j * 0.02, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>{c}</motion.span>
          ))}&nbsp;
        </span>
      ))}
    </span>
  )
}

export function Heading({ id, children }) {
  return <h2 id={id} className="h2"><SplitText text={children} /></h2>
}

export function Cursor() {
  const dot = useRef(); const [on, setOn] = useState(false)
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    setOn(true)
    let x = 0, y = 0, cx = 0, cy = 0, raf
    const mv = e => { x = e.clientX; y = e.clientY; dot.current?.classList.toggle('big', !!e.target.closest('a,button,input,textarea,.tilt')) }
    const loop = () => { cx += (x - cx) * 0.18; cy += (y - cy) * 0.18; if (dot.current) dot.current.style.transform = `translate(${cx}px,${cy}px)`; raf = requestAnimationFrame(loop) }
    window.addEventListener('mousemove', mv); loop()
    return () => { window.removeEventListener('mousemove', mv); cancelAnimationFrame(raf) }
  }, [])
  return on ? <div ref={dot} className="cursor" aria-hidden /> : null
}

const links = [['about', 'About'], ['skills', 'Skills'], ['projects', 'Projects'], ['journey', 'Journey'], ['contact', 'Contact']]
export function Nav() {
  const [active, setActive] = useState('hero'); const [open, setOpen] = useState(false)
  const { scrollYProgress } = useScroll(); const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24 })
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    ;['hero', ...links.map(l => l[0])].forEach(id => { const el = document.getElementById(id); el && io.observe(el) })
    return () => io.disconnect()
  }, [])
  useEffect(() => { const k = e => e.key === 'Escape' && setOpen(false); window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k) }, [])
  return (
    <>
      <motion.div className="progress" style={{ scaleX }} aria-hidden />
      <nav className="nav" aria-label="Primary">
        <a href="#hero" className="logo">Sanjana</a>
        <ul className="nav-links">
          {links.map(([id, l]) => (
            <li key={id}><a href={'#' + id} aria-current={active === id ? 'true' : undefined}>{l}{active === id && <motion.i layoutId="ul" className="uline" />}</a></li>
          ))}
        </ul>
        <button className="burger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.ul className="mobile-menu" initial={{ clipPath: 'circle(0% at 90% 4%)' }} animate={{ clipPath: 'circle(150% at 90% 4%)' }} exit={{ clipPath: 'circle(0% at 90% 4%)' }} transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}>
            {links.map(([id, l], i) => <motion.li key={id} initial={{ x: -30, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.2 + i * 0.06 }}><a href={'#' + id} onClick={() => setOpen(false)}>{l}</a></motion.li>)}
          </motion.ul>
        )}
      </AnimatePresence>
    </>
  )
}
