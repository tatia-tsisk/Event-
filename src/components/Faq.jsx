import { useState } from 'react'
import { faq } from '../data/event'

function Faq() {
  const [openIndex, setOpenIndex] = useState(null)

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="section section-alt" id="faq">
      <div className="container">
        <h2>Questions and answers</h2>
        <div className="faq-list">
          {faq.map((item, index) => {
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
      </div>
    </section>
  )
}

export default Faq
