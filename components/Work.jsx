import Image from "next/image";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import { PROJECTS } from "@/lib/content";

export default function Work({ t, lang }) {
  return (
    <section id="work">
      <div className="wrap">
        <SectionHead num="03" title={t.work.heading} />
        <p className="sec-sub">{t.work.sub}</p>
        <Reveal className="work">
          {PROJECTS.map((p) => {
            const c = p[lang];
            return (
              <a className="proj" key={p.id} href={p.url} target="_blank" rel="noopener noreferrer">
                <div className="proj-img">
                  {p.image ? (
                    <Image src={p.image} alt={c.title} width={1200} height={900} />
                  ) : (
                    <div className="ph" style={{ background: `linear-gradient(135deg, ${p.c1}, ${p.c2})` }}>
                      <b>{p.label}</b>
                      <small>{t.work.imgNote}</small>
                    </div>
                  )}
                </div>
                <div className="proj-meta">
                  <h3>{c.title}</h3>
                  <span className="tag">{c.tag}</span>
                </div>
                <p>{c.desc}</p>
                <span className="more">{t.work.more}</span>
              </a>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
