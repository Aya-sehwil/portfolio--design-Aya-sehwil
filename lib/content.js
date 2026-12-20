// ============================================================
//  كل نصوص الموقع ومشاريعه في هذا الملف.
//  لتعديل أي نص: غيّري القيمة هنا فقط — لا حاجة لفتح الكومبوننتس.
// ============================================================

export const CONTACT = {
  email: "ayasehwel78@gmail.com",
  whatsapp: "970567661971",
  whatsappDisplay: "+970 56 766 1971",
  behance: "https://www.behance.net/ayasehwel",
  instagram: "https://www.instagram.com/aya.sehwil.design",
  instagramHandle: "@aya.sehwil.design",
  linkedin: "https://www.linkedin.com/in/aya-sehwel-10848b35a/",
  linkedinHandle: "aya-sehwel",
};

// ------------------------------------------------------------
//  المشاريع — لإضافة مشروع: انسخي بلوك كامل وضيفيه على القائمة.
//  image: ضعي اسم الصورة بعد وضعها في مجلد public مثل "/pulse.jpg"
//         واتركيه "" إذا ما في صورة بعد (سيظهر كرت ملوّن بدلها).
// ------------------------------------------------------------
export const PROJECTS = [
  {
    id: "pulse",
    url: "https://www.behance.net/gallery/260044703/PULSE-Active-Performance-Social-Media-Campaign",
    image: "/Gemini_Generated_Image_j1ybf4j1ybf4j1yb.jpeg",
    label: "PULSE+",
    c1: "#1b1b1b",
    c2: "#C8102E",
    ar: {
      title: "PULSE+ — حملة علامة رياضية",
      tag: "هوية + سوشال ميديا",
      desc: "عرض تقديمي متكامل لهوية علامة PULSE+ الرياضية وحملتها على إنستغرام — من نظام الألوان للمنشورات النهائية.",
    },
    en: {
      title: "PULSE+ — Active Performance Campaign",
      tag: "Identity + Social",
      desc: "A full presentation board for the PULSE+ sports brand and its Instagram campaign — from colour system to final posts.",
    },
  },
  {
    id: "barq",
    url: "https://www.behance.net/gallery/259908881/_",
    image: "/Gemini_Generated_Image_qe2k5sqe2k5sqe2k.jpeg",
    label: "برق",
    c1: "#111111",
    c2: "#F5C518",
    ar: {
      title: "برق — تطبيق توصيل",
      tag: "حملة سوشال ميديا",
      desc: "سلسلة تصاميم بهوية موحّدة بالأصفر والأسود تعكس السرعة والحيوية — كل تصميم بمشهد مختلف يوصّل فكرة الخدمة بسرعة.",
    },
    en: {
      title: "Barq — Delivery App",
      tag: "Social Campaign",
      desc: "A series built on one yellow-and-black identity for speed and energy — each design a different scene that lands the service idea fast.",
    },
  },
  
  {
    id: "loaf",
    url: "https://www.behance.net/gallery/259907945/Loaf-Bean-New-Menu",
    image: "/Gemini_Generated_Image_nq2q7mnq2q7mnq2q.jpeg",
    label: "Loaf & Bean",
    c1: "#6B1E2E",
    c2: "#E8DCC8",
    ar: {
      title: "Loaf & Bean — المنيو الجديد",
      tag: "مطبوعات + سوشال ميديا",
      desc: "إطلاق منيو الساندويتشات الجديد لكافيه «رغيف وبنّ» بهوية بالعنابي والكريمي، بتقسيم بصري يضع الصورة والنص بتوازن.",
    },
    en: {
      title: "Loaf & Bean — New Menu",
      tag: "Print + Social",
      desc: "Launch of a new sandwich menu for the Loaf & Bean café in a burgundy-and-cream identity, with a split layout balancing image and text.",
    },
  },
  {
    id: "travel",
    url: "https://www.behance.net/gallery/259694591/Social-Media-Design-Travel-Ads",
    image: "/Gemini_Generated_Image_6y5f1t6y5f1t6y5f.jpeg",
    label: "Travel",
    c1: "#0F3D5C",
    c2: "#64C4D8",
    ar: {
      title: "Travel Ads — إعلانات سفر",
      tag: "سوشال ميديا",
      desc: "سلسلة إعلانات لقطاع السفر والسياحة، تعتمد على الصورة الكبيرة والتايبوغرافي الواضح لإيصال الوجهة بلمحة.",
    },
    en: {
      title: "Travel Ads",
      tag: "Social Media",
      desc: "An ad series for travel and tourism, built on large imagery and clear typography so the destination reads at a glance.",
    },
  },
];

export const T = {
  ar: {
    dir: "rtl",
    title: "آية سحويل — مصممة جرافيك",
    brand: "آية سحويل",
    nav: { about: "عنّي", services: "الخدمات", work: "الأعمال", process: "طريقة العمل", contact: "تواصل" },
    hero: {
      eyebrow: "مصممة جرافيك · غزة، فلسطين",
      h1a: "بصمّم ",
      h1em: "هويات بصرية",
      h1b: " وتصاميم سوشال ميديا تخلّي العلامة تُشاف وتُتذكَّر.",
      lead: "آية سحويل — مصممة جرافيك بشتغل فريلانس ومع شركات. تخصّصي الهوية البصرية، حملات السوشال ميديا، والمطبوعات والمنيوهات.",
      cta1: "شوف الأعمال",
      cta2: "تواصل معي",
    },
    about: {
      heading: "عنّي",
      p1: "أنا آية، مصممة جرافيك من غزة. اشتغلت خلال السنة الماضية على مشاريع لعلامات بالمطاعم والكافيهات، تطبيقات توصيل، وقطاع السفر — ما بين بناء هوية بصرية من الصفر وتنفيذ حملات سوشال ميديا كاملة.",
      p2: "اللي بميّز شغلي إني ما بتعامل مع التصميم كبوست منفصل. كل تصميم جزء من نظام: لون وخط ومساحة وإيقاع بصري بيتكرر عبر الحملة كلها، عشان العميل يبني حضور متماسك مش مجموعة تصاميم متفرقة.",
      p3: "بشتغل بالعربي والإنجليزي، وبفهم خصوصية التصميم العربي من حيث الخط واتجاه القراءة والتوازن البصري.",
      facts: [
        ["الموقع", "غزة، فلسطين"],
        ["الخبرة", "سنة"],
        ["نوع العمل", "فريلانس وشركات"],
        ["اللغات", "عربي · إنجليزي"],
        ["الأدوات", "Photoshop · Illustrator · Canva"],
      ],
    },
    services: {
      heading: "الخدمات",
      items: [
        ["الهوية البصرية", "شعار، نظام ألوان، خطوط، وعناصر بصرية متكاملة — مع دليل استخدام يخلّي الهوية تضل ثابتة مهما كبر الشغل."],
        ["السوشال ميديا", "حملات ومنشورات لإنستغرام وفيسبوك بنظام بصري موحّد — من فكرة الحملة للتنفيذ الكامل بكل المقاسات."],
        ["المطبوعات والمنيوهات", "منيوهات، بوسترات، بروشورات وتغليف — مصمّمة للطباعة بمواصفات صحيحة وجاهزة للتسليم للمطبعة."],
      ],
    },
    work: {
      heading: "أعمال مختارة",
      sub: "مشاريع مختارة من الهوية البصرية والسوشال ميديا والمطبوعات. كل مشروع بيفتح على بيهانس بالتفاصيل الكاملة.",
      imgNote: "الصورة على بيهانس",
      more: "شوف المشروع على بيهانس ←",
    },
    process: {
      heading: "طريقة العمل",
      steps: [
        ["الفهم", "بنحكي عن العلامة، الجمهور، والمنافسين — قبل ما أفتح أي برنامج تصميم."],
        ["الاتجاه البصري", "بقدّم اتجاه أو اثنين: لون وخط ومزاج بصري، عشان نتفق على الشكل العام من البداية."],
        ["التنفيذ", "بنفّذ الشغل كامل على الاتجاه المتفق عليه، مع جولة تعديلات واضحة."],
        ["التسليم", "بسلّم الملفات بكل المقاسات والصيغ المطلوبة، جاهزة للنشر أو الطباعة."],
      ],
    },
    contact: {
      heading: "تواصل",
      title: "عندك مشروع؟",
      body: "احكيلي عن علامتك وإيش بتحتاج، وبرجعلك برد خلال ٢٤ ساعة. مستعدة لمشاريع فريلانس وتعاون طويل مع الشركات.",
      cta: "راسلني على واتساب",
      kEmail: "إيميل",
      kWhats: "واتساب",
    },
    footer: ["© ٢٠٢٦ آية سحويل — مصممة جرافيك", "غزة، فلسطين"],
  },

  en: {
    dir: "ltr",
    title: "Aya Sehwel — Graphic Designer",
    brand: "Aya Sehwel",
    nav: { about: "About", services: "Services", work: "Work", process: "Process", contact: "Contact" },
    hero: {
      eyebrow: "Graphic Designer · Gaza, Palestine",
      h1a: "I design ",
      h1em: "brand identities",
      h1b: " and social media that make a brand seen — and remembered.",
      lead: "Aya Sehwel — a graphic designer working freelance and with companies. I specialise in brand identity, social media campaigns, menus and print.",
      cta1: "See the work",
      cta2: "Get in touch",
    },
    about: {
      heading: "About",
      p1: "I'm Aya, a graphic designer from Gaza. Over the past year I've worked with brands across cafés and restaurants, delivery apps and travel — building visual identities from scratch and running full social media campaigns.",
      p2: "What defines my work is that I don't treat a design as a single post. Every piece belongs to a system — colour, type, spacing and visual rhythm repeating across the whole campaign, so a client builds a coherent presence instead of scattered designs.",
      p3: "I work in both Arabic and English, and I understand what Arabic design demands — typeface, reading direction and visual balance.",
      facts: [
        ["Based in", "Gaza, Palestine"],
        ["Experience", "1 year"],
        ["Availability", "Freelance & agencies"],
        ["Languages", "Arabic · English"],
        ["Tools", "Photoshop · Illustrator · Canva"],
      ],
    },
    services: {
      heading: "Services",
      items: [
        ["Brand Identity", "Logo, colour system, typography and visual elements — with usage guidelines that keep the identity consistent as the brand grows."],
        ["Social Media", "Campaigns and posts for Instagram and Facebook on one visual system — from campaign concept to full delivery in every format."],
        ["Print & Menus", "Menus, posters, brochures and packaging — designed to correct print specs and ready to hand to the printer."],
      ],
    },
    work: {
      heading: "Selected Work",
      sub: "A selection across identity, social media and print. Each project opens on Behance with the full case.",
      imgNote: "View on Behance",
      more: "View on Behance →",
    },
    process: {
      heading: "How I Work",
      steps: [
        ["Understand", "We talk through the brand, the audience and the competition — before I open a design tool."],
        ["Direction", "I present one or two directions — colour, type and mood — so we agree on the look early."],
        ["Design", "I build out the full set on the agreed direction, with a clear round of revisions."],
        ["Handoff", "I hand over every size and format you need, ready to publish or print."],
      ],
    },
    contact: {
      heading: "Contact",
      title: "Have a project?",
      body: "Tell me about your brand and what you need — I reply within 24 hours. Open to freelance projects and ongoing work with companies.",
      cta: "Message me on WhatsApp",
      kEmail: "Email",
      kWhats: "WhatsApp",
    },
    footer: ["© 2026 Aya Sehwel — Graphic Designer", "Gaza, Palestine"],
  },
};
