import './Achievements.css'

const achievements = [
  {
    event: 'Blockchain Nexus',
    campus: 'IIT Kanpur',
    description:
      'Built a blockchain-based medicine tracker that uses QR codes to verify medicines across the supply chain.',
  },
  {
    event: 'Blockathon',
    campus: 'IIT Roorkee',
    description:
      'Built a decentralized platform that optimizes documents, extracts data and stores files on IPFS.',
  },
]

function Achievements() {
  return (
    <section className="achievements-section page-width" id="achievements" aria-label="Achievements">
      <h2 className="achievements-quote">
        <span>“What if?”</span><br />
        Got me here.
      </h2>
      <ul className="achievements-list">
        {achievements.map(({ event, campus, description }) => (
          <li key={event}>
            <div>
              <p className="eyebrow">{campus}</p>
              <h3>{event}</h3>
              <p className="achievement-description">{description}</p>
            </div>
            <p className="achievement-place"><span>3rd</span> Place</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Achievements
