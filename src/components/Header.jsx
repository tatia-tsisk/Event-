import { useLanguage } from '../LanguageContext'
import { event } from '../data/event'

const languages = [
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'ka', label: 'ქარ', name: 'ქართული' },
  { code: 'pl', label: 'PL', name: 'Polski' },
  { code: 'uk', label: 'УКР', name: 'Українська' },
  { code: 'es', label: 'ES', name: 'Español' },
]

function Header() {
  const { language, setLanguage, t } = useLanguage()

  return (
    <header className="header">
      <div className="container header-content">
        <span className="header-name">{event.name}</span>
        <div className="language-switcher" role="group" aria-label={t.languageSwitcher}>
          {languages.map((item) => (
            <button
              key={item.code}
              type="button"
              lang={item.code}
              title={item.name}
              aria-label={item.name}
              aria-pressed={language === item.code}
              onClick={() => setLanguage(item.code)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </header>
  )
}

export default Header
