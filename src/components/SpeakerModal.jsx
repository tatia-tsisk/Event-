import Modal from './Modal'
import SocialLinks from './SocialLinks'
import { useLanguage } from '../LanguageContext'
import { program } from '../data/event'

function SpeakerModal({ speaker, onClose }) {
  const { t } = useLanguage()
  const { role, fullBio } = t.speakers.people[speaker.id]
  const talks = program
    .map((item, index) => ({ ...item, title: t.program.sessions[index].title }))
    .filter((item) => item.speakers.includes(speaker.id))

  return (
    <Modal labelledBy="modal-name" onClose={onClose}>
      <h3 id="modal-name">{speaker.name}</h3>
      <p className="speaker-role">{role}</p>
      <p>{fullBio}</p>
      <h4>{t.speakers.talks}</h4>
      <ul className="modal-talks">
        {talks.map((talk) => (
          <li key={talk.time}>
            <time>{talk.time}</time>
            <span>{talk.title}</span>
          </li>
        ))}
      </ul>
      <SocialLinks speaker={speaker} />
    </Modal>
  )
}

export default SpeakerModal
