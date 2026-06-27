import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import Reveal from "../components/Reveal.jsx";
import { QUEST, TIERS } from "../lib/quest.js";
import { startDonation } from "../lib/api.js";

export default function Quest() {
  const [amount, setAmount] = useState(25);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  const percent = useMemo(() => {
    return Math.min(100, Math.round((QUEST.RAISED / QUEST.GOAL) * 100));
  }, []);

  const remaining = Math.max(0, QUEST.GOAL - QUEST.RAISED);

  async function onDonate() {
    setError("");
    const value = Number(amount);
    if (!Number.isFinite(value) || value < 1) {
      setError("Offer at least 1 gold, warrior.");
      return;
    }
    setPending(true);
    try {
      const { url } = await startDonation(value);
      window.location.assign(url);
    } catch (donationError) {
      setError(donationError.message);
      setPending(false);
    }
  }

  return (
    <section className="section" id="quest">
      <Reveal>
        <p className="eyebrow">The quest at hand</p>
        <h2 className="section-title">Fund Rohan&rsquo;s Longship</h2>
        <p className="lede" style={{ marginTop: 14 }}>
          The legend speaks of a longship &mdash; but in truth Rohan needs a {QUEST.ITEM}, a{" "}
          <strong>PlayStation 5</strong>, {QUEST.REASON}. Lay your gold in the treasury and send
          him back to the fight.
        </p>
      </Reveal>

      <div className="quest-wrap">
        <Reveal>
          <div className="quest-art">
            <img src="/media/longship-ps5.png" alt="The PS5 longship" />
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="glass donate-card">
            <div className="progress-head">
              <span className="raised">
                {QUEST.CURRENCY}
                {QUEST.RAISED}
              </span>
              <span className="goal">
                raised of {QUEST.CURRENCY}
                {QUEST.GOAL}
              </span>
            </div>
            <div className="progress-track">
              <motion.div
                className="progress-fill"
                initial={{ width: 0 }}
                whileInView={{ width: `${percent}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
            <div className="progress-meta">
              <span>{percent}% of the longship funded</span>
              <span>
                {QUEST.CURRENCY}
                {remaining} to launch
              </span>
            </div>

            <div className="tier-row">
              {TIERS.map((tier) => (
                <button
                  key={tier}
                  type="button"
                  className={`tier ${Number(amount) === tier ? "active" : ""}`}
                  onClick={() => setAmount(tier)}
                >
                  {QUEST.CURRENCY}
                  {tier}
                </button>
              ))}
            </div>

            <div className="amount-input">
              <span>{QUEST.CURRENCY}</span>
              <input
                type="number"
                min="1"
                step="1"
                value={amount}
                onChange={(event) => setAmount(event.target.value)}
                aria-label="Donation amount"
              />
            </div>

            <button
              type="button"
              className="btn btn-gold"
              style={{ width: "100%" }}
              onClick={onDonate}
              disabled={pending}
            >
              {pending ? "Opening the treasury\u2026" : `Lay ${QUEST.CURRENCY}${amount} in the treasury`}
            </button>

            {error ? (
              <p className="donate-note" style={{ color: "var(--blood)" }}>
                {error}
              </p>
            ) : (
              <p className="donate-note">
                Secured by Stripe &middot; test mode &middot; card 4242 4242 4242 4242
              </p>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
