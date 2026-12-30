import './About.css'

function About() {
  return (
    <section className="about-section" id="about" aria-labelledby="about-title">
      <div className="about-text">
        <h2 className="section-title" id="about-title">
          About me <span className="arrow" aria-hidden="true" />
        </h2>
        <p className="about-lead">
          Curious by nature.<br />
          <span>Builder by choice.</span>
        </p>
        <p>
          I'm Abhishek Yadav, a full stack developer in India.
          I build web applications, mobile apps and blockchain systems.
        </p>
        <p>
          I start with a practical question, like how a trader can record
          a sale without typing. Then I prototype, test and refine the idea.
        </p>
      </div>
      <img
        className="about-collage"
        src="/images/developer-collage.webp"
        alt="A laptop and a circuit board with a handwritten note reading Code with curiosity."
        loading="lazy"
        width="1254"
        height="1254"
      />
    </section>
  )
}

export default About
