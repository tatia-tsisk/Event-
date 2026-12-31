import Reveal from './Reveal'
import { useLanguage } from '../LanguageContext'

function About() {
  const { t } = useLanguage()

  return (
    <section className="section" id="about">
      <Reveal className="container">
        <h2>{t.about.title}</h2>
        <div className="about-text">
          {t.about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </Reveal>
    </section>
  )
}

export default About
