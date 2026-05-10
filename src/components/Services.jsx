const services = [
  {
    title: 'Cloud Strategy & Migration',
    description: 'Assess, plan, migrate, and optimize cloud platforms with governance, automation, and cost visibility built in.',
  },
  {
    title: 'Cybersecurity & Compliance',
    description: 'Strengthen identity, endpoint, network, and compliance programs with pragmatic controls your teams can sustain.',
  },
  {
    title: 'IT Staffing & Talent Solutions',
    description: 'Place vetted technology professionals for contract, contract-to-hire, and project-based delivery needs.',
  },
  {
    title: 'Application Modernization',
    description: 'Upgrade legacy systems, improve reliability, and accelerate delivery through modern engineering practices.',
  },
  {
    title: 'Data & Business Intelligence',
    description: 'Turn operational data into trusted reporting, analytics, and decision support for business leaders.',
  },
  {
    title: 'Managed IT Operations',
    description: 'Stabilize infrastructure, support users, monitor systems, and improve service levels with disciplined operations.',
  },
]

function Services() {
  return (
    <section id="services" className="section services-section">
      <div className="section-heading split-heading">
        <div>
          <p className="section-kicker">Services</p>
          <h2>Practical technology services for measurable business outcomes.</h2>
        </div>
        <p>
          Strategy is only useful when it becomes delivery. Our consultants pair planning with execution, adoption, and ongoing improvement.
        </p>
      </div>
      <div className="service-grid">
        {services.map((service, index) => (
          <article key={service.title} className="service-card">
            <div className="service-number">
              {String(index + 1).padStart(2, '0')}
            </div>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Services
