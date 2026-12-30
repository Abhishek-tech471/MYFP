import Portrait from '../components/Portrait'
import './Hero.css'

function Hero() {
  return (
    <header className="hero" id="home">
      <div className="hero-inner">
        <div className="hero-layout">
          <div className="hero-top eyebrow">
            <span>Portfolio — 2026</span>
            <span>Full stack developer</span>
          </div>

          <h1 className="hero-heading">
            Building <span>Digital</span> Experiences
          </h1>

          <div className="hero-visual">
            <Portrait alt="Abhishek Yadav" fetchPriority="high" />
            <div className="hero-note" aria-hidden="true">
              Ideas<br />into reality <span className="arrow" />
            </div>
            <span className="hero-side-label eyebrow">Developer · Builder · Problem solver</span>
            <span className="hero-star star" aria-hidden="true" />
          </div>

          <div className="hero-intro">
            <p className="eyebrow">Hello, I'm Abhishek</p>
            <p className="hero-description">
              I turn ideas into digital products through code, creativity and curiosity.
            </p>
            <div className="hero-actions">
              <a href="#work" className="primary-link">
                Explore my work <span className="arrow" aria-hidden="true" />
              </a>
              <a href="#contact">Get in touch</a>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Hero
