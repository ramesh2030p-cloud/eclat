const principles = [
  {
    title: 'Business-first discovery',
    text: 'We clarify business goals, operational constraints, and risk before recommending platforms or people.',
  },
  {
    title: 'Senior-led execution',
    text: 'Experienced consultants stay close to architecture, delivery planning, stakeholder alignment, and quality.',
  },
  {
    title: 'Transparent delivery',
    text: 'Clear roadmaps, measurable milestones, and practical documentation keep teams aligned after launch.',
  },
]

function WhyChooseUs() {
  return (
    <section id="approach" className="approach-section">
      <div className="approach-grid">
        <div>
          <p className="section-kicker section-kicker-light">Our approach</p>
          <h2>A consulting partner that makes complex IT decisions easier.</h2>
          <p>
            ECLAT brings consulting, engineering, operations, and staffing together so leaders can move faster without losing control.
          </p>
        </div>
        <div className="principle-list">
          {principles.map((item) => (
            <article key={item.title} className="principle-card">
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </div>
      <div className="process-row">
        <div>
          <strong>01</strong>
          <p>Assess current state</p>
        </div>
        <div>
          <strong>02</strong>
          <p>Design the roadmap</p>
        </div>
        <div>
          <strong>03</strong>
          <p>Deliver and improve</p>
        </div>
      </div>
    </section>
  )
}

export default WhyChooseUs
