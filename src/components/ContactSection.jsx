function ContactSection() {
  return (
    <section id="contact" className="contact-section">
      <div className="contact-card">
        <div>
          <p className="section-kicker">Get in touch</p>
          <h2>Ready to make IT a stronger advantage for your business?</h2>
          <p className="contact-intro">
            Tell us about your initiative, delivery challenge, or hiring need. We will help you identify the right next step and the team to support it.
          </p>
          <div className="contact-methods">
            <div>
              <p>Email</p>
              <a href="mailto:info@eclatits.com">info@eclatits.com</a>
            </div>
            <div>
              <p>Phone</p>
              <a href="tel:+18005550123">+1 (800) 555-0123</a>
            </div>
          </div>
        </div>
        <div className="contact-aside">
          <h3>Start with a discovery call</h3>
          <p>
            We can discuss business goals, timeline, systems, talent needs, and immediate risks.
          </p>
          <div className="contact-actions">
            <a className="button button-primary" href="mailto:info@eclatits.com">
              Email ECLAT
            </a>
            <a className="button button-secondary" href="tel:+18005550123">
              Call now
            </a>
          </div>
          <p className="contact-note">
            For consulting engagements, staffing requests, cloud modernization, and cybersecurity advisory.
          </p>
        </div>
      </div>
    </section>
  )
}

export default ContactSection
