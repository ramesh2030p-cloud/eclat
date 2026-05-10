import Hero from './components/Hero.jsx'
import Services from './components/Services.jsx'
import WhyChooseUs from './components/WhyChooseUs.jsx'
import ContactSection from './components/ContactSection.jsx'
import Footer from './components/Footer.jsx'

function App() {
  const baseUrl = import.meta.env.BASE_URL

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="site-header__inner">
          <a href={baseUrl} className="site-header__brand" aria-label="ECLAT home">
            <img src={`${baseUrl}logo/eclat_logo.png`} alt="ECLAT IT Consulting and Staffing" className="site-header__logo" />
          </a>
          <nav className="site-nav" aria-label="Primary navigation">
            <a href="#services">Services</a>
            <a href="#approach">Approach</a>
            <a href="#contact">Contact</a>
            <a href="#contact" className="site-nav__cta">Schedule a call</a>
          </nav>
        </div>
      </header>
      <div className="site-content">
        <Hero />
        <main>
          <Services />
          <WhyChooseUs />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </div>
  )
}

export default App
