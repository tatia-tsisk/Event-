import { useState } from 'react'
import SocialLinks from './SocialLinks'
import SpeakerModal from './SpeakerModal'
import { speakers } from '../data/event'

function getInitials(name) {
  return name
    .split(' ')
    .map((word) => word[0])
    .join('')
}

function Speakers() {
  const [selected, setSelected] = useState(null)

  return (
    <section className="section" id="speakers">
      <div className="container">
        <h2>Speakers</h2>
        <ul className="speaker-grid">
          {speakers.map((speaker) => (
            <li key={speaker.name} className="speaker-card">
              <div className="speaker-summary">
                <div className="speaker-avatar" aria-hidden="true">
                  {getInitials(speaker.name)}
                </div>
                <h3>{speaker.name}</h3>
                <p className="speaker-role">{speaker.role}</p>
                <p>{speaker.bio}</p>
              </div>
              <p className="speaker-full-bio" aria-hidden="true">
                {speaker.fullBio}
              </p>
              {/* Invisible button covering the card, so a click anywhere opens the details */}
              <button
                type="button"
                className="speaker-open"
                aria-label={`More about ${speaker.name}`}
                aria-haspopup="dialog"
                onClick={() => setSelected(speaker)}
              />
              <SocialLinks speaker={speaker} />
            </li>
          ))}
        </ul>
      </div>
      {selected && <SpeakerModal speaker={selected} onClose={() => setSelected(null)} />}
    </section>
  )
}

export default Speakers
