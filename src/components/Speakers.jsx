import { useState } from 'react'
import Reveal from './Reveal'
import SocialLinks from './SocialLinks'
import SpeakerModal from './SpeakerModal'
import { useLanguage } from '../LanguageContext'
import { speakers } from '../data/event'

function getInitials(name) {
  return name
    .split(' ')
    .map((word) => word[0])
    .join('')
}

function Speakers() {
  const { t } = useLanguage()
  const [selected, setSelected] = useState(null)

  return (
    <section className="section" id="speakers">
      <Reveal className="container">
        <h2>{t.speakers.title}</h2>
        <ul className="speaker-grid">
          {speakers.map((speaker) => (
            <li key={speaker.name} className="speaker-card">
              <div className="speaker-summary">
                <div className="speaker-avatar" aria-hidden="true">
                  {getInitials(speaker.name)}
                </div>
                <h3>{speaker.name}</h3>
                <p className="speaker-role">{t.speakers.people[speaker.id].role}</p>
                <p>{t.speakers.people[speaker.id].bio}</p>
              </div>
              <p className="speaker-full-bio" aria-hidden="true">
                {t.speakers.people[speaker.id].fullBio}
              </p>
              {/* Invisible button covering the card, so a click anywhere opens the details */}
              <button
                type="button"
                className="speaker-open"
                aria-label={t.speakers.more(speaker.name)}
                aria-haspopup="dialog"
                onClick={() => setSelected(speaker)}
              />
              <SocialLinks speaker={speaker} />
            </li>
          ))}
        </ul>
      </Reveal>
      {selected && <SpeakerModal speaker={selected} onClose={() => setSelected(null)} />}
    </section>
  )
}

export default Speakers
