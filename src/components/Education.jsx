import './Education.css'

const education = [
  {
    period: '2023 — Present',
    program: 'B.Tech in Computer Science',
    institution: 'GLA University, Mathura',
    detail: 'Blockchain specialization',
  },
  {
    period: 'Class XII',
    program: 'Senior Secondary (PCM)',
    institution: 'Saraswati Vidya Mandir, Etah',
    detail: '75.8%',
  },
  {
    period: 'Class X',
    program: 'Secondary Education',
    institution: 'Saraswati Vidya Mandir, Etah',
    detail: '87.1%',
  },
]

function Education() {
  return (
    <section className="education-section page-width" id="education" aria-label="Education">
      <h2 className="education-quote">
        <span className="star" aria-hidden="true" />
        <span>“I learn best<br />by building.”</span>
      </h2>
      <ol className="education-list">
        {education.map(({ period, program, institution, detail }) => (
          <li key={program}>
            <p className="eyebrow">{period}</p>
            <div>
              <h3>{program}</h3>
              <p>{institution}</p>
            </div>
            <p className="education-detail">{detail}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default Education
