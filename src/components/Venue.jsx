import Reveal from './Reveal'
import { useLanguage } from '../LanguageContext'
import { event } from '../data/event'

const query = encodeURIComponent(event.mapQuery)

function Venue() {
  const { language, t } = useLanguage()

  return (
    <section className="section section-alt" id="venue">
      <Reveal className="container">
        <h2>{t.venue.title}</h2>
        <div className="venue-details">
          <p>{t.hero.location}</p>
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${query}`}
            target="_blank"
            rel="noreferrer"
          >
            {t.venue.openMap}
          </a>
        </div>
        {/* The key reloads the map in the new language without adding a step to the Back button */}
        <iframe
          key={language}
          className="venue-map"
          title={t.venue.mapTitle}
          src={`https://maps.google.com/maps?q=${query}&z=13&hl=${language}&output=embed`}
          loading="lazy"
        />
      </Reveal>
    </section>
  )
}

export default Venue
