
import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, Download } from 'lucide-react'
import { Magnetic } from './ui.jsx'
import { config } from '../config.js'
import photo from '../assets/sanjana.png'

const titles = [
  'Frontend Developer',
  'React Developer',
  'Full Stack Developer',
  'Creative Web Developer'
]

function Particles() {
  const ref = useRef(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    if (reduce) return

    const canvas = ref.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    let width, height, raf, t = 0

    const mouse = { x: -9999, y: -9999 }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = window.devicePixelRatio || 1

      width = rect.width
      height = rect.height

      canvas.width = width * dpr
      canvas.height = height * dpr

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()

    const particles = Array.from({ length: 120 }, () => ({
      angle: Math.random() * Math.PI * 2,
      radius: 0.4 + Math.random() * 0.1,
      speed: (Math.random() - 0.5) * 0.004,
      z: Math.random(),
      ox: 0,
      oy: 0
    }))

    const onMouseMove = e => {
      const rect = canvas.getBoundingClientRect()
      mouse.x = e.clientX - rect.left
      mouse.y = e.clientY - rect.top
    }

    const draw = () => {
      t++

      ctx.clearRect(0, 0, width, height)

      particles.forEach(p => {
        p.angle += p.speed

        const px =
          width / 2 + Math.cos(p.angle) * width * p.radius + p.ox

        const py =
          height / 2 + Math.sin(p.angle) * height * p.radius + p.oy

        const dx = px - mouse.x
        const dy = py - mouse.y
        const distance = Math.hypot(dx, dy)

        if (distance < 120 && distance > 0) {
          p.ox += (dx / distance) * 2
          p.oy += (dy / distance) * 2
        }

        p.ox *= 0.94
        p.oy *= 0.94

        ctx.globalAlpha =
          0.25 + 0.65 * Math.abs(Math.sin(t * 0.02 + p.z * 6))

        ctx.fillStyle = p.z > 0.7 ? '#8B5CF6' : '#22D3EE'

        ctx.beginPath()
        ctx.arc(px, py, 1 + p.z * 2, 0, Math.PI * 2)
        ctx.fill()
      })

      ctx.globalAlpha = 1
      raf = requestAnimationFrame(draw)
    }

    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('resize', resize)

    draw()

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('resize', resize)
    }
  }, [reduce])

  return <canvas ref={ref} className="particles" aria-hidden="true" />
}

export default function Hero() {
  const [index, setIndex] = useState(0)
  const frame = useRef(null)

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex(current => (current + 1) % titles.length)
    }, 2400)

    return () => clearInterval(timer)
  }, [])

  const handleMouseMove = e => {
    if (!frame.current) return

    const rect = frame.current.getBoundingClientRect()

    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height

    frame.current.style.setProperty('--mx', `${x * 100}%`)
    frame.current.style.setProperty('--my', `${y * 100}%`)

    frame.current.style.transform = `
      perspective(900px)
      rotateY(${(x - 0.5) * 12}deg)
      rotateX(${-(y - 0.5) * 12}deg)
    `
  }

  const handleMouseLeave = () => {
    if (frame.current) {
      frame.current.style.transform = ''
    }
  }

  return (
    <section id="hero" className="hero">

      <div className="hero-copy">

        <h1>
          <span className="hi">Hi, I'm Sanjana.</span>

          <span className="tag">
            Building Digital Experiences That Matter.
          </span>
        </h1>

        <p className="roles" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.span
              key={index}
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -24, opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              {titles[index]}
            </motion.span>
          </AnimatePresence>
        </p>

        <div className="cta">

          <Magnetic>
            <a className="btn primary" href="#projects">
              Explore My Work
              <ArrowDown size={18} />
            </a>
          </Magnetic>

          {config.resumeUrl && (
            <Magnetic>
              <a
                className="btn ghost"
                href={config.resumeUrl}
                download
              >
                Download My Resume
                <Download size={18} />
              </a>
            </Magnetic>
          )}

        </div>
      </div>

      <div className="portrait-wrap">

        <Particles />

        <div
          ref={frame}
          className="portrait"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >

          <img
            src={photo}
            alt="Portrait of Sanjana"
            loading="eager"
            decoding="async"
          />

          <span className="glare" />

        </div>

      </div>

    </section>
  )
}
