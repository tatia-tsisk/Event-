import { useState } from 'react'
import Lightbox from './Lightbox'
import Reveal from './Reveal'
import { useLanguage } from '../LanguageContext'
import { photos } from '../data/event'

function Gallery() {
  const { t } = useLanguage()
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <section className="section section-alt" id="gallery">
      <Reveal className="container">
        <h2>{t.gallery.title}</h2>
        <ul className="gallery-grid">
          {photos.map((photo, index) => (
            <li key={photo.id}>
              <button
                type="button"
                className="gallery-photo"
                aria-label={t.gallery.enlarge(t.gallery.captions[index])}
                aria-haspopup="dialog"
                onClick={() => setOpenIndex(index)}
              >
                <img src={photo.small} alt="" width="600" height="400" loading="lazy" />
              </button>
            </li>
          ))}
        </ul>
      </Reveal>
      {openIndex !== null && (
        <Lightbox index={openIndex} onChange={setOpenIndex} onClose={() => setOpenIndex(null)} />
      )}
    </section>
  )
}

export default Gallery
