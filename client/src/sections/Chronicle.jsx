import Reveal from "../components/Reveal.jsx";
import { TIMELINE } from "../lib/content.js";

export default function Chronicle() {
  return (
    <section className="section" id="chronicle">
      <Reveal>
        <p className="eyebrow">The battle chronicle</p>
        <h2 className="section-title">Rise, Rest, Return</h2>
      </Reveal>
      <div className="timeline">
        {TIMELINE.map((entry, index) => (
          <Reveal key={entry.title} delay={index * 0.08}>
            <div className="timeline-item">
              <div className="era">{entry.era}</div>
              <h3>{entry.title}</h3>
              <p>{entry.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
