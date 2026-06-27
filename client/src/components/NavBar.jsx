import { useEffect, useState } from "react";

const LINKS = [
  { href: "#saga", label: "The Saga" },
  { href: "#warband", label: "Warband" },
  { href: "#chronicle", label: "Chronicle" },
  { href: "#gallery", label: "Gallery" },
  { href: "#valor", label: "Halls of Valor" },
  { href: "#quest", label: "The Quest" },
];

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav ${scrolled ? "nav-scrolled" : ""}`}>
      <a className="nav-brand" href="#top">
        <span className="nav-rune">&#5792;</span> ROHAN
      </a>
      <nav className="nav-links">
        {LINKS.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>
      <a className="btn btn-gold nav-cta" href="#quest">
        Fund the Longship
      </a>
    </header>
  );
}
