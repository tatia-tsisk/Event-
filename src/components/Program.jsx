import { program } from '../data/event'

function Program() {
  return (
    <section className="section section-alt" id="program">
      <div className="container">
        <h2>Program</h2>
        <ol className="timeline">
          {program.map((item) => (
            <li key={item.time} className="timeline-item">
              <time className="timeline-time">{item.time}</time>
              <div className="timeline-content">
                <h3>{item.title}</h3>
                <p>{item.details}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default Program
