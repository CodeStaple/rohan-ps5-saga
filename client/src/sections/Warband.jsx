import Reveal from "../components/Reveal.jsx";
import { WARBAND } from "../lib/content.js";

export default function Warband() {
  return (
    <section className="section" id="warband">
      <Reveal>
        <p className="eyebrow">Three blades, one banner</p>
        <h2 className="section-title">The Warband</h2>
        <p className="lede" style={{ marginTop: 14 }}>
          Bound by oath and the drop-ship, these are the warriors who carried the aurora into every
          ring of the Outlands.
        </p>
      </Reveal>
      <div className="grid warband-grid">
        {WARBAND.map((warrior, index) => (
          <Reveal key={warrior.name} delay={index * 0.12}>
            <article className="glass warrior-card">
              <div className="warrior-portrait">
                <img src={warrior.image} alt={warrior.name} />
              </div>
              <div className="warrior-body">
                <h3>{warrior.name}</h3>
                <div className="title">{warrior.title}</div>
                <p>{warrior.bio}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
