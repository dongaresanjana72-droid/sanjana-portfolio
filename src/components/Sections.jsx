import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Code2, Palette, Braces, Atom, Server, Database, GitBranch, Github, GraduationCap, Briefcase, Compass, Target, X, ExternalLink } from 'lucide-react'
import { Heading, Reveal, Tilt } from './ui.jsx'
import { config, projects, skillGroups } from '../config.js'
gsap.registerPlugin(ScrollTrigger)

const icons = { HTML5: Code2, CSS3: Palette, JavaScript: Braces, 'React.js': Atom, 'Node.js': Server, SQL: Database, Git: GitBranch, GitHub: Github }
const Sep = () => { const r = useRef(); useEffect(() => { const t = gsap.fromTo(r.current, { scaleX: 0 }, { scaleX: 1, scrollTrigger: { trigger: r.current, start: 'top 90%', end: 'top 50%', scrub: true } }); return () => { t.scrollTrigger?.kill(); t.kill() } }, []); return <div ref={r} className="sep" aria-hidden /> }

export function About() {
  const cards = [
    [GraduationCap, 'Education', 'B.Tech in Information Technology, graduating 2027 (currently pursuing).'],
    [Briefcase, 'Internship', 'Completed the Codveda internship.'],
    [Compass, 'Development interests', 'Modern, responsive and interactive web applications.'],
    [Target, 'Career goals', 'Grow into a Full Stack Developer building useful products.']
  ]
  return (
    <section id="about" className="sec">
      <Heading>More Than Just Code. I Create Experiences.</Heading>
      <Reveal><p className="lead">I'm a B.Tech Information Technology student passionate about creating modern, responsive and interactive digital experiences. I enjoy learning new technologies, solving problems and turning ideas into working web applications. I've completed my Codveda internship and keep sharpening my skills through practical projects.</p></Reveal>
      <div className="grid4">
        {cards.map(([I, t, d], i) => <Reveal key={t} delay={i * 0.08}><Tilt className="glass card"><I className="ic" /><h3>{t}</h3><p>{d}</p></Tilt></Reveal>)}
      </div>
      <Sep />
    </section>
  )
}

export function Skills() {
  const [hover, setHover] = useState(null)
  const all = skillGroups.flatMap(g => g.items.map(it => ({ ...it, g })))
  const hubLines = skillGroups.map(g => [50, 50, ...g.pos])
  const itemLines = all.map(it => [...it.g.pos, ...it.pos])
  return (
    <section id="skills" className="sec">
      <Heading>My Skills Universe.</Heading>
      <Reveal>
        <div className="universe" role="group" aria-label="Skills universe">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
            {[...hubLines, ...itemLines].map((l, i) => <line key={i} x1={l[0]} y1={l[1]} x2={l[2]} y2={l[3]} className={'wire' + (hover && itemLines[i - hubLines.length] && all[i - hubLines.length]?.n === hover.n ? ' hot' : '')} vectorEffect="non-scaling-stroke" />)}
          </svg>
          <div className="node hub" style={{ left: '50%', top: '50%' }}>Skills</div>
          {skillGroups.map(g => <div key={g.id} className="node grp" style={{ left: g.pos[0] + '%', top: g.pos[1] + '%' }}>{g.name}</div>)}
          {all.map(it => {
            const I = icons[it.n] || Code2
            return (
              <button key={it.n} className="node tech" style={{ left: it.pos[0] + '%', top: it.pos[1] + '%' }}
                onMouseEnter={() => setHover(it)} onFocus={() => setHover(it)} onMouseLeave={() => setHover(null)} onBlur={() => setHover(null)}>
                <I size={18} /> {it.n}
              </button>
            )
          })}
          <p className="uni-info" aria-live="polite">{hover ? `${hover.n}: ${hover.d}` : 'Hover or focus a node to explore.'}</p>
        </div>
      </Reveal>
    </section>
  )
}

export function Explorer() {
  const [g, setG] = useState(skillGroups[0])
  return (
    <section id="explorer" className="sec">
      <Heading>Tech Explorer.</Heading>
      <div className="tabs" role="tablist">
        {skillGroups.map(s => <button key={s.id} role="tab" aria-selected={g.id === s.id} className={g.id === s.id ? 'on' : ''} onClick={() => setG(s)}>{s.name}</button>)}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={g.id} className="grid4" initial={{ opacity: 0, rotateX: -25 }} animate={{ opacity: 1, rotateX: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
          {g.items.map(it => { const I = icons[it.n] || Code2; return <Tilt key={it.n} className="glass card"><I className="ic" /><h3>{it.n}</h3><p>{it.d}</p></Tilt> })}
        </motion.div>
      </AnimatePresence>
    </section>
  )
}

function Preview({ p, i }) {
  return (
    <div className="preview" style={{ '--h': i * 70 }}>
      <svg viewBox="0 0 400 220" aria-hidden><defs><linearGradient id={'g' + i} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#2563EB" /><stop offset="1" stopColor={i % 2 ? '#22D3EE' : '#8B5CF6'} /></linearGradient></defs>
        <rect width="400" height="220" fill={`url(#g${i})`} opacity=".35" />
        <g fill="none" stroke="#F8FAFC" strokeOpacity=".5"><circle cx="300" cy="110" r="70" /><circle cx="300" cy="110" r="40" /><path d="M20 180h200M20 160h140" /></g>
        <text x="24" y="70" fill="#F8FAFC" fontSize="22" fontFamily="Sora" fontWeight="700">{p.title.length > 22 ? p.title.slice(0, 22) + '…' : p.title}</text></svg>
      {p.screenshot && <img src={p.screenshot} alt={p.title + ' screenshot'} loading="lazy" />}
    </div>
  )
}

export function Projects() {
  const [open, setOpen] = useState(null)
  useEffect(() => { const k = e => e.key === 'Escape' && setOpen(null); window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k) }, [])
  return (
    <section id="projects" className="sec">
      <Heading>Things I've Built.</Heading>
      <div className="grid2">
        {projects.map((p, i) => (
          <Reveal key={p.id} delay={(i % 2) * 0.1}>
            <Tilt className="glass proj" max={8}>
              <Preview p={p} i={i} />
              <h3>{p.title}</h3><p className="sub">{p.sub}</p><p>{p.text}</p>
              {p.tags.length > 0 && <ul className="tags">{p.tags.map(t => <li key={t}>{t}</li>)}</ul>}
              <div className="row">
                {p.github && <a className="link" href={p.github} target="_blank" rel="noreferrer"><Github size={16} /> GitHub</a>}
                {p.live && <a className="link" href={p.live} target="_blank" rel="noreferrer"><ExternalLink size={16} /> Live demo</a>}
                <button className="link" onClick={() => setOpen(p)}>View details</button>
              </div>
            </Tilt>
          </Reveal>
        ))}
      </div>
      <AnimatePresence>
        {open && (
          <motion.div className="modal-bg" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)}>
            <motion.div className="glass modal" role="dialog" aria-modal="true" aria-label={open.title} initial={{ y: 40, scale: 0.95 }} animate={{ y: 0, scale: 1 }} exit={{ y: 40, opacity: 0 }} onClick={e => e.stopPropagation()}>
              <button className="close" aria-label="Close details" onClick={() => setOpen(null)} autoFocus><X /></button>
              <Preview p={open} i={projects.indexOf(open)} />
              <h3>{open.title}</h3><p className="sub">{open.sub}</p><p>{open.text}</p>
              {open.tags.length > 0 && <ul className="tags">{open.tags.map(t => <li key={t}>{t}</li>)}</ul>}
              <div className="row">
                {open.github && <a className="link" href={open.github} target="_blank" rel="noreferrer">GitHub</a>}
                {open.live && <a className="link" href={open.live} target="_blank" rel="noreferrer">Live demo</a>}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

const steps = [
  { I: GraduationCap, t: 'B.Tech Information Technology', m: '2027 (pursuing)', d: 'Studying Information Technology while building practical web projects.' },
  { I: Briefcase, t: 'Codveda Internship', m: 'Completed', d: 'Completed an internship at Codveda, applying web development skills to practical work.' }
]
export function Timeline() {
  const line = useRef(); const root = useRef()
  useEffect(() => {
    const t = gsap.fromTo(line.current, { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top 70%', end: 'bottom 70%', scrub: true } })
    return () => { t.scrollTrigger?.kill(); t.kill() }
  }, [])
  const [j, setJ] = useState(0)
  const journey = skillGroups.map(g => ({ n: g.name, d: g.items.map(i => i.n).join(', ') }))
  return (
    <section id="journey" className="sec">
      <Heading>Experience and Education.</Heading>
      <div className="timeline" ref={root}>
        <i className="tl-line" ref={line} aria-hidden />
        {steps.map((s, i) => (
          <motion.article key={s.t} className={'tl-item ' + (i % 2 ? 'r' : 'l')} initial={{ opacity: 0, rotateY: i % 2 ? 40 : -40, x: i % 2 ? 60 : -60 }} whileInView={{ opacity: 1, rotateY: 0, x: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.8 }}>
            <div className="glass card"><s.I className="ic" /><h3>{s.t}</h3><p className="sub">{s.m}</p><p>{s.d}</p></div>
            <span className="dot" aria-hidden />
          </motion.article>
        ))}
      </div>
      <h3 className="h3">My Development Journey</h3>
      <div className="journey">
        {journey.map((s, i) => <button key={s.n} className={i === j ? 'on' : ''} onClick={() => setJ(i)}>{s.n}</button>)}
        <AnimatePresence mode="wait"><motion.p key={j} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>{journey[j].n}: {journey[j].d}</motion.p></AnimatePresence>
      </div>
    </section>
  )
}

const code = `const sanjana = {
  role: 'Aspiring Full Stack Developer',
  studying: 'B.Tech Information Technology',
  stack: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Node.js', 'SQL'],
  tools: ['Git', 'GitHub'],
  build() { return 'Digital experiences that matter' }
}`
export function Workspace() {
  const [n, setN] = useState(0)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setN(code.length); return }
    const t = setInterval(() => setN(v => (v >= code.length + 40 ? 0 : v + 1)), 45)
    return () => clearInterval(t)
  }, [])
  return (
    <section id="workspace" className="sec">
      <Heading>Developer Workspace.</Heading>
      <Reveal>
        <div className="editor" role="img" aria-label="Animated code snippet describing Sanjana's stack">
          <div className="ed-bar"><i /><i /><i /><span>sanjana.js</span></div>
          <pre><code>{code.slice(0, n)}<span className="caret" /></code></pre>
        </div>
      </Reveal>
    </section>
  )
}

export function GitHubActivity() {
  const [s, setS] = useState({ state: config.githubUser ? 'load' : 'off' })
  useEffect(() => {
    if (!config.githubUser) return
    const u = encodeURIComponent(config.githubUser)
    Promise.all([fetch(`https://api.github.com/users/${u}`), fetch(`https://api.github.com/users/${u}/repos?sort=pushed&per_page=6`)])
      .then(async ([a, b]) => { if (!a.ok || !b.ok) throw new Error(); setS({ state: 'ok', user: await a.json(), repos: await b.json() }) })
      .catch(() => setS({ state: 'err' }))
  }, [])
  return (
    <section id="github" className="sec">
      <Heading>GitHub Activity.</Heading>
      {s.state === 'off' && <p className="lead">Live GitHub data appears here once a username is set in <code>src/config.js</code>.</p>}
      {s.state === 'load' && <p className="lead">Loading GitHub data…</p>}
      {s.state === 'err' && <p className="lead" role="alert">GitHub data could not be loaded right now. Check the username or try again later.</p>}
      {s.state === 'ok' && (
        <>
          <p className="lead">{s.user.public_repos} public repositories, {s.user.followers} followers.</p>
          <div className="grid2">{s.repos.map(r => <a key={r.id} className="glass card link-card" href={r.html_url} target="_blank" rel="noreferrer"><h3>{r.name}</h3><p>{r.description || 'No description.'}</p><p className="sub">{r.language || ''}</p></a>)}</div>
        </>
      )}
    </section>
  )
}
