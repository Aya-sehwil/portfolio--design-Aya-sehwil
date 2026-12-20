"use client";
import { useState } from "react";

export default function Nav({ t, lang, toggleLang }) {
  const [open, setOpen] = useState(false);
  const links = [
    ["#about", t.nav.about],
    ["#services", t.nav.services],
    ["#work", t.nav.work],
    ["#process", t.nav.process],
    ["#contact", t.nav.contact],
  ];

  return (
    <header>
      <div className="wrap nav">
        <a href="#top" className="brand">
          {t.brand}
          <span>.</span>
        </a>

        <ul className={open ? "open" : ""} onClick={() => setOpen(false)}>
          {links.map(([href, label]) => (
            <li key={href}>
              <a href={href}>{label}</a>
            </li>
          ))}
        </ul>

        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <button className="lang" onClick={toggleLang} aria-label="change language">
            {lang === "ar" ? "EN" : "ع"}
          </button>
          <button
            className="burger"
            onClick={() => setOpen((v) => !v)}
            aria-label="menu"
            aria-expanded={open}
          >
            ☰
          </button>
        </div>
      </div>
    </header>
  );
}
