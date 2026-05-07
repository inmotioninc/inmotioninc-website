import React from 'react'

const services = [
  {
    title: 'Truckload Freight',
    text: 'Dependable full truckload transportation with professional scheduling, careful handling, and on-time delivery.'
  },
  {
    title: 'Expedited Shipping',
    text: 'Fast-response support for time-sensitive freight that needs a reliable carrier and clear communication.'
  },
  {
    title: 'Dedicated Routes',
    text: 'Consistent recurring lanes and customer-specific route support for brokers, shippers, and commercial clients.'
  },
  {
    title: 'Regional & Interstate Hauling',
    text: 'Flexible freight coverage throughout Illinois, the Midwest, and additional nationwide lanes based on customer needs.'
  },
  {
    title: 'Dispatch & Shipment Support',
    text: 'Professional updates, responsive dispatch communication, and dependable coordination from pickup to delivery.'
  },
  {
    title: 'Contract Freight Support',
    text: 'Reliable transportation capacity for ongoing freight relationships and recurring business opportunities.'
  }
]

const reasons = [
  {
    title: 'Reliable Communication',
    text: 'We keep customers informed with timely updates, clear scheduling, and responsive dispatch support.'
  },
  {
    title: 'Safety-Focused Operations',
    text: 'We prioritize compliance, professional handling, and consistent service standards throughout every shipment.'
  },
  {
    title: 'Professional Service',
    text: 'InMotion Inc is built around dependability, professionalism, and a strong commitment to customer relationships.'
  },
  {
    title: 'Responsive Dispatch',
    text: 'When freight needs move quickly, we respond with practical scheduling and dependable transportation support.'
  }
]

const coverage = [
  'Local, regional, and interstate freight coverage',
  'Midwest routes with flexible nationwide support',
  'Single shipments and recurring contract freight',
  'Point-to-point, scheduled, and time-sensitive support'
]

export default function App() {
  return (
    <div>
      <div className="topbar">
        <div className="container topbar-inner">
          <div className="topbar-left">
            <span>USDOT 4422613</span>
            <span>MC 1738979</span>
            <span>FMCSA Compliant Operations</span>
          </div>
          <div className="topbar-right">
            <a href="tel:7084809696">(708) 480-9696</a>
            <a href="mailto:Dispatch@inmotioninc.net">Dispatch@inmotioninc.net</a>
          </div>
        </div>
      </div>

      <header className="header">
        <div className="container nav">
          <div>
            <div className="logo">InMotion Inc</div>
            <div className="sublogo">Professional Freight Carrier</div>
          </div>
          <nav className="nav-links">
            <a href="#services">Services</a>
            <a href="#why-us">Why Us</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>
          <a className="btn btn-primary" href="#contact">Request a Quote</a>
        </div>
      </header>

      <section className="hero">
        <div className="container hero-grid">
          <div>
            <div className="eyebrow dark">Dependable transportation support for businesses that need consistency</div>
            <h1>Reliable Freight Solutions for Illinois, the Midwest, and Beyond.</h1>
            <p className="hero-text">
              InMotion Inc provides dependable freight transportation, responsive dispatch support, and professional service for brokers,
              shippers, and commercial customers across Illinois, the Midwest, and nationwide.
            </p>
            <div className="hero-actions">
              <a className="btn btn-accent" href="#contact">Get a Free Quote</a>
              <a className="btn btn-outline" href="#services">View Services</a>
            </div>
            <div className="stats">
              <div className="stat-card">
                <div className="stat-label">Coverage</div>
                <div className="stat-value">Illinois + Midwest + Nationwide</div>
              </div>
              <div className="stat-card">
                <div className="stat-label">Support</div>
                <div className="stat-value">Responsive Dispatch</div>
              </div>
              <div className="stat-card">
                <div className="stat-label">Focus</div>
                <div className="stat-value">Safe, On-Time Service</div>
              </div>
            </div>
          </div>
          <div className="hero-panel">
            <div className="panel-title">Why InMotion Inc</div>
            <div className="feature-box">
              <h3>Reliable Freight Services</h3>
              <p>Truckload, expedited shipments, dedicated lanes, and flexible regional or interstate transportation support.</p>
            </div>
            <div className="feature-box">
              <h3>Professional Communication</h3>
              <p>We provide clear updates, practical scheduling, and dependable service throughout the transportation process.</p>
            </div>
            <div className="feature-box">
              <h3>Commercial Freight Support</h3>
              <p>Built to support brokers, shippers, and recurring freight relationships with professionalism and consistency.</p>
            </div>
            <div className="callout">
              <div className="callout-small">Need a quote now?</div>
              <div className="callout-phone">(708) 480-9696</div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="services">
        <div className="container">
          <div className="section-intro">
            <div className="eyebrow">What We Do</div>
            <h2>Freight services built around communication, timing, and safe delivery</h2>
            <p>
              InMotion Inc supports brokers, shippers, and commercial clients with dependable transportation services designed to keep
              freight moving efficiently.
            </p>
          </div>
          <div className="card-grid">
            {services.map((service) => (
              <div className="card" key={service.title}>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-light" id="why-us">
        <div className="container">
          <div className="section-intro">
            <div className="eyebrow">Why Choose Us</div>
            <h2>Built on communication, dependability, and service</h2>
            <p>
              InMotion Inc is committed to professional service, clear updates, and reliable freight execution from pickup through delivery.
            </p>
          </div>
          <div className="split-grid">
            {reasons.map((reason) => (
              <div className="card" key={reason.title}>
                <h3>{reason.title}</h3>
                <p>{reason.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container two-up">
          <div className="dark-panel">
            <div className="eyebrow dark">Compliance & Coverage</div>
            <h2>Ready to support commercial freight and shipping needs</h2>
            <p>
              InMotion Inc combines active authority, responsive communication, and dependable transportation support for brokers,
              shippers, and contract freight customers.
            </p>
            <div className="info-grid">
              <div className="info-card"><span>USDOT Number</span><strong>USDOT 4422613</strong></div>
              <div className="info-card"><span>MC Number</span><strong>MC 1738979</strong></div>
              <div className="info-card"><span>Headquarters</span><strong>Tinley Park, Illinois</strong></div>
              <div className="info-card"><span>Business Type</span><strong>Commercial Freight Carrier</strong></div>
            </div>
          </div>
          <div className="card large-card">
            <div className="eyebrow">Service Area</div>
            <h2>Based in Tinley Park, serving regional and interstate lanes</h2>
            <p>
              We support freight opportunities throughout Illinois, surrounding Midwest markets, and additional interstate lanes based on
              customer needs and scheduling.
            </p>
            <ul className="bullet-list">
              {coverage.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section section-light" id="about">
        <div className="container two-up">
          <div className="card large-card">
            <div className="eyebrow">Company Snapshot</div>
            <div className="info-grid light-info">
              <div className="mini-stat"><span>Carrier Profile</span><strong>Professional Freight Carrier</strong></div>
              <div className="mini-stat"><span>Headquarters</span><strong>Tinley Park, Illinois</strong></div>
              <div className="mini-stat"><span>Service Type</span><strong>Freight Transportation</strong></div>
              <div className="mini-stat"><span>Approach</span><strong>Responsive & Reliable</strong></div>
            </div>
          </div>
          <div className="card large-card">
            <div className="eyebrow">About Us</div>
            <h2>A dependable carrier focused on service, timing, and communication.</h2>
            <p>
              Based in Tinley Park, Illinois, InMotion Inc is focused on reliable freight movement, strong communication, and on-time
              service. We work hard to help customers move loads efficiently while maintaining the professionalism, safety standards,
              and responsiveness they expect from a trusted transportation partner.
            </p>
            <p>
              InMotion Inc is built to support customers who need a transportation partner that communicates clearly, operates
              professionally, and takes delivery commitments seriously. From quote requests to final delivery, our focus is on dependable
              service and long-term business relationships.
            </p>
          </div>
        </div>
      </section>

      <section className="section" id="contact">
        <div className="container two-up">
          <div className="contact-panel">
            <div className="eyebrow">Ready to Move Freight?</div>
            <h2>Request a quote and start the conversation</h2>
            <p>Reach out to InMotion Inc for quote requests, lane opportunities, recurring freight needs, or general dispatch inquiries.</p>
            <div className="contact-list">
              <div><strong>Phone:</strong> <a href="tel:7084809696">(708) 480-9696</a></div>
              <div><strong>Email:</strong> <a href="mailto:Dispatch@inmotioninc.net">Dispatch@inmotioninc.net</a></div>
              <div><strong>Address:</strong> 7108 166th St, Tinley Park, IL 60477</div>
            </div>
          </div>
          <div className="card large-card">
            <div className="eyebrow">Sample Quote Form</div>
            <h2>Tell InMotion Inc about your shipment</h2>
            <form className="quote-form" onSubmit={(e) => e.preventDefault()}>
              <input placeholder="Company Name" />
              <input placeholder="Contact Name" />
              <input placeholder="Phone Number" />
              <input placeholder="Email Address" />
              <input placeholder="Pickup Location" />
              <input placeholder="Delivery Location" />
              <textarea rows="5" placeholder="Freight type, weight, timing, lane, and any special requirements"></textarea>
              <button className="btn btn-primary" type="submit">Submit Quote Request</button>
            </form>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer-grid">
          <div>
            <div className="logo footer-logo">InMotion Inc</div>
            <p>Dependable freight support with a focus on communication, safety, and professional service.</p>
          </div>
          <div>
            <h3>Services</h3>
            <p>Truckload Freight</p>
            <p>Dedicated Routes</p>
            <p>Expedited Shipping</p>
            <p>Regional & Interstate Hauling</p>
          </div>
          <div>
            <h3>Contact</h3>
            <p>(708) 480-9696</p>
            <p>Dispatch@inmotioninc.net</p>
            <p>7108 166th St, Tinley Park, IL 60477</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
