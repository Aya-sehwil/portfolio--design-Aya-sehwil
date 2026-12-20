import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

export default function Process({ t }) {
  return (
    <section id="process">
      <div className="wrap">
        <SectionHead num="04" title={t.process.heading} />
        <Reveal className="steps">
          {t.process.steps.map(([title, body], i) => (
            <div className="step" key={title}>
              <b>{String(i + 1).padStart(2, "0")}</b>
              <h4>{title}</h4>
              <p>{body}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
