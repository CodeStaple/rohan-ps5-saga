import { motion } from "framer-motion";
import { QUEST } from "../lib/quest.js";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="eyebrow hero-kicker">A Nordic gamer saga &#183; Apex of the Outlands</p>
        <h1 className="hero-title">
          The Saga of <span className="shine">Rohan</span>
        </h1>
        <p className="hero-sub">
          A Viking who crossed into Valhalla, rose as a warrior of Apex Legends, and hung up his
          axe so the young could fight. Now the storm calls him back &mdash; and he needs a
          longship.
        </p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#quest">
            Fund the Longship
          </a>
          <a className="btn" href="#saga">
            Read the Saga
          </a>
        </div>
        <div className="hero-stats">
          <div className="hero-stat">
            <div className="num">3</div>
            <div className="lbl">Warriors of the band</div>
          </div>
          <div className="hero-stat">
            <div className="num">{QUEST.CURRENCY}{QUEST.GOAL}</div>
            <div className="lbl">Longship goal</div>
          </div>
          <div className="hero-stat">
            <div className="num">Nov</div>
            <div className="lbl">GTA VI horizon</div>
          </div>
        </div>
      </motion.div>

      <motion.div
        className="hero-portrait"
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      >
        <img src="/media/rohan-viking.png" alt="Rohan, warrior of the aurora" />
        <span className="tag frame-tag">&#5792; Rohan &#183; The Bearded</span>
      </motion.div>
    </section>
  );
}
