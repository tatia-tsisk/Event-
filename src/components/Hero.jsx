import Countdown from './Countdown'
import { useLanguage } from '../LanguageContext'
import { event } from '../data/event'

function Hero() {
  const { t } = useLanguage()

  const scrollToRegistration = () => {
    document.getElementById('registration').scrollIntoView()
  }

  return (
    <section className="hero">
      <div className="container">
        <h1>{event.name}</h1>
        <p className="hero-tagline">{t.hero.tagline}</p>
        <p className="hero-details">
          <span>{t.hero.date}</span>
          <span>{t.hero.location}</span>
        </p>
        <Countdown />
        <button type="button" className="button" onClick={scrollToRegistration}>
          {t.hero.register}
        </button>
      </div>
    </section>
  )
}

export default Hero
