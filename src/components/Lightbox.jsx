import Modal from './Modal'
import { useLanguage } from '../LanguageContext'
import { photos } from '../data/event'

function Lightbox({ index, onChange, onClose }) {
  const { t } = useLanguage()
  const photo = photos[index]
  const caption = t.gallery.captions[index]

  const showPrevious = () => onChange((index - 1 + photos.length) % photos.length)
  const showNext = () => onChange((index + 1) % photos.length)

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') showPrevious()
    if (e.key === 'ArrowRight') showNext()
  }

  return (
    <Modal
      className="lightbox"
      labelledBy="lightbox-caption"
      onClose={onClose}
      onKeyDown={handleKeyDown}
    >
      {/* The small photo stays in the background until the large one has loaded */}
      <img
        key={photo.id}
        className="lightbox-photo"
        src={photo.large}
        alt={caption}
        style={{ backgroundImage: `url(${photo.small})` }}
      />
      <div className="lightbox-bar">
        <button type="button" aria-label={t.gallery.previous} onClick={showPrevious}>
          ‹
        </button>
        <p aria-live="polite">
          <span id="lightbox-caption">{caption}</span>
          <span className="lightbox-count">
            {index + 1} / {photos.length}
          </span>
        </p>
        <button type="button" aria-label={t.gallery.next} onClick={showNext}>
          ›
        </button>
      </div>
    </Modal>
  )
}

export default Lightbox
