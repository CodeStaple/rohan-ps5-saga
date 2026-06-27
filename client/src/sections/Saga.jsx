import Reveal from "../components/Reveal.jsx";
import { SAGA } from "../lib/content.js";

export default function Saga() {
  return (
    <section className="section" id="saga">
      <Reveal>
        <p className="eyebrow">Chapter the First</p>
        <h2 className="section-title">The Saga Begins</h2>
      </Reveal>
      <div className="saga-grid" style={{ marginTop: 40 }}>
        <Reveal className="saga-scroll">
          {SAGA.map((paragraph, index) => (
            <p key={index} className={index === 0 ? "drop" : ""}>
              {paragraph}
            </p>
          ))}
        </Reveal>
        <Reveal delay={0.15}>
          <div className="media-frame">
            <img src="/media/return.png" alt="Rohan called back to the sea" />
            <div className="caption">
              <small>The Outlands remember</small>
              Where legend and folklore meet
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
