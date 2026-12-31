import { createContext, useContext, useEffect, useState } from 'react'
import en from './translations/en'
import ka from './translations/ka'
import pl from './translations/pl'
import uk from './translations/uk'
import es from './translations/es'

const translations = { en, ka, pl, uk, es }

const LanguageContext = createContext(null)

// Some browsers block storage; the page then simply starts in English
function getSavedLanguage() {
  try {
    const saved = localStorage.getItem('language')
    return Object.hasOwn(translations, saved) ? saved : 'en'
  } catch {
    return 'en'
  }
}

function saveLanguage(language) {
  try {
    localStorage.setItem('language', language)
  } catch {
    // The choice just won't be remembered
  }
}

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(getSavedLanguage)
  const t = translations[language]

  // Some languages have several plural forms, e.g. Polish: 1 minuta, 2 minuty, 5 minut
  const plural = (forms, value) =>
    forms[new Intl.PluralRules(language).select(value)] ?? forms.other

  useEffect(() => {
    document.documentElement.lang = language
    document.title = t.pageTitle
    saveLanguage(language)
  }, [language, t])

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, plural }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  return useContext(LanguageContext)
}
