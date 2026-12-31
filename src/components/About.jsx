import { about } from '../data/event'

function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <h2>About the event</h2>
        <div className="about-text">
          {about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About
