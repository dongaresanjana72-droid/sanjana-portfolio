import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

export default function Loader({ onDone }) {
  const [p, setP] = useState(0)
  const reduce = useReducedMotion()
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])
  useEffect(() => {
    const t = setInterval(() => setP(v => Math.min(100, v + (reduce ? 20 : 2))), 40)
    return () => clearInterval(t)
  }, [reduce])
  useEffect(() => { if (p >= 100) { const t = setTimeout(onDone, 350); return () => clearTimeout(t) } }, [p, onDone])
  return (
    <motion.div className="loader" role="status" aria-label="Loading portfolio" exit={{ y: '-100%' }} transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}>
      <h1 className="loader-name" aria-label="Sanjana">
        {'SANJANA'.split('').map((c, i) => (
          <motion.span key={i} aria-hidden initial={{ y: '110%', rotateX: -80 }} animate={{ y: 0, rotateX: 0 }} transition={{ delay: 0.15 + i * 0.07, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>{c}</motion.span>
        ))}
      </h1>
      <div className="bar" aria-hidden><i style={{ width: p + '%' }} /></div>
      <p className="pct">{p}%</p>
      <button className="skip-intro" onClick={onDone}>Skip intro</button>
    </motion.div>
  )
}
