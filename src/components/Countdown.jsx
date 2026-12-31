import { useEffect, useState } from 'react'
import { event } from '../data/event'

const startTime = new Date(event.startsAt).getTime()

function Countdown() {
  const [now, setNow] = useState(Date.now())

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(timer)
  }, [])

  const secondsLeft = Math.ceil((startTime - now) / 1000)

  if (secondsLeft <= 0) {
    return <p className="countdown-started">Event Started!</p>
  }

  const units = [
    { label: 'Days', value: Math.floor(secondsLeft / 86400) },
    { label: 'Hours', value: Math.floor(secondsLeft / 3600) % 24 },
    { label: 'Minutes', value: Math.floor(secondsLeft / 60) % 60 },
    { label: 'Seconds', value: secondsLeft % 60 },
  ]

  return (
    <div className="countdown" role="timer" aria-label="Time until the event starts">
      {units.map((unit) => (
        <div key={unit.label}>
          <span className="countdown-number">{String(unit.value).padStart(2, '0')}</span>
          <span className="countdown-label">{unit.label}</span>
        </div>
      ))}
    </div>
  )
}

export default Countdown
