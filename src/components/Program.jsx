import Reveal from './Reveal'
import { useLanguage } from '../LanguageContext'
import { program } from '../data/event'

function Program() {
  const { t } = useLanguage()

  return (
    <section className="section section-alt" id="program">
      <Reveal className="container">
        <h2>{t.program.title}</h2>
        <ol className="timeline">
          {program.map((item, index) => (
            <li key={item.time} className="timeline-item">
              <time className="timeline-time">{item.time}</time>
              <div className="timeline-content">
                <h3>{t.program.sessions[index].title}</h3>
                <p>{t.program.sessions[index].details}</p>
              </div>
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  )
}

export default Program
