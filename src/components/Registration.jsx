import { useState } from 'react'
import Reveal from './Reveal'
import SpotsBadge from './SpotsBadge'
import { useLanguage } from '../LanguageContext'
import { event } from '../data/event'

const fields = [
  { name: 'fullName', type: 'text', autoComplete: 'name' },
  { name: 'email', type: 'email', autoComplete: 'email' },
  { name: 'company', type: 'text', autoComplete: 'organization' },
]

// Returns error codes, so the messages can follow the chosen language
function validate(values) {
  const errors = {}
  if (!values.fullName.trim()) errors.fullName = 'nameRequired'
  if (!values.email.trim()) {
    errors.email = 'emailRequired'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'emailInvalid'
  }
  if (!values.company.trim()) errors.company = 'companyRequired'
  return errors
}

function Registration({ spotsLeft, isRegistered, onRegister }) {
  const { t } = useLanguage()
  const [values, setValues] = useState({ fullName: '', email: '', company: '' })
  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    const { name, value } = e.target
    setValues({ ...values, [name]: value })
    setErrors({ ...errors, [name]: undefined })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const newErrors = validate(values)
    setErrors(newErrors)

    const firstInvalid = fields.find((field) => newErrors[field.name])
    if (firstInvalid) {
      document.getElementById(firstInvalid.name).focus()
    } else {
      onRegister()
    }
  }

  return (
    <section className="section" id="registration">
      <Reveal className="container">
        <h2>{t.registration.title}</h2>
        <SpotsBadge spotsLeft={spotsLeft} />
        <div role="status">
          {isRegistered && (
            <div className="success">
              <h3>{t.registration.successTitle}</h3>
              <p>{t.registration.successText(values.fullName.trim(), event.name)}</p>
              <p>{t.hero.date}</p>
            </div>
          )}
        </div>
        {!isRegistered && (
          <form className="form" onSubmit={handleSubmit} noValidate>
            {fields.map((field) => (
              <div key={field.name} className="form-field">
                <label htmlFor={field.name}>{t.registration.fields[field.name]}</label>
                <input
                  id={field.name}
                  name={field.name}
                  type={field.type}
                  autoComplete={field.autoComplete}
                  value={values[field.name]}
                  onChange={handleChange}
                  required
                  aria-invalid={Boolean(errors[field.name])}
                  aria-describedby={`${field.name}-error`}
                />
                <p id={`${field.name}-error`} className="form-error">
                  {t.registration.errors[errors[field.name]]}
                </p>
              </div>
            ))}
            <button type="submit" className="button">
              {t.registration.submit}
            </button>
          </form>
        )}
      </Reveal>
    </section>
  )
}

export default Registration
