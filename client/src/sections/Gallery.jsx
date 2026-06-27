import Reveal from "../components/Reveal.jsx";
import { GALLERY } from "../lib/content.js";

export default function Gallery() {
  return (
    <section className="section" id="gallery">
      <Reveal>
        <p className="eyebrow">The illuminated manuscript</p>
        <h2 className="section-title">Gallery of the Saga</h2>
        <p className="lede" style={{ marginTop: 14 }}>
          Scenes from Rohan&rsquo;s legend. Swap any image by dropping a new file into{" "}
          <code>client/public/media</code>.
        </p>
      </Reveal>
      <div className="grid gallery-grid">
        {GALLERY.map((item, index) => (
          <Reveal key={item.caption} delay={(index % 2) * 0.12}>
            <div className="media-frame">
              <img src={item.image} alt={item.caption} />
              <div className="caption">
                <small>{item.label}</small>
                {item.caption}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
