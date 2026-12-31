import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Program from './components/Program'
import Speakers from './components/Speakers'
import Gallery from './components/Gallery'
import Faq from './components/Faq'
import Registration from './components/Registration'
import { useLanguage } from './LanguageContext'
import { event } from './data/event'

function App() {
  const { t } = useLanguage()

  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Program />
        <Speakers />
        <Gallery />
        <Faq />
        <Registration />
      </main>
      <footer className="footer">
        <div className="container">
          {event.name}, {t.hero.location}
        </div>
      </footer>
    </>
  )
}

export default App
