import Hero from './components/Hero'
import About from './components/About'
import Program from './components/Program'
import Speakers from './components/Speakers'
import Faq from './components/Faq'
import Registration from './components/Registration'
import { event } from './data/event'

function App() {
  return (
    <>
      <Hero />
      <main>
        <About />
        <Program />
        <Speakers />
        <Faq />
        <Registration />
      </main>
      <footer className="footer">
        <div className="container">
          {event.name}, {event.location}
        </div>
      </footer>
    </>
  )
}

export default App
