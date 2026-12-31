import { useState } from 'react'
import Reveal from './Reveal'
import { useLanguage } from '../LanguageContext'

function Faq() {
  const { t } = useLanguage()
  const [openIndex, setOpenIndex] = useState(null)

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="section" id="faq">
      <Reveal className="container">
        <h2>{t.faq.title}</h2>
        <div className="faq-list">
          {t.faq.items.map((item, index) => {
            const isOpen = openIndex === index
            return (
              <div key={item.question} className="faq-item">
                <h3>
                  <button
                    type="button"
                    className="faq-question"
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${index}`}
                    onClick={() => toggle(index)}
                  >
                    {item.question}
                    <span className="faq-icon" aria-hidden="true">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                </h3>
                <p id={`faq-answer-${index}`} className="faq-answer" hidden={!isOpen}>
                  {item.answer}
                </p>
              </div>
            )
          })}
        </div>
      </Reveal>
    </section>
  )
}

export default Faq
