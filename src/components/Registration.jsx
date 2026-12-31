import { useState } from 'react'
import { event } from '../data/event'

const fields = [
  { name: 'fullName', label: 'Full Name', type: 'text', autoComplete: 'name' },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
  { name: 'company', label: 'Company', type: 'text', autoComplete: 'organization' },
]

function validate(values) {
  const errors = {}
  if (!values.fullName.trim()) errors.fullName = 'Please enter your full name.'
  if (!values.email.trim()) {
    errors.email = 'Please enter your email.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email, like name@example.com.'
  }
  if (!values.company.trim()) errors.company = 'Please enter your company.'
  return errors
}

function Registration() {
  const [values, setValues] = useState({ fullName: '', email: '', company: '' })
  const [errors, setErrors] = useState({})
  const [isRegistered, setIsRegistered] = useState(false)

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
      setIsRegistered(true)
    }
  }

  return (
    <section className="section" id="registration">
      <div className="container">
        <h2>Register</h2>
        <div role="status">
          {isRegistered && (
            <div className="success">
              <h3>You're registered!</h3>
              <p>
                Thanks, {values.fullName.trim()}. See you at {event.name} on {event.date}.
              </p>
            </div>
          )}
        </div>
        {!isRegistered && (
          <form className="form" onSubmit={handleSubmit} noValidate>
            {fields.map((field) => (
              <div key={field.name} className="form-field">
                <label htmlFor={field.name}>{field.label}</label>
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
                  {errors[field.name]}
                </p>
              </div>
            ))}
            <button type="submit" className="button">
              Complete registration
            </button>
          </form>
        )}
      </div>
    </section>
  )
}

export default Registration
