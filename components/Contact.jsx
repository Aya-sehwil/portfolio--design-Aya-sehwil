import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import { CONTACT } from "@/lib/content";

export default function Contact({ t }) {
  const wa = `https://wa.me/${CONTACT.whatsapp}`;
  return (
    <section id="contact">
      <div className="wrap">
        <SectionHead num="05" title={t.contact.heading} />
        <Reveal className="contact">
          <div>
            <h2>{t.contact.title}</h2>
            <p>{t.contact.body}</p>
            <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-dark">
              {t.contact.cta}
            </a>
          </div>
          <div className="clist">
            <a className="crow" href={`mailto:${CONTACT.email}`}>
              <span className="k">{t.contact.kEmail}</span>
              <span className="v">{CONTACT.email}</span>
            </a>
            <a className="crow" href={wa} target="_blank" rel="noopener noreferrer">
              <span className="k">{t.contact.kWhats}</span>
              <span className="v" dir="ltr">{CONTACT.whatsappDisplay}</span>
            </a>
            <a className="crow" href={CONTACT.behance} target="_blank" rel="noopener noreferrer">
              <span className="k">Behance</span>
              <span className="v">behance.net/ayasehwel</span>
            </a>
            <a className="crow" href={CONTACT.instagram} target="_blank" rel="noopener noreferrer">
              <span className="k">Instagram</span>
              <span className="v">{CONTACT.instagramHandle}</span>
            </a>
            <a className="crow" href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer">
              <span className="k">LinkedIn</span>
              <span className="v">{CONTACT.linkedinHandle}</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
