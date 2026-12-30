import { useRef } from 'react'
import './Projects.css'

const projects = [
  {
    name: 'VyapaarMitra',
    title: <>Vyapaar<br />Mitra</>,
    category: 'Mobile app',
    field: 'Agricultural commerce',
    image: 'vyapaarmitra',
    description:
      'A voice-first app that helps rural traders record purchases, track sales and manage stock.',
    tech: ['Flutter', 'Dart', 'Drift', 'Offline STT/TTS'],
  },
  {
    name: 'KagZaat',
    category: 'Web3',
    field: 'Document management',
    image: 'kagzaat',
    description:
      'A decentralized platform for storing documents on IPFS and accessing them with QR codes.',
    tech: ['React', 'IPFS', 'Firebase', 'Blockchain'],
  },
  {
    name: 'Healthcare Trace',
    title: <>Healthcare<br />Trace</>,
    category: 'Blockchain',
    field: 'Healthcare',
    image: 'healthcare-trace',
    description:
      'A medicine tracking system that uses blockchain to verify products across the pharmaceutical supply chain.',
    tech: ['React', 'Ethereum', 'Smart Contracts', 'QR'],
  },
  {
    name: 'Decentralized Markets',
    title: <>Decentralized<br />Markets</>,
    category: 'Web3',
    field: 'Smart contracts',
    image: 'decentralized-markets',
    description:
      'An exploration of how smart contracts can power prediction markets and crowdfunding campaigns.',
    tech: ['Solidity', 'Ethereum', 'Web3', 'Smart Contracts'],
  },
]

function Project({ project, index }) {
  const dialog = useRef(null)
  const titleId = `${project.image}-title`
  const image = (
    <img
      src={`/images/${project.image}.webp`}
      alt=""
      width="1536"
      height="1024"
      loading="lazy"
    />
  )

  return (
    <article className={`project project-${project.image}`}>
      <button
        className="project-cover"
        type="button"
        aria-haspopup="dialog"
        aria-label={`View ${project.name}`}
        onClick={() => dialog.current.showModal()}
      >
        {image}
        <span className="project-number" aria-hidden="true">0{index + 1}</span>
        <span className="project-name">{project.title ?? project.name}</span>
        <span className="eyebrow">
          {project.category}<br />{project.field}
        </span>
        <span className="project-open" aria-hidden="true"><span className="arrow" /></span>
        <span className="project-preview" aria-hidden="true">
          <span className="preview-title">
            {project.name} <span className="arrow" />
          </span>
          <span className="preview-description">{project.description}</span>
          <span className="project-tech">
            {project.tech.map((technology) => (
              <span key={technology}>{technology}</span>
            ))}
          </span>
        </span>
      </button>

      <dialog
        ref={dialog}
        className="project-dialog"
        aria-labelledby={titleId}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current.close()
        }}
      >
        <div className="project-details">
          <button className="project-close" type="button" aria-label="Close project" onClick={() => dialog.current.close()}>
            ×
          </button>
          {image}
          <div className="project-copy">
            <p className="eyebrow">{project.category} · {project.field}</p>
            <h3 id={titleId}>{project.name}</h3>
            <p>{project.description}</p>
            <ul className="project-tech" aria-label="Technologies">
              {project.tech.map((technology) => (
                <li key={technology}>{technology}</li>
              ))}
            </ul>
          </div>
        </div>
      </dialog>
    </article>
  )
}

function Projects() {
  return (
    <section className="projects-section page-width" id="work" aria-labelledby="work-title">
      <div className="projects-header">
        <h2 className="section-title" id="work-title">
          Selected work <span className="arrow" aria-hidden="true" />
        </h2>
        <a className="eyebrow" href="https://github.com/Abhishek-tech471" target="_blank" rel="noreferrer">
          GitHub <span className="arrow" aria-hidden="true" />
        </a>
      </div>
      <div className="projects-list">
        {projects.map((project, index) => (
          <Project key={project.name} project={project} index={index} />
        ))}
      </div>
    </section>
  )
}

export default Projects
