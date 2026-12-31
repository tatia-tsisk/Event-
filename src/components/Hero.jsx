import Countdown from './Countdown'
import { event } from '../data/event'

function Hero() {
  const scrollToRegistration = () => {
    document.getElementById('registration').scrollIntoView()
  }

  return (
    <header className="hero">
      <div className="container">
        <h1>{event.name}</h1>
        <p className="hero-tagline">{event.tagline}</p>
        <p className="hero-details">
          <span>{event.date}</span>
          <span>{event.location}</span>
        </p>
        <Countdown />
        <button type="button" className="button" onClick={scrollToRegistration}>
          Register Now
        </button>
      </div>
    </header>
  )
}

export default Hero
