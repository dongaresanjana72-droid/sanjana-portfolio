import { useState, lazy, Suspense } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Loader from './components/Loader.jsx'
import { Nav, Cursor, Boundary } from './components/ui.jsx'
import Hero from './components/Hero.jsx'
import { About, Skills, Explorer, Projects, Timeline, Workspace, GitHubActivity } from './components/Sections.jsx'
import Contact from './components/Contact.jsx'
const Scene = lazy(() => import('./components/Scene.jsx'))

export default function App() {
  const [ready, setReady] = useState(false)
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Cursor />
      <Boundary><Suspense fallback={null}><Scene /></Suspense></Boundary>
      <AnimatePresence>{!ready && <Loader onDone={() => setReady(true)} />}</AnimatePresence>
      {ready && (
        <motion.div initial={{ clipPath: 'circle(0% at 50% 40%)' }} animate={{ clipPath: 'circle(150% at 50% 40%)' }} transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}>
          <Nav />
          <main id="main">
            <Hero /><About /><Skills /><Explorer /><Projects /><Timeline /><Workspace /><GitHubActivity /><Contact />
          </main>
          <footer className="foot">© {new Date().getFullYear()} Sanjana. Built with React, Framer Motion, GSAP and Three.js.</footer>
        </motion.div>
      )}
    </>
  )
}
