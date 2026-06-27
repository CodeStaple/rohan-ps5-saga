import { useEffect, useState } from "react";
import AuroraBackground from "./components/AuroraBackground.jsx";
import NavBar from "./components/NavBar.jsx";
import RuneDivider from "./components/RuneDivider.jsx";
import Hero from "./sections/Hero.jsx";
import Saga from "./sections/Saga.jsx";
import Warband from "./sections/Warband.jsx";
import Chronicle from "./sections/Chronicle.jsx";
import Gallery from "./sections/Gallery.jsx";
import Valor from "./sections/Valor.jsx";
import Quest from "./sections/Quest.jsx";
import Footer from "./sections/Footer.jsx";

export default function App() {
  const [banner, setBanner] = useState(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const donation = params.get("donation");
    if (donation === "success" || donation === "cancel") {
      setBanner(donation);
      window.history.replaceState({}, "", window.location.pathname);
      const timer = setTimeout(() => setBanner(null), 7000);
      return () => clearTimeout(timer);
    }
  }, []);

  return (
    <>
      <AuroraBackground />
      <NavBar />

      {banner && (
        <div style={{ position: "fixed", top: 78, left: 0, right: 0, zIndex: 60 }}>
          <div className={`banner ${banner === "success" ? "success" : "cancel"}`}>
            {banner === "success"
              ? "The treasury rings with your gold \u2014 Rohan thanks you, oarmate!"
              : "The tribute was not laid. The longship waits."}
          </div>
        </div>
      )}

      <main>
        <Hero />
        <RuneDivider />
        <Saga />
        <RuneDivider />
        <Warband />
        <RuneDivider />
        <Chronicle />
        <RuneDivider />
        <Gallery />
        <RuneDivider />
        <Valor />
        <RuneDivider />
        <Quest />
      </main>

      <Footer />
    </>
  );
}
