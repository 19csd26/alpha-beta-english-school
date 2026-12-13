import { useState } from 'react'
import { school, leaders, values, admissionSteps } from './school.js'

const links = ['About', 'Leadership', 'Affiliation', 'Admissions', 'Contact']
const address = `${school.locality}, ${school.city}, ${school.state}`
const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${school.name}, ${address}`)}`

const initials = (name) => name.split(' ').map((w) => w[0]).join('')

function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="header">
      <div className="wrap header-row">
        <a className="brand" href="#top">
          <img src="./crest.svg" alt="" width="44" height="44" />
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
            <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)}>{l}</a>
          ))}
        </nav>
      </div>
    </header>
  )
}

function Section({ id, eyebrow, title, alt, children }) {
  return (
    <section id={id} className={alt ? 'section alt' : 'section'}>
      <div className="wrap">
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        {children}
      </div>
    </section>
  )
}

export default function App() {
  return (
    <>
      <Header />
      <main id="top">
        <div className="hero">
          <div className="wrap">
            <p className="badge">Affiliated by {school.affiliation}</p>
            <h1>{school.name}</h1>
            <p className="lead">An English school in {address}, where children learn with confidence and care.</p>
            <div className="actions">
              <a className="btn primary" href="#admissions">Admission enquiry</a>
              <a className="btn" href="#contact">Find us</a>
            </div>
          </div>
        </div>

        <Section id="about" eyebrow="About us" title="Learning that starts close to home">
          <p className="intro">
            {school.name} serves families in Koiribera and the wider Namkum area of Ranchi,
            with a focus on English-medium education and the steady growth of every child.
          </p>
          <div className="grid four">
            {values.map((v) => (
              <article className="card" key={v.title}>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </article>
            ))}
          </div>
        </Section>

        <Section id="leadership" eyebrow="Our leadership" title="Who leads the school" alt>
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

        <Section id="affiliation" eyebrow="Affiliation" title={`Affiliated by ${school.affiliation}`}>
          <p className="intro">
            The school is affiliated by the {school.affiliationFull}. Please contact the school
            office for details about classes, examinations and certification.
          </p>
        </Section>

        <Section id="admissions" eyebrow="Admissions" title="How to apply" alt>
          <ol className="grid three steps">
            {admissionSteps.map((s) => (
              <li className="card" key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="contact" eyebrow="Contact" title="Visit our school">
          <address>
            <strong>{school.name}</strong><br />
            {school.locality}<br />
            {school.city}, {school.state}
            {school.phone && <><br />Phone: <a href={`tel:${school.phone}`}>{school.phone}</a></>}
            {school.email && <><br />Email: <a href={`mailto:${school.email}`}>{school.email}</a></>}
          </address>
          <a className="btn primary" href={mapUrl} target="_blank" rel="noreferrer">Open in Google Maps</a>
        </Section>
      </main>
      <footer>
        <div className="wrap">
          © {new Date().getFullYear()} {school.name}, {school.city}. Affiliated by {school.affiliation}.
        </div>
      </footer>
    </>
  )
}
