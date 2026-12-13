import { useEffect, useState } from 'react'
import { school, leaders, values, admissionSteps, alphabet } from './school.js'
import { celebrate, useReveal, useScrollState } from './effects.js'
import FunCorner from './FunCorner.jsx'

const links = ['About', 'Fun Corner', 'Leadership', 'Affiliation', 'Admissions', 'Contact']
const toId = (l) => l.toLowerCase().replace(' ', '-')
const address = `${school.locality}, ${school.city}, ${school.state} - ${school.pin}`

const initials = (name) => name.split(' ').map((w) => w[0]).join('')

function Header() {
  const [open, setOpen] = useState(false)
  const { progress, active } = useScrollState(links.map(toId))
  return (
    <header className="header">
      <div className="progress" style={{ transform: `scaleX(${progress})` }} />
      <div className="wrap header-row">
        <a className="brand" href="#top">
          <img src="./emblem.png" alt="" width="52" height="52" />
          <span>
            <strong>{school.name}</strong>
            <small>{school.locality}, {school.city}</small>
          </span>
        </a>
        <button className="menu" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'}
        </button>
        <nav id="nav" className={open ? 'open' : ''}>
          {links.map((l) => (
            <a key={l} href={`#${toId(l)}`} className={active === toId(l) ? 'active' : ''} onClick={() => setOpen(false)}>{l}</a>
          ))}
        </nav>
      </div>
    </header>
  )
}

function Section({ id, eyebrow, title, alt, children }) {
  return (
    <section id={id} className={alt ? 'section alt' : 'section'}>
      <div className="wrap reveal">
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        {children}
      </div>
    </section>
  )
}

const greetings = ['Learn', 'Play', 'Grow', 'Shine']

function Hero() {
  const [word, setWord] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setWord((w) => (w + 1) % greetings.length), 2000)
    return () => clearInterval(t)
  }, [])
  return (
    <div className="hero">
      {['🎈', '✏️', '📚', '⭐', '🪁', '🎨'].map((e, i) => (
        <span key={e} className={`float f${i}`} aria-hidden="true">{e}</span>
      ))}
      <div className="wrap hero-grid">
        <div>
          <p className="badge">Affiliated by {school.affiliation} · Estd {school.established}</p>
          <h1>{school.name}</h1>
          <p className="rotator">Come, let’s <span key={word}>{greetings[word]}</span>!</p>
          <p className="lead">An English school in {address}, where children learn with confidence and care.</p>
          <div className="actions">
            <a className="btn primary" href="#admissions">Admission enquiry</a>
            <a className="btn" href="#fun-corner">Play and learn</a>
          </div>
        </div>
        <button className="crest" onClick={celebrate} aria-label="Celebrate">
          <img src="./logo.jpg" alt={`Logo of ${school.name}`} width="1000" height="1000" />
          <small>Tap the logo 🎉</small>
        </button>
      </div>
    </div>
  )
}

export default function App() {
  useReveal()
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <div className="motto">
          <strong lang="sa">{school.motto}</strong>
          <span>{school.mottoMeaning}</span>
        </div>

        <Section id="about" eyebrow="About us" title="Learning that starts close to home">
          <p className="intro">
            {school.name} serves families in Koiribera and the wider Namkum area of Ranchi,
            with a focus on English-medium education and the steady growth of every child.
          </p>
          <div className="grid four">
            {values.map((v) => (
              <article className="card value" key={v.title}>
                <span className="icon" aria-hidden="true">{v.icon}</span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </article>
            ))}
          </div>
        </Section>

        <Section id="fun-corner" eyebrow="Fun corner" title="Play and learn" alt>
          <FunCorner alphabet={alphabet} />
        </Section>

        <Section id="leadership" eyebrow="Our leadership" title="Who leads the school">
          <div className="grid two">
            {leaders.map((p) => (
              <article className="card person" key={p.name}>
                <span className="avatar" aria-hidden="true">{initials(p.name)}</span>
                <div>
                  <h3>{p.name}</h3>
                  <p>{p.role}</p>
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="affiliation" eyebrow="Affiliation" title={`Affiliated by ${school.affiliation}`} alt>
          <p className="intro">
            The school is affiliated by the {school.affiliationFull}. Please contact the school
            office for details about classes, examinations and certification.
          </p>
        </Section>

        <Section id="admissions" eyebrow="Admissions" title="How to apply">
          <ol className="grid three steps">
            {admissionSteps.map((s) => (
              <li className="card" key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="contact" eyebrow="Contact" title="Visit our school" alt>
          <address>
            <strong>{school.name}</strong><br />
            {school.locality}<br />
            {school.city}, {school.state} - {school.pin}
            <br />Mobile:{' '}
            {school.phones.map((p, i) => (
              <span key={p}>{i > 0 && ', '}<a href={`tel:+91${p}`}>{p}</a></span>
            ))}
            {school.email && <><br />Email: <a href={`mailto:${school.email}`}>{school.email}</a></>}
          </address>
          <a className="btn primary" href={school.mapUrl} target="_blank" rel="noreferrer">Open in Google Maps</a>
        </Section>
      </main>
      <footer>
        <div className="wrap">
          © {new Date().getFullYear()} {school.name}, {school.city}. Affiliated by {school.affiliation}.
        </div>
      </footer>
      <a className="call" href={`tel:+91${school.phones[0]}`} aria-label="Call the school">📞</a>
    </>
  )
}
