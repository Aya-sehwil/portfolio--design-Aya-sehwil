import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

export default function About({ t }) {
  return (
    <section id="about">
      <div className="wrap">
        <SectionHead num="01" title={t.about.heading} />
        <Reveal className="about-grid">
          <div>
            <p>{t.about.p1}</p>
            <p>{t.about.p2}</p>
            <p>{t.about.p3}</p>
          </div>
          <div className="facts">
            {t.about.facts.map(([k, v]) => (
              <div className="fact" key={k}>
                <span>{k}</span>
                <span>{v}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
