"use client";
import Image from "next/image";
import { CONTACT } from "@/lib/content";

export default function Hero({ t }) {
  return (
    <div className="wrap hero" id="top">
      <div className="hero-grid">
        <div>
          <div className="eyebrow anim d1">{t.hero.eyebrow}</div>
          <h1 className="anim d2">
            {t.hero.h1a}
            <em>{t.hero.h1em}</em>
            {t.hero.h1b}
          </h1>
          <p className="lead anim d3">{t.hero.lead}</p>
          <div className="btns anim d4">
            <a href="#work" className="btn btn-dark">{t.hero.cta1}</a>
            <a href="#contact" className="btn btn-ghost">{t.hero.cta2}</a>
          </div>
          <div className="socials anim d5">
            <a href={CONTACT.behance} target="_blank" rel="noopener noreferrer">Behance</a>
            <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </div>
        </div>

        <div className="portrait">
          <Image src="/aya.jpg" alt={t.brand} width={900} height={1125} priority />
        </div>
      </div>
    </div>
  );
}
