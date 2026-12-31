import { speakers } from '../data/event'

function getInitials(name) {
  return name
    .split(' ')
    .map((word) => word[0])
    .join('')
}

function Speakers() {
  return (
    <section className="section" id="speakers">
      <div className="container">
        <h2>Speakers</h2>
        <ul className="speaker-grid">
          {speakers.map((speaker) => (
            <li key={speaker.name} className="speaker-card">
              <div className="speaker-avatar" aria-hidden="true">
                {getInitials(speaker.name)}
              </div>
              <h3>{speaker.name}</h3>
              <p className="speaker-role">{speaker.role}</p>
              <p>{speaker.bio}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Speakers
