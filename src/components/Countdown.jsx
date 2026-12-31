import { useEffect, useState } from 'react'
import { useLanguage } from '../LanguageContext'
import { event } from '../data/event'

const startTime = new Date(event.startsAt).getTime()

function Countdown() {
  const { language, t } = useLanguage()
  const [now, setNow] = useState(Date.now())

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(timer)
  }, [])

  const secondsLeft = Math.ceil((startTime - now) / 1000)

  if (secondsLeft <= 0) {
    return <p className="countdown-started">{t.countdown.started}</p>
  }

  // Some languages have several plural forms, e.g. Polish: 1 minuta, 2 minuty, 5 minut
  const plural = new Intl.PluralRules(language)
  const getLabel = (forms, value) => forms[plural.select(value)] ?? forms.other

  const units = [
    { forms: t.countdown.days, value: Math.floor(secondsLeft / 86400) },
    { forms: t.countdown.hours, value: Math.floor(secondsLeft / 3600) % 24 },
    { forms: t.countdown.minutes, value: Math.floor(secondsLeft / 60) % 60 },
    { forms: t.countdown.seconds, value: secondsLeft % 60 },
  ]

  return (
    <div className="countdown" role="timer" aria-label={t.countdown.label}>
      {units.map((unit, index) => (
        <div key={index}>
          <span className="countdown-number">{String(unit.value).padStart(2, '0')}</span>
          <span className="countdown-label">{getLabel(unit.forms, unit.value)}</span>
        </div>
      ))}
    </div>
  )
}

export default Countdown
