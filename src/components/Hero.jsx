function Hero() {
  const workstreams = [
    ['Cloud readiness', 'Architecture, migration plan, cost controls', '82%'],
    ['Security posture', 'Risk register, IAM, monitoring, compliance', '76%'],
    ['Talent pipeline', 'Cloud engineers, analysts, project leads', '91%'],
  ]

  return (
    <section className="hero-section">
      <div className="hero-copy">
        <div className="eyebrow">
          IT consulting, cloud delivery, cybersecurity, and staffing
        </div>
        <h1>
          Build, secure, and scale technology teams with confidence.
        </h1>
        <p className="hero-lede">
          ECLAT helps growing organizations modernize cloud platforms, strengthen security, and place skilled technology professionals who can deliver from day one.
        </p>
        <div className="hero-actions">
          <a href="#contact" className="button button-primary">
            Book a consultation
          </a>
          <a href="#services" className="button button-secondary">
            Explore services
          </a>
        </div>
        <dl className="hero-stats">
          <div>
            <dt>24/7</dt>
            <dd>Operational support</dd>
          </div>
          <div>
            <dt>Cloud</dt>
            <dd>Migration specialists</dd>
          </div>
          <div>
            <dt>Talent</dt>
            <dd>Consultants and staffing</dd>
          </div>
        </dl>
      </div>
      <div className="hero-panel-wrap">
        <div className="hero-panel">
          <div className="panel-header">
            <div>
              <p>Delivery Command Center</p>
              <h2>Transformation roadmap</h2>
            </div>
            <span>On track</span>
          </div>
          <div className="workstream-list">
            {workstreams.map(([title, detail, progress]) => (
              <div key={title} className="workstream-card">
                <div className="workstream-top">
                  <div>
                    <h3>{title}</h3>
                    <p>{detail}</p>
                  </div>
                  <span>{progress}</span>
                </div>
                <div className="progress-track">
                  <div className="progress-bar" style={{ width: progress }} />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="hero-outcomes">
          <div>
            <p>Primary outcome</p>
            <strong>Lower IT risk</strong>
          </div>
          <div>
            <p>Delivery model</p>
            <strong>Flexible teams</strong>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
