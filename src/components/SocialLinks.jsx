import { useLanguage } from '../LanguageContext'
import { icons } from '../data/icons'

function SocialLinks({ speaker }) {
  const { t } = useLanguage()
  const links = [
    { site: 'LinkedIn', url: speaker.linkedin },
    { site: 'X', url: speaker.x },
  ]

  return (
    <div className="social-links">
      {links.map((link) => (
        <a
          key={link.site}
          href={link.url}
          target="_blank"
          rel="noreferrer"
          aria-label={t.speakers.profile(speaker.name, link.site)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d={icons[link.site]} />
          </svg>
        </a>
      ))}
    </div>
  )
}

export default SocialLinks
