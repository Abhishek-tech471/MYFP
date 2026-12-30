import './Contact.css'

const email = 'abhishekyadav16448@gmail.com'
const year = new Date().getFullYear()

function Contact() {
  return (
    <footer className="contact-section" id="contact" aria-labelledby="contact-title">
      <div className="page-width">
        <div className="contact-layout">
          <h2 id="contact-title">
            Let's build <span className="star" aria-hidden="true" />
            <br />
            Something together.
          </h2>
          <div className="contact-details">
            <h3 className="section-title">
              Get in touch <span className="arrow" aria-hidden="true" />
            </h3>
            <p>Open to opportunities and collaborations.</p>
            <a className="contact-email" href={`mailto:${email}`}>
              {email} <span className="arrow" aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="contact-bottom">
          <small>© {year} Abhishek Yadav</small>
          <div className="contact-links">
            <a href="https://github.com/Abhishek-tech471" target="_blank" rel="noreferrer">
              GitHub <span className="arrow" aria-hidden="true" />
            </a>
            <a href="https://linkedin.com/in/@abhishek-yadav-991689242" target="_blank" rel="noreferrer">
              LinkedIn <span className="arrow" aria-hidden="true" />
            </a>
          </div>
          <a href="#home" className="back-to-top">
            Back to top <span className="arrow" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Contact
