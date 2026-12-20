"use client";
import { useEffect, useState } from "react";
import { T } from "@/lib/content";
import Progress from "@/components/Progress";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Work from "@/components/Work";
import Process from "@/components/Process";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Page() {
  const [lang, setLang] = useState("ar");
  const t = T[lang];

  // يحدّث اتجاه الصفحة وعنوانها عند تبديل اللغة
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = t.dir;
    document.title = t.title;
  }, [lang, t]);

  const toggleLang = () => setLang((l) => (l === "ar" ? "en" : "ar"));

  return (
    <>
      <Progress />
      <Nav t={t} lang={lang} toggleLang={toggleLang} />
      <main>
        <Hero t={t} />
        <About t={t} />
        <Services t={t} />
        <Work t={t} lang={lang} />
        <Process t={t} />
        <Contact t={t} />
      </main>
      <Footer t={t} />
    </>
  );
}
