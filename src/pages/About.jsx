import PageHero from '../components/PageHero'
import SectionHead from '../components/SectionHead'
import CtaBand from '../components/CtaBand'
import LocationMap from '../components/LocationMap'
import { COMPANY, asset } from '../data'

const OVERVIEW = [
  {
    title: 'Design & Manufacturing',
    fx: 'slide-left',
    delay: '0s',
    text: 'We the representative of the company put emphasis on and improve business model and manufacturing technology in order to ensure more value to customers, thus realizing the growth of the company.',
  },
  {
    title: 'Quality Focus',
    fx: 'slide-right',
    delay: '0.1s',
    text: 'We being a trusted importer and supplier of technology advanced machines, pay huge focus over quality. Each offered machine is examined on various functionality and quality parameters.',
  },
  {
    title: 'Warehousing',
    fx: 'slide-left',
    delay: '0s',
    text: 'We have voluminous warehousing facility where offered line is well-kept by us in large storage systems till transit period.',
  },
  {
    title: 'World-Leading Technology',
    fx: 'slide-right',
    delay: '0.1s',
    text: 'We continue to follow world-leading technology suitable to the company and engineering technologies which aim to increase productivity.',
  },
]

export default function About() {
  return (
    <>
      <PageHero
        size="lg"
        title="About Us"
        text="Niyatech Engineers Pvt Ltd engages in the design, manufacture and service of a comprehensive range of marking & coding machines."
      />

      {/* ============ COMPANY OVERVIEW ============ */}
      <section className="section section--tint">
        <div className="container">
          <SectionHead
            title="Company Overview"
            text="Our business entity has adopted several customers-focused approaches which aids in keeping clients happy for longer-run."
          />
          <div className="card about-brand-card" data-fx="zoom">
            <img src={asset('/logo.png')} alt="Niyatech Engineers - Speed | Precision | Technology" />
            <h3>Niyatech Engineers Pvt Ltd</h3>
            <p>Ghaziabad, Uttar Pradesh, India</p>
          </div>
          <div className="grid grid--2">
            {OVERVIEW.slice(0, 2).map((c) => (
              <div className="card" key={c.title} data-fx={c.fx} data-fx-delay={c.delay}>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </div>
            ))}
          </div>
          <div className="grid grid--2" style={{ marginTop: 26 }}>
            {OVERVIEW.slice(2).map((c) => (
              <div className="card" key={c.title} data-fx={c.fx} data-fx-delay={c.delay}>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </div>
            ))}
          </div>
          <div className="card" style={{ marginTop: 26 }} data-fx="zoom">
            <h3>Our Promise</h3>
            <p>
              Each offered machine is examined on various functionality and quality parameters. We are committed to provide best
              quality product and services to our customers.
            </p>
          </div>
        </div>
      </section>

      {/* ============ ADDRESS / CONTACT INFO ============ */}
      <section className="section" id="contact-info">
        <div className="container">
          <SectionHead title="Contact Details" text="Head office location, phone and e-mail." />
          <div className="grid grid--3">
            <div className="card" data-fx="reveal">
              <h3>Head Office</h3>
              <p>
                GROUND, 1ST &amp; 2ND, AS-01, A-Block
                <br />
                Govindpuram Hapur Road
                <br />
                Ghaziabad, Uttar Pradesh - 201013
                <br />
                <span className="gst-badge">GST: {COMPANY.gst}</span>
              </p>
            </div>
            <div className="card" data-fx="reveal" data-fx-delay="0.1s">
              <h3>Phone</h3>
              <p>
                <strong>
                  <a href={COMPANY.phoneHref}>{COMPANY.phone}</a>
                </strong>
              </p>
            </div>
            <div className="card" data-fx="reveal" data-fx-delay="0.2s">
              <h3>Email</h3>
              <p>
                <strong>
                  <a href={'mailto:' + COMPANY.email}>{COMPANY.email}</a>
                </strong>
              </p>
            </div>
          </div>
          <div style={{ marginTop: 26 }} data-fx="zoom">
            <LocationMap />
          </div>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section className="section section--tint">
        <div className="container">
          <CtaBand
            title="Interested in Our Machines?"
            text="Visit our product pages or drop us a message."
            primary={{ label: 'View Products', href: '#/products' }}
            secondary={{ label: 'Contact Us', href: '#/contact' }}
          />
        </div>
      </section>
    </>
  )
}
