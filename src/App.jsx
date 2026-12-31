import { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Program from './components/Program'
import Speakers from './components/Speakers'
import Gallery from './components/Gallery'
import Faq from './components/Faq'
import Venue from './components/Venue'
import Registration from './components/Registration'
import ShareButtons from './components/ShareButtons'
import { useLanguage } from './LanguageContext'
import { event } from './data/event'

function App() {
  const { t } = useLanguage()
  const [isRegistered, setIsRegistered] = useState(false)
  const spotsLeft = event.capacity - event.registered - (isRegistered ? 1 : 0)

  return (
    <>
      <Header />
      <main>
        <Hero spotsLeft={spotsLeft} />
        <About />
        <Program />
        <Speakers />
        <Gallery />
        <Faq />
        <Venue />
        <Registration
          spotsLeft={spotsLeft}
          isRegistered={isRegistered}
          onRegister={() => setIsRegistered(true)}
        />
      </main>
      <footer className="footer">
        <div className="container footer-content">
          <p>
            {event.name}, {t.hero.location}
          </p>
          <ShareButtons />
        </div>
      </footer>
    </>
  )
}

export default App
