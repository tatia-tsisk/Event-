import { useLanguage } from '../LanguageContext'
import { event } from '../data/event'

function SpotsBadge({ spotsLeft }) {
  const { t, plural } = useLanguage()
  const percentTaken = ((event.capacity - spotsLeft) / event.capacity) * 100

  return (
    <div className="spots">
      <p>{plural(t.spotsLeft, spotsLeft)(spotsLeft)}</p>
      <div className="spots-bar" aria-hidden="true">
        <div style={{ width: `${percentTaken}%` }} />
      </div>
    </div>
  )
}

export default SpotsBadge
