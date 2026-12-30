import { useEffect, useRef, useState } from 'react'
import PageHero from '../components/PageHero'
import SectionHead from '../components/SectionHead'
import LocationMap from '../components/LocationMap'
import { COMPANY } from '../data'

const INFO_CARDS = [
  {
    icon: '📍',
    title: 'Head Office',
    delay: '0s',
    body: (
      <>
        GROUND, 1ST &amp; 2ND, AS-01, A-Block
        <br />
        Govindpuram Hapur Road
        <br />
        Ghaziabad, Uttar Pradesh - 201013
        <br />
        <span className="gst-badge">GST: {COMPANY.gst}</span>
      </>
    ),
  },
  {
    icon: '📞',
    title: 'Phone',
    delay: '0.1s',
    body: (
      <strong>
        <a href={COMPANY.phoneHref}>{COMPANY.phone}</a>
      </strong>
    ),
  },
  {
    icon: '✉️',
    title: 'Email',
    delay: '0.2s',
    body: (
      <strong>
        <a href={'mailto:' + COMPANY.email}>{COMPANY.email}</a>
      </strong>
    ),
  },
]

export default function Contact() {
  const [sent, setSent] = useState(false)
  const formRef = useRef(null)
  const timerRef = useRef(null)

  useEffect(
    () => () => {
      clearTimeout(timerRef.current)
    },
    [],
  )

  const onSubmit = (e) => {
    e.preventDefault()
    const form = formRef.current
    if (form && !form.reportValidity()) return
    if (form) form.reset()
    setSent(true)
    clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => setSent(false), 8000)
  }

  return (
    <>
      <PageHero
        size="sm"
        title="Contact Us"
        text="Enquire now for pricing, specifications and bulk orders — or visit our office in Govindpuram, Ghaziabad."
      />

      {/* ============ CONTACT INFO ============ */}
      <section className="section">
        <div className="container">
          <div className="grid grid--3">
            {INFO_CARDS.map((c) => (
              <div className="card" key={c.title} data-fx="reveal" data-fx-delay={c.delay}>
                <div className="icon-badge">{c.icon}</div>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ FIND US (MAP) ============ */}
      <section className="section section--tint" id="find-us">
        <div className="container">
          <SectionHead title="Find Us" text="Here is where you will find us — tap “Get Directions” for turn-by-turn navigation." />
          <div data-fx="zoom">
            <LocationMap />
          </div>
        </div>
      </section>

      {/* ============ ENQUIRY FORM ============ */}
      <section className="section">
        <div className="container">
          <SectionHead title="Enquire Now" text="Fill in the details below and we will contact you." />
          <div className="form" data-fx="zoom">
            <form ref={formRef} onSubmit={onSubmit} aria-label="Enquiry form">
              <div className="form-row">
                <div>
                  <label htmlFor="name">Name</label>
                  <input type="text" id="name" name="name" placeholder="Your name" required autoComplete="name" />
                </div>
                <div>
                  <label htmlFor="email">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="your.email@example.com"
                    required
                    autoComplete="email"
                  />
                </div>
              </div>
              <div className="form-row" style={{ marginTop: 18 }}>
                <div>
                  <label htmlFor="phone">Phone No.</label>
                  <input type="tel" id="phone" name="phone" placeholder="+91 00000 00000" autoComplete="tel" />
                </div>
                <div>
                  <label htmlFor="subject">Subject</label>
                  <input type="text" id="subject" name="subject" placeholder="e.g. F 580 quotation" />
                </div>
              </div>
              <div style={{ marginTop: 18 }}>
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" placeholder="Tell us about your requirement..."></textarea>
              </div>
              <button type="submit" className="btn btn--primary">
                Submit
              </button>
            </form>
            <div
              className={'form-success' + (sent ? ' is-visible' : '')}
              id="form-success"
              role="status"
              aria-live="polite"
            >
              {sent ? 'Thank you! Your enquiry has been submitted. We will contact you shortly.' : ''}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
