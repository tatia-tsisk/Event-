import { useEffect, useRef } from 'react'
import SocialLinks from './SocialLinks'
import { program } from '../data/event'

function SpeakerModal({ speaker, onClose }) {
  const dialogRef = useRef(null)
  const talks = program.filter((item) => item.speakers?.includes(speaker.name))

  useEffect(() => {
    if (!dialogRef.current.open) dialogRef.current.showModal()
  }, [])

  const close = () => dialogRef.current.close()

  // The content fills the whole dialog, so a click on the dialog itself is a click outside it
  const handleClick = (e) => {
    if (e.target === dialogRef.current) close()
  }

  return (
    <dialog
      ref={dialogRef}
      className="modal"
      aria-labelledby="modal-name"
      onClose={onClose}
      onClick={handleClick}
    >
      <div className="modal-content">
        <button type="button" className="modal-close" aria-label="Close" onClick={close}>
          ×
        </button>
        <h3 id="modal-name">{speaker.name}</h3>
        <p className="speaker-role">{speaker.role}</p>
        <p>{speaker.fullBio}</p>
        <h4>Talks at this event</h4>
        <ul className="modal-talks">
          {talks.map((talk) => (
            <li key={talk.time}>
              <time>{talk.time}</time>
              <span>{talk.title}</span>
            </li>
          ))}
        </ul>
        <SocialLinks speaker={speaker} />
      </div>
    </dialog>
  )
}

export default SpeakerModal
