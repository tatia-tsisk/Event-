import { useLanguage } from '../LanguageContext'
import { event } from '../data/event'
import { icons } from '../data/icons'

function ShareButtons() {
  const { t } = useLanguage()
  const url = encodeURIComponent(window.location.origin + window.location.pathname)
  const text = encodeURIComponent(`${event.name}. ${t.hero.date}, ${t.hero.location}`)

  const links = [
    { site: 'Telegram', url: `https://t.me/share/url?url=${url}&text=${text}` },
    { site: 'LinkedIn', url: `https://www.linkedin.com/sharing/share-offsite/?url=${url}` },
  ]

  return (
    <div className="share">
      <p>{t.share.title}</p>
      {links.map((link) => (
        <a
          key={link.site}
          href={link.url}
          target="_blank"
          rel="noreferrer"
          aria-label={t.share.on(link.site)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d={icons[link.site]} />
          </svg>
          {link.site}
        </a>
      ))}
    </div>
  )
}

export default ShareButtons
