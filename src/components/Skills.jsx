import './Skills.css'

const skillGroups = [
  {
    title: 'Frontend',
    skills: ['React', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Redux'],
  },
  {
    title: 'Mobile',
    skills: ['Flutter', 'Dart', 'React Native'],
  },
  {
    title: 'Backend & database',
    skills: ['Node.js', 'Firebase', 'Supabase', 'SQL', 'Oracle', 'Drift'],
  },
  {
    title: 'Blockchain',
    skills: ['Solidity', 'Ethereum', 'Smart Contracts', 'Web3', 'IPFS'],
  },
  {
    title: 'Languages & tools',
    skills: ['Python', 'Java', 'Git', 'GitHub', 'VS Code', 'Vite'],
  },
]

function Skills() {
  return (
    <section className="skills-section" id="skills" aria-labelledby="skills-title">
      <h2 className="section-title" id="skills-title">
        Tech stack <span className="arrow" aria-hidden="true" />
      </h2>
      <dl className="skill-groups">
        {skillGroups.map(({ title, skills }) => (
          <div className="skill-group" key={title}>
            <dt className="eyebrow">{title}</dt>
            <dd>{skills.join(' · ')}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

export default Skills
