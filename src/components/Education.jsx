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
    <section className="education-section page-width" id="education" aria-labelledby="education-title">
      <h2 className="section-title" id="education-title">
        Education <span className="arrow" aria-hidden="true" />
      </h2>
      <ol className="education-list">
        {education.map(({ period, program, institution, detail }) => (
          <li key={program}>
            <p className="eyebrow">{period}</p>
            <h3>{program}</h3>
            <p>{institution}</p>
            <p className="education-detail">{detail}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default Education
