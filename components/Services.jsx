import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

export default function Services({ t }) {
  return (
    <section id="services">
      <div className="wrap">
        <SectionHead num="02" title={t.services.heading} />
        <Reveal className="cards">
          {t.services.items.map(([title, body]) => (
            <div className="card" key={title}>
              <div className="dot" />
              <h3>{title}</h3>
              <p>{body}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
