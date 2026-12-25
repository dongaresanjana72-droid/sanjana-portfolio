import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Github, Linkedin, MessageCircle, Send } from 'lucide-react'
import { Heading, Magnetic } from './ui.jsx'
import { config } from '../config.js'

const channels = [
  config.email && [Mail, 'Email', 'mailto:' + config.email],
  config.linkedin && [Linkedin, 'LinkedIn', config.linkedin],
  (config.github || config.githubUser) && [Github, 'GitHub', config.github || 'https://github.com/' + config.githubUser],
  config.whatsapp && [MessageCircle, 'WhatsApp', 'https://wa.me/' + config.whatsapp.replace(/\D/g, '')]
].filter(Boolean)

export default function Contact() {
  const [v, setV] = useState({ name: '', email: '', message: '' })
  const [err, setErr] = useState({}); const [st, setSt] = useState({ s: 'idle', m: '' })
  const set = k => e => setV({ ...v, [k]: e.target.value })
  const validate = () => {
    const e = {}
    if (v.name.trim().length < 2) e.name = 'Enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = 'Enter a valid email address.'
    if (v.message.trim().length < 10) e.message = 'Write at least 10 characters.'
    return e
  }
  const submit = async e => {
    e.preventDefault()
    const er = validate(); setErr(er); if (Object.keys(er).length) return
    setSt({ s: 'send', m: '' })
    try {
      if (config.formEndpoint) {
        const r = await fetch(config.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(v) })
        if (!r.ok) throw new Error()
        setSt({ s: 'ok', m: 'Message sent. Thank you, I will reply soon.' }); setV({ name: '', email: '', message: '' })
      } else if (config.email) {
        window.location.href = `mailto:${config.email}?subject=${encodeURIComponent('Portfolio message from ' + v.name)}&body=${encodeURIComponent(v.message + '\n\n' + v.name + ' (' + v.email + ')')}`
        setSt({ s: 'ok', m: 'Your email app should open with the message ready to send.' })
      } else throw new Error('unset')
    } catch (x) {
      setSt({ s: 'err', m: x.message === 'unset' ? 'The contact form is not connected yet. Add a form endpoint or email in src/config.js.' : 'Message could not be sent. Please try again.' })
    }
  }
  return (
    <section id="contact" className="sec contact">
      <motion.div className="orb o1" animate={{ y: [0, -30, 0] }} transition={{ repeat: Infinity, duration: 8 }} aria-hidden />
      <motion.div className="orb o2" animate={{ y: [0, 30, 0] }} transition={{ repeat: Infinity, duration: 10 }} aria-hidden />
      <Heading>Have an Idea? Let's Create Something Amazing.</Heading>
      <div className="contact-grid">
        <ul className="channels">
          {channels.length ? channels.map(([I, l, h]) => <li key={l}><Magnetic><a className="btn ghost" href={h} target={h.startsWith('http') ? '_blank' : undefined} rel="noreferrer"><I size={18} /> {l}</a></Magnetic></li>)
            : <li className="sub">Contact links appear here once you add them in src/config.js.</li>}
        </ul>
        <form className="glass form" onSubmit={submit} noValidate>
          {[['name', 'Name', 'text'], ['email', 'Email', 'email']].map(([k, l, t]) => (
            <label key={k}>{l}<input type={t} value={v[k]} onChange={set(k)} aria-invalid={!!err[k]} aria-describedby={k + '-e'} autoComplete={k} /><small id={k + '-e'} role="alert">{err[k]}</small></label>
          ))}
          <label>Message<textarea rows="5" value={v.message} onChange={set('message')} aria-invalid={!!err.message} aria-describedby="message-e" /><small id="message-e" role="alert">{err.message}</small></label>
          <button className="btn primary" disabled={st.s === 'send'}>{st.s === 'send' ? 'Sending…' : 'Send message'} <Send size={16} /></button>
          {st.m && <p className={'status ' + st.s} role="status">{st.m}</p>}
        </form>
      </div>
    </section>
  )
}
