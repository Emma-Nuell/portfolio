import { ArrowUpRight, Maximize2, Ticket } from 'lucide-react'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import catalogue from '../assets/cartsy/marketplace-catalogue.webp'

const eventUrl = 'https://cartsy.ng/events/nimelssa'
const imageBase = `${import.meta.env.BASE_URL}images/`

const marketplaceSteps = [
  ['Open a storefront', 'Student sellers and nearby businesses get a branded store link to share. Sellers manage listings, variants, stock, and orders from the Seller Center.'],
  ['Find something nearby', 'Shoppers browse products across sellers and filter by category. Listings can be open to everyone or reserved for the campus community.'],
  ['Place an order', 'Shoppers can check out online or ask a vendor a question on WhatsApp. Sellers can offer campus pickup or delivery.'],
]

const steps = [
  {
    title: 'Event page',
    detail: 'Guests found the screening details and chose how many tickets to buy.',
    file: '01-event-ticket-selection.png',
    alt: 'Nimelssa Movie Night page with screening details and two tickets selected',
    width: 1440,
    height: 1707,
  },
  {
    title: 'Booking confirmation',
    detail: 'One payment through Bachs covered a group booking of up to seven tickets.',
    file: '02-booking-confirmed.png',
    alt: 'Booking confirmation with a paid total and two demo entry codes',
    width: 540,
    height: 1228,
  },
  {
    title: 'Ticket email',
    detail: 'Every admission got its own entry code by email and on the confirmation page.',
    file: '03-ticket-email.png',
    alt: 'Ticket email with event details, separate demo entry codes, and a payment summary',
    width: 660,
    height: 865,
  },
  {
    title: 'Door check-in',
    detail: 'Staff found the booking and marked each ticket as used once.',
    file: '04-staff-admission.png',
    alt: 'Staff check-in screen showing one demo ticket admitted and one awaiting check-in',
    width: 1200,
    height: 850,
  },
]

function CartsyScreenshot({ title, file, alt, width, height, className = '' }) {
  const src = imageBase + file

  return (
    <a className={`cartsy-screenshot ${className}`} href={src} target="_blank" rel="noopener noreferrer" aria-label={`Open ${title} screenshot in a new tab`}>
      <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
      <span className="cartsy-screenshot-icon" aria-hidden="true"><Maximize2 size={16} /></span>
    </a>
  )
}

function CartsyStep({ step, index }) {
  const item = useRef(null)
  const inView = useInView(item, { once: true, amount: 0.35 })

  return (
    <li className="cartsy-step" ref={item} data-entered={inView} style={{ '--step-delay': `${index * 155}ms` }}>
      <div className="cartsy-step-node" aria-hidden="true" />
      <CartsyScreenshot className="cartsy-step-media" title={step.title} file={step.file} alt={step.alt} width={step.width} height={step.height} />
      <h5>{step.title}</h5>
      <p>{step.detail}</p>
    </li>
  )
}

export default function CartsyCaseStudy() {
  const market = useRef(null)
  const workflow = useRef(null)
  const marketInView = useInView(market, { once: true, amount: 0.35 })
  const inView = useInView(workflow, { once: true, amount: 0.2 })

  return (
    <article id="project-cartsy" className="cartsy-feature" aria-labelledby="cartsy-title">
      <div className="cartsy-intro">
        <div className="cartsy-copy">
          <p className="cartsy-meta"><span aria-hidden="true" /> Live marketplace <span aria-hidden="true">/</span> Founder &amp; developer</p>
          <h3 id="cartsy-title">Cartsy</h3>
          <p className="cartsy-lede">A marketplace built around campus.</p>
          <p className="cartsy-description">
            I founded Cartsy at ABUAD to give student businesses and nearby vendors one place to list their products
            and give students a way to find and order what they need around campus.
          </p>
          <div className="cartsy-links">
            <a href="https://cartsy.ng" target="_blank" rel="noopener noreferrer">Visit marketplace <ArrowUpRight size={17} aria-hidden="true" /></a>
            <a href="https://seller.cartsy.ng/apply" target="_blank" rel="noopener noreferrer">See seller tools <ArrowUpRight size={17} aria-hidden="true" /></a>
          </div>
        </div>
        <div className="cartsy-market-proof">
          <div className="cartsy-growth">
            <strong>300+</strong>
            <span>users in about five months</span>
          </div>
          <figure>
            <img src={catalogue} width="993" height="412" alt="Cartsy’s product catalogue with vendor names, prices, and product cards" loading="lazy" />
            <figcaption>Early marketplace catalogue</figcaption>
          </figure>
        </div>
      </div>

      <div className="cartsy-market" ref={market} data-entered={marketInView}>
        <h4>From storefront to order</h4>
        <ol className="cartsy-market-steps">
          {marketplaceSteps.map(([title, detail], index) => (
            <li key={title} style={{ '--step-delay': `${index * 145}ms` }}>
              <h5>{title}</h5>
              <p>{detail}</p>
            </li>
          ))}
        </ol>
        <div className="cartsy-market-detail">
          <p className="cartsy-ownership">
            <strong>What I built.</strong> I owned the React interface, the Node.js and Express APIs,
            the MongoDB data model, and the marketplace’s Paystack checkout integration.
            Cartsy is still growing, and the platform now also offers service listings and event ticketing.
          </p>
          <figure className="cartsy-seller-preview">
            <CartsyScreenshot
              title="Seller Center order details"
              file="seller-center.webp"
              alt="Cartsy Seller Center showing products in an order, payment status, and shipping actions"
              width={1325}
              height={425}
            />
            <figcaption>Seller Center order details</figcaption>
          </figure>
        </div>
      </div>

      <div className="cartsy-event">
        <div>
          <h4>Taking Cartsy to the door</h4>
          <p className="cartsy-description">
            For Nimelssa Movie Night, Cartsy handled group bookings, emailed a code for each admission,
            and gave door staff a way to check each guest in once.
          </p>
          <div className="cartsy-links">
            <a href={eventUrl} target="_blank" rel="noopener noreferrer">Event showcase <ArrowUpRight size={17} aria-hidden="true" /></a>
          </div>
        </div>
        <div className="cartsy-ticket">
          <div className="cartsy-ticket-top">
            <Ticket size={21} aria-hidden="true" />
            <span>Ticketing by Cartsy</span>
          </div>
          <p>Nimelssa<br />Movie Night</p>
          <div className="cartsy-ticket-bottom">
            <span>ABUAD Planetarium</span>
            <time dateTime="2026-10-31">31 Oct 2026</time>
          </div>
        </div>
      </div>

      <div className="cartsy-workflow" ref={workflow} data-entered={inView}>
        <h4>From booking to the door</h4>
        <p className="cartsy-workflow-caption">Screenshots from a demo booking with test entry codes.</p>
        <ol className="cartsy-steps">
          {steps.map((step, index) => (
            <CartsyStep key={step.title} step={step} index={index} />
          ))}
        </ol>
      </div>
    </article>
  )
}
