/* ============================================================
   Chiara Barretta — Portfolio
   Vanilla rendering of the dark Couture full site
   ============================================================ */

const COPY = {
  it: {
    nav: { about: "About", services: "Servizi", portfolio: "Portfolio", process: "Process", contact: "Contatti" },
    hero: {
      eyebrow: "Web Designer & Frontend Developer",
      titleScript: "Siti & web app,",
      titleMain: "realizzati su misura.",
      sub: "Disegno e sviluppo siti, landing page e frontend di web app per brand che vogliono distinguersi online. Ogni progetto nasce su misura, con tempi di lavoro che rispettano il tuo.",
      cta: "Iniziamo a parlarne",
      ctaSecondary: "Sfoglia i lavori",
      meta: "co-founder @ HexisAI",
      availability: "Disponibile per progetti — Estate 2026",
    },
    about: {
      eyebrow: "Chi sono",
      script: "About",
      title: "Costruiamo insieme la tua presenza digitale.",
      body: "Sono Chiara, web designer e frontend developer. Co-fondatrice di HexisAI, dove curo interfacce e identità digitale dello studio. In parallelo, progetto siti, landing page e interfacce per brand e founder che vogliono qualcosa di pensato, dalla strategia al codice.",
      body2: "Lavoro su misura, con attenzione ai dettagli e alla performance. L'obiettivo è sempre lo stesso: un progetto che ti rappresenti davvero e che funzioni, veloce, accessibile, pensato per convertire.",
      stats: [
        { n: "40+", l: "progetti consegnati" },
        { n: "10+", l: "settori esplorati" },
        { n: "100%", l: "responsive" },
      ],
      cta: "Leggi la storia lunga",
    },
    services: {
      eyebrow: "Cosa faccio",
      script: "Servizi",
      title: "Cinque modi di lavorare insieme.",
      items: [
        { n: "01", t: "Siti Web", d: "Siti completi su misura, dal concept al deploy. Strategia, design, sviluppo e messa online: un solo interlocutore dall'idea al sito pubblicato.", tag: "su preventivo" },
        { n: "02", t: "Landing Page", d: "Una pagina, un obiettivo. Testi, design e sviluppo pensati per convertire.", tag: "su preventivo" },
        { n: "03", t: "Portfolio", d: "Per creativi, freelance e studi. Un sito che racconta cosa fai e ti fa scegliere.", tag: "su preventivo" },
        { n: "04", t: "Frontend Dev", d: "Interfacce per web app, SaaS e software gestionali. Sviluppo da Figma o da brief: React, Next.js, animazioni, performance.", tag: "su preventivo" },
        { n: "05", t: "Sito già online?", d: "Revisione, SEO standard, meta tag, ottimizzazione performance. Per dare nuova vita a quello che hai già.", tag: "su preventivo" },
      ],
      cta: "Richiedi un preventivo",
    },
    portfolio: {
      eyebrow: "Selected Work",
      script: "Lavori",
      title: "Alcuni dei miei lavori.",
      note: `Ho lavorato anche con società di costruzioni, eventi pubblici, piattaforme di trading e altri settori. Per i progetti non in vetrina, <a href="#contact">contattami</a>.`,
      labels: { role: "Ruolo", client: "Cliente", year: "Anno", visit: "Visita il sito", close: "Chiudi" },
      items: [
        {
          n: "01", t: "Hexa", cat: "AI Workspace", year: "2026",
          desc: "Software di HexisAI. Interfaccia per team che lavorano con agent AI integrati nei processi.",
          longDesc: "Hexa è l'AI workspace di HexisAI: un ambiente in cui agent AI specializzati affiancano i team aziendali nel lavoro quotidiano, dal supporto clienti all'automazione operativa.\nIl mio lavoro è stato dare forma a un'interfaccia complessa rendendola semplice da usare. Ho curato il sistema di design, le gerarchie informative e la coerenza tra modalità chiara e scura, dalla dashboard alle sezioni operative.",
          role: "Product design & frontend",
          client: "HexisAI",
          gallery: [
            { src: "assets/work/hexa/01-dashboard-light.png", name: "Dashboard light view", tag: "Light mode" },
            { src: "assets/work/hexa/02-dashboard-dark.png", name: "Dashboard dark view", tag: "Dark mode" },
            { src: "assets/work/hexa/03-workspace.png", name: "Task management", tag: "Layout" },
            { src: "assets/work/hexa/04-agent.png", name: "Agent chat", tag: "Dettaglio" },
            { src: "assets/work/hexa/05-detail.png", name: "Agenda month view", tag: "UI" },
          ],
        },
        {
          n: "02", t: "Veridian Estates", cat: "Brand & Web", year: "2026",
          desc: "UK prime real estate. Sito editoriale e identità visiva completa.",
          longDesc: "Per uno studio londinese di real estate prime, attivo da Mayfair al Cotswold, ho progettato un sito che non assomigliasse a un'agenzia immobiliare. Identità sobria e tipografica con accenti oro, navigazione editoriale, contenuti raccontati con il ritmo di una rivista.",
          role: "Web design & frontend",
          client: "Veridian Estates",
          gallery: [
            { src: "assets/work/VERIDIAN/01-hero.png", name: "Homepage", tag: "Hero" },
            { src: "assets/work/VERIDIAN/02-contact.png", name: "Mappa contatti", tag: "Footer" },
            {
              type: "video",
              name: "Demo interattiva",
              tag: "Animazione",
              webm: "assets/work/VERIDIAN/demo.webm",
              mp4: "assets/work/VERIDIAN/demo.mp4",
              poster: "assets/work/VERIDIAN/poster.jpg",
            },
          ],
        },
        {
          n: "03", t: "HexisAI", cat: "Product & Web", year: "2025",
          desc: "Interfaccia prodotto e sito dello studio. Identità visiva e design system.",
          longDesc: "Landing page di HexisAI, lo studio AI di cui sono co-fondatrice. Avere il controllo end-to-end mi ha permesso di lavorare brand, testi e codice come un'unica cosa: identità visiva, struttura dei contenuti, sviluppo frontend.",
          role: "Brand, web design & frontend",
          client: "HexisAI",
          link: "https://hexisai.eu",
          gallery: [
            { src: "assets/work/hexisai/01-hero.png", name: "Homepage", tag: "Hero" },
            { src: "assets/work/hexisai/02-product.png", name: "Anteprima Hexa", tag: "Prodotto" },
            { src: "assets/work/hexisai/03-footer.png", name: "CTA finale", tag: "Footer" },
            { src: "assets/work/hexisai/04-form.png", name: "Modulo contatti", tag: "Form" },
            {
              type: "video",
              name: "Demo interattiva",
              tag: "Animazione",
              webm: "assets/work/hexisai/demo.webm",
              mp4: "assets/work/hexisai/demo.mp4",
              poster: "assets/work/hexisai/poster.jpg",
            },
          ],
        },
        {
          n: "04", t: "Le bomboniere di Debora", cat: "Landing & Artigianato", year: "2026",
          desc: "Landing per atelier romano di bomboniere su misura.",
          longDesc: "Debora crea bomboniere artigianali su misura a Roma. Lavora su passaparola da anni e cercava una presenza online che raccontasse il suo lavoro senza tradirne il carattere fatto a mano. Una landing essenziale e calda: gallery, personalizzazione, contatto diretto.",
          role: "Web design",
          client: "Le bomboniere di Debora",
          gallery: [
            { src: "assets/work/bomboniere/01-hero.png", name: "Homepage", tag: "Hero" },
            { src: "assets/work/bomboniere/02-occasioni.png", name: "Le occasioni", tag: "Categorie" },
            { src: "assets/work/bomboniere/03-atelier.png", name: "Chi sono", tag: "Atelier" },
            { src: "assets/work/bomboniere/04-contatti.png", name: "Come ordinare e contatti", tag: "Process & Form" },
          ],
        },
      ],
    },
    process: {
      eyebrow: "Come lavoro",
      script: "Process",
      title: "Quattro fasi, niente sorprese.",
      steps: [
        { n: "01", t: "Discovery", d: "Una call lunga. Capisco il brand, gli obiettivi, i numeri. È qui che nasce la strategia." },
        { n: "02", t: "Design", d: "Wireframe, moodboard, poi UI ad alta fedeltà. Due round di feedback inclusi." },
        { n: "03", t: "Sviluppo", d: "Sviluppo veloce e curato. Performante, accessibile, costruito per durare." },
        { n: "04", t: "Lancio", d: "Test, deploy, handoff. Resto disponibile per le rifiniture post-lancio." },
      ],
    },
    contact: {
      eyebrow: "Parliamone",
      script: "Contatti",
      title: "Hai un progetto in mente?",
      titleAlt: "Sentiamoci.",
      sub: "Raccontami il progetto qui accanto, o scrivimi su uno dei canali sotto. Partiamo da lì.",
      labelName: "Nome",
      labelEmail: "Email",
      labelMsg: "Raccontami il progetto",
      submit: "Invia",
      sent: "Grazie, l'ho ricevuto. Ti scrivo a breve.",
      formH3: "Raccontami",
      phName: "Il tuo nome",
      phMsg: "Brand, obiettivi, tempi…",
    },
    faq: {
      eyebrow: "Domande frequenti",
      script: "FAQ",
      items: [
        { q: "Quanto ci vuole per un progetto?", a: "Per i siti dipende soprattutto dalla complessità e dalla velocità del nostro scambio: una landing può andare da 1 a 3 settimane, un sito completo da 4 a 6, revisione e messa online incluse. Per i progetti frontend dipende da cosa hai già pronto (un Figma definitivo? Dei mockup? Solo un'idea?): i tempi li definiamo in discovery. Possiamo anche accelerare, su richiesta." },
        { q: "Lavori da sola o in team?", a: "Da sola sulla maggior parte dei progetti: un solo interlocutore, decisioni veloci, qualità controllata. Quando il progetto richiede competenze specifiche, coinvolgo il team di HexisAI o collaboratori selezionati." },
        { q: "Posso vedere il lavoro prima di pagare tutto?", a: "A seconda della grandezza del progetto, generalmente lavoro con un acconto del 40% all'inizio, 30% a metà, 30% al lancio. Vedi tutto, sempre." },
        { q: "E dopo il lancio?", a: "Per chi vuole continuare a lavorare insieme: pacchetti mensili o interventi a chiamata, in base al tipo di supporto necessario." },
        { q: "Lavori solo in italiano?", a: "Lavoro in italiano e inglese, con clienti in Italia e all'estero." },
      ],
    },
    footer: {
      tagline: "Web Designer & Frontend Developer",
      basedIn: "Roma · disponibile remoto",
      rights: "Tutti i diritti riservati",
      privacy: "Privacy Policy",
      privacyClose: "Chiudi",
      privacyContent: `
        <h1 id="privacy-title">Privacy Policy</h1>
        <p class="privacy-meta">Aggiornata: maggio 2026</p>

        <h2>In breve</h2>
        <p>Questo sito raccoglie solo quello che mi mandi tu — un messaggio dal form, una mail, un contatto LinkedIn. Niente cookie di tracciamento, niente analytics, niente terze parti che ti spiano. Trasparenza piena, come tutto il resto del sito.</p>

        <h2>Chi sono</h2>
        <p>Sono Chiara Barretta, web designer e frontend developer a Roma. Per qualsiasi cosa relativa a questa privacy, scrivimi a <a href="mailto:info@hexisai.eu">info@hexisai.eu</a>.</p>

        <h2>Cosa raccolgo</h2>
        <p>Solo i dati che decidi tu di mandarmi:</p>
        <ul>
          <li>Dal form di contatto: nome, email, e il messaggio.</li>
          <li>Da email, WhatsApp o LinkedIn: quello che mi comunichi tu.</li>
        </ul>
        <p>Niente altro: nessun analytics, nessun cookie pubblicitario, nessun servizio esterno che traccia la tua visita.</p>

        <h2>Cosa ci faccio</h2>
        <ul>
          <li>Ti rispondo.</li>
          <li>Se ci accordiamo, gestisco il progetto insieme.</li>
          <li>Conservo i dati per il tempo necessario (fino a 12 mesi se non lavoriamo insieme, 10 anni se diventiamo clienti, come prevede la legge italiana).</li>
        </ul>
        <p>I tuoi dati non vengono mai venduti, condivisi o passati a terzi.</p>

        <h2>I tuoi diritti</h2>
        <p>Puoi chiedermi in qualsiasi momento di vedere, modificare o cancellare i tuoi dati. Scrivimi a <a href="mailto:info@hexisai.eu">info@hexisai.eu</a>, ti rispondo entro 30 giorni.</p>

        <h2>Nota tecnica</h2>
        <p>Il sito è ospitato su un servizio di hosting cloud, che può registrare log tecnici di base (IP, browser, data di accesso) per ragioni di sicurezza e funzionamento del server. Questi log non sono utilizzati per profilarti.</p>

        <h2>Aggiornamenti</h2>
        <p>Se cambia qualcosa, aggiorno questa pagina e indico la nuova data di revisione.</p>
      `,
    },
  },
  en: {
    nav: { about: "About", services: "Services", portfolio: "Work", process: "Process", contact: "Contact" },
    hero: {
      eyebrow: "Web Designer & Frontend Developer",
      titleScript: "Websites & web apps,",
      titleMain: "made to measure.",
      sub: "I design and build websites, landing pages and web app frontends for brands that want to stand out online. Each project is tailored end-to-end, with timelines that make sense.",
      cta: "Let's start talking",
      ctaSecondary: "Browse the work",
      meta: "co-founder @ HexisAI",
      availability: "Booking projects — Summer 2026",
    },
    about: {
      eyebrow: "About",
      script: "About",
      title: "Let's build your digital presence together.",
      body: "I'm Chiara, web designer and frontend developer. Co-founder of HexisAI, where I lead the studio's interfaces and digital identity. In parallel, I design websites, landing pages and interfaces for brands and founders who want something considered, from strategy to code.",
      body2: "Custom work, with care for every detail and a focus on performance. The goal is always the same: a project that truly represents you and works — fast, accessible, built to convert.",
      stats: [
        { n: "40+", l: "projects shipped" },
        { n: "10+", l: "industries explored" },
        { n: "100%", l: "responsive" },
      ],
      cta: "Read the long story",
    },
    services: {
      eyebrow: "What I do",
      script: "Services",
      title: "Five ways we can work together.",
      items: [
        { n: "01", t: "Websites", d: "Full custom sites, from concept to deploy. Strategy, design, development and launch: one point of contact from idea to live site.", tag: "on request" },
        { n: "02", t: "Landing Pages", d: "One page, one goal. Copy, design and development built to convert.", tag: "on request" },
        { n: "03", t: "Portfolio sites", d: "For creatives, freelancers and studios. A site that shows what you do and makes people choose you.", tag: "on request" },
        { n: "04", t: "Frontend Dev", d: "Interfaces for web apps, SaaS and management software. Build from Figma or from brief: React, Next.js, motion, performance.", tag: "on request" },
        { n: "05", t: "Already online?", d: "Audit, on-page SEO, meta tags, performance tuning. To breathe new life into what you already have.", tag: "on request" },
      ],
      cta: "Request a quote",
    },
    portfolio: {
      eyebrow: "Selected Work",
      script: "Work",
      title: "Some of my work.",
      note: `I've also worked with construction firms, public events, trading platforms and other sectors. For projects not in the selection, <a href="#contact">get in touch</a>.`,
      labels: { role: "Role", client: "Client", year: "Year", visit: "Visit site", close: "Close" },
      items: [
        {
          n: "01", t: "Hexa", cat: "AI Workspace", year: "2026",
          desc: "HexisAI's software. An interface for teams working with AI agents embedded in their processes.",
          longDesc: "Hexa is HexisAI's AI workspace: an environment where specialised AI agents support company teams in their daily work, from customer support to operational automation.\nMy job was to give shape to a complex interface and make it simple to use. I designed the product design system, the information hierarchy, and the consistency between light and dark modes — from the dashboard down to the operational sections.",
          role: "Product design & frontend",
          client: "HexisAI",
          gallery: [
            { src: "assets/work/hexa/01-dashboard-light.png", name: "Dashboard light view", tag: "Light mode" },
            { src: "assets/work/hexa/02-dashboard-dark.png", name: "Dashboard dark view", tag: "Dark mode" },
            { src: "assets/work/hexa/03-workspace.png", name: "Task management", tag: "Layout" },
            { src: "assets/work/hexa/04-agent.png", name: "Agent chat", tag: "Detail" },
            { src: "assets/work/hexa/05-detail.png", name: "Agenda month view", tag: "UI" },
          ],
        },
        {
          n: "02", t: "Veridian Estates", cat: "Brand & Web", year: "2026",
          desc: "UK prime real estate. Editorial site and full visual identity.",
          longDesc: "For a London prime real estate firm working from Mayfair to the Cotswolds, I designed a site that wouldn't look like an estate agency. Quiet, typographic identity with gold accents, editorial navigation, content told with the pace of a magazine.",
          role: "Web design & frontend",
          client: "Veridian Estates",
          gallery: [
            { src: "assets/work/VERIDIAN/01-hero.png", name: "Homepage", tag: "Hero" },
            { src: "assets/work/VERIDIAN/02-contact.png", name: "Contact map", tag: "Footer" },
            {
              type: "video",
              name: "Interactive demo",
              tag: "Animation",
              webm: "assets/work/VERIDIAN/demo.webm",
              mp4: "assets/work/VERIDIAN/demo.mp4",
              poster: "assets/work/VERIDIAN/poster.jpg",
            },
          ],
        },
        {
          n: "03", t: "HexisAI", cat: "Product & Web", year: "2025",
          desc: "Product interface and studio website. Visual identity and design system.",
          longDesc: "Landing page for HexisAI, the AI studio I co-founded. Having end-to-end control let me work on brand, copy and code as a single thing: visual identity, content structure, frontend development.",
          role: "Brand, web design & frontend",
          client: "HexisAI",
          link: "https://hexisai.eu",
          gallery: [
            { src: "assets/work/hexisai/01-hero.png", name: "Homepage", tag: "Hero" },
            { src: "assets/work/hexisai/02-product.png", name: "Hexa preview", tag: "Product" },
            { src: "assets/work/hexisai/03-footer.png", name: "Final CTA", tag: "Footer" },
            { src: "assets/work/hexisai/04-form.png", name: "Contact form", tag: "Form" },
            {
              type: "video",
              name: "Interactive demo",
              tag: "Animation",
              webm: "assets/work/hexisai/demo.webm",
              mp4: "assets/work/hexisai/demo.mp4",
              poster: "assets/work/hexisai/poster.jpg",
            },
          ],
        },
        {
          n: "04", t: "Le bomboniere di Debora", cat: "Landing & Craft", year: "2026",
          desc: "Landing page for a Roman atelier of custom wedding favors.",
          longDesc: "Debora handcrafts custom wedding favors in Rome. After years of word-of-mouth, she needed an online presence that would tell her story without losing its handmade character. A simple, warm landing page: gallery, customisation, direct contact.",
          role: "Web design",
          client: "Le bomboniere di Debora",
          gallery: [
            { src: "assets/work/bomboniere/01-hero.png", name: "Homepage", tag: "Hero" },
            { src: "assets/work/bomboniere/02-occasioni.png", name: "Occasions", tag: "Categories" },
            { src: "assets/work/bomboniere/03-atelier.png", name: "About", tag: "Atelier" },
            { src: "assets/work/bomboniere/04-contatti.png", name: "How to order & contact", tag: "Process & Form" },
          ],
        },
      ],
    },
    process: {
      eyebrow: "How I work",
      script: "Process",
      title: "Four phases, no surprises.",
      steps: [
        { n: "01", t: "Discovery", d: "A long call. I get the brand, the goals, the numbers. This is where the strategy is born." },
        { n: "02", t: "Design", d: "Wireframes, moodboard, then high-fi UI. Two rounds of feedback included." },
        { n: "03", t: "Build", d: "Fast, polished development. Performant, accessible, built to last." },
        { n: "04", t: "Launch", d: "QA, deploy, handoff. The launch is followed step by step — no surprises." },
      ],
    },
    contact: {
      eyebrow: "Let's talk",
      script: "Contact",
      title: "Got a project in mind?",
      titleAlt: "Let's talk.",
      sub: "Tell me about the project on the right, or reach out on one of the channels below. We'll take it from there.",
      labelName: "Name",
      labelEmail: "Email",
      labelMsg: "Tell me about it",
      submit: "Send",
      sent: "Thanks, got it. I'll be in touch shortly.",
      formH3: "Tell me",
      phName: "Your name",
      phMsg: "Brand, goals, timeline…",
    },
    faq: {
      eyebrow: "Frequently asked",
      script: "FAQ",
      items: [
        { q: "How long does a project take?", a: "For websites it mostly comes down to complexity and the pace of our feedback loop: a landing can take 1 to 3 weeks, a full site 4 to 6, revisions and launch included. For frontend projects it depends on what you already have (a final Figma? mockups? just an idea?): we pin down the timing in discovery. We can also speed things up, on request." },
        { q: "Do you work alone or with a team?", a: "Solo on most projects: one point of contact, fast decisions, controlled quality. When a project calls for specific expertise, I bring in the HexisAI team or selected collaborators." },
        { q: "Can I see the work before I've paid in full?", a: "Depending on project size, I usually work with 40% upfront, 30% midway, 30% at launch. You see everything, always." },
        { q: "What about after launch?", a: "For those who want to keep working together: monthly plans or pay-as-you-go, depending on the type of support needed." },
        { q: "Do you only work in Italian?", a: "Italian and English, with clients in Italy and abroad." },
      ],
    },
    footer: {
      tagline: "Web Designer & Frontend Developer",
      basedIn: "Rome · available remote",
      rights: "All rights reserved",
      privacy: "Privacy Policy",
      privacyClose: "Close",
      privacyContent: `
        <h1 id="privacy-title">Privacy Policy</h1>
        <p class="privacy-meta">Updated: May 2026</p>

        <h2>In short</h2>
        <p>This site only collects what you send me — a message from the form, an email, a LinkedIn contact. No tracking cookies, no analytics, no third parties watching you. Full transparency, like the rest of the site.</p>

        <h2>Who I am</h2>
        <p>I'm Chiara Barretta, web designer and frontend developer in Rome. For anything related to this privacy notice, write to me at <a href="mailto:info@hexisai.eu">info@hexisai.eu</a>.</p>

        <h2>What I collect</h2>
        <p>Only the data you decide to send me:</p>
        <ul>
          <li>From the contact form: name, email, and your message.</li>
          <li>From email, WhatsApp or LinkedIn: whatever you choose to share.</li>
        </ul>
        <p>Nothing else: no analytics, no advertising cookies, no external service tracking your visit.</p>

        <h2>What I do with it</h2>
        <ul>
          <li>I reply.</li>
          <li>If we agree to work together, I use it to manage the project.</li>
          <li>I keep the data for as long as needed (up to 12 months if we don't work together, 10 years if we become clients, as required by Italian law).</li>
        </ul>
        <p>Your data is never sold, shared or passed to third parties.</p>

        <h2>Your rights</h2>
        <p>You can ask me at any time to see, change or delete your data. Write to <a href="mailto:info@hexisai.eu">info@hexisai.eu</a>, I'll reply within 30 days.</p>

        <h2>Technical note</h2>
        <p>The site is hosted on a cloud hosting service that may record basic technical logs (IP, browser, access date) for server security and operation. These logs are not used to profile you.</p>

        <h2>Updates</h2>
        <p>If anything changes, I'll update this page and note the new revision date.</p>
      `,
    },
  },
};

const TICKER_WORDS = ["Web Design", "Frontend Development", "Brand Identity", "Landing Pages", "Portfolio", "Custom Code"];

// Inline icons for the 5 service rows — order matches services.items
const SERVICE_ICONS = [
  // 01 Siti Web — browser window
  `<svg class="arrow svc-icon" viewBox="0 0 24 24" aria-hidden="true">
    <rect x="3" y="5" width="18" height="14" rx="1.5"/>
    <line x1="3" y1="9.5" x2="21" y2="9.5"/>
    <circle cx="6" cy="7.25" r="0.55" fill="currentColor" stroke="none"/>
    <circle cx="8.5" cy="7.25" r="0.55" fill="currentColor" stroke="none"/>
    <circle cx="11" cy="7.25" r="0.55" fill="currentColor" stroke="none"/>
  </svg>`,
  // 02 Landing Page — bullseye
  `<svg class="arrow svc-icon" viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="9"/>
    <circle cx="12" cy="12" r="5.5"/>
    <circle cx="12" cy="12" r="2"/>
    <circle cx="12" cy="12" r="0.6" fill="currentColor" stroke="none"/>
  </svg>`,
  // 03 Portfolio — overlapping frames
  `<svg class="arrow svc-icon" viewBox="0 0 24 24" aria-hidden="true">
    <rect x="3" y="6.5" width="13" height="13" rx="0.8"/>
    <rect x="8" y="4" width="13" height="13" rx="0.8"/>
  </svg>`,
  // 04 Frontend Dev — code brackets < />
  `<svg class="arrow svc-icon" viewBox="0 0 24 24" aria-hidden="true">
    <polyline points="8 7 3 12 8 17"/>
    <polyline points="16 7 21 12 16 17"/>
    <line x1="14" y1="5.5" x2="10" y2="18.5"/>
  </svg>`,
  // 05 Sito già online? — magnifying glass (audit / SEO)
  `<svg class="arrow svc-icon" viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="10.5" cy="10.5" r="6"/>
    <line x1="14.85" y1="14.85" x2="20.5" y2="20.5"/>
  </svg>`,
];

let lang = "it";
let openFaq = -1;
let menuOpen = false;

function navHTML(t) {
  return `
    <nav class="nav nav-dark">
      <div class="shell nav-row">
        <a href="#top" class="logo">
          <span class="logo-script">C.B.</span>
          <span>Chiara Barretta</span>
          <span class="logo-dot"></span>
        </a>
        <ul class="nav-links">
          <li><a href="#about">${t.nav.about}</a></li>
          <li><a href="#services">${t.nav.services}</a></li>
          <li><a href="#portfolio">${t.nav.portfolio}</a></li>
          <li><a href="#process">${t.nav.process}</a></li>
          <li><a href="#contact">${t.nav.contact}</a></li>
        </ul>
        <div class="nav-tools">
          <div class="lang-toggle" role="group" aria-label="Language">
            <button data-lang="it" class="${lang === "it" ? "active" : ""}">IT</button>
            <button data-lang="en" class="${lang === "en" ? "active" : ""}">EN</button>
          </div>
          <button class="menu-toggle" id="menu-toggle" aria-label="Menu" aria-expanded="${menuOpen ? "true" : "false"}" aria-controls="mobile-menu">
            <span class="menu-bar"></span>
            <span class="menu-bar"></span>
            <span class="menu-bar"></span>
          </button>
        </div>
      </div>
    </nav>
    <div class="mobile-menu" id="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu" aria-hidden="${menuOpen ? "false" : "true"}">
      <div class="mobile-menu-inner">
        <ul class="mobile-menu-links">
          <li><a href="#about" data-menu-link>${t.nav.about}</a></li>
          <li><a href="#services" data-menu-link>${t.nav.services}</a></li>
          <li><a href="#portfolio" data-menu-link>${t.nav.portfolio}</a></li>
          <li><a href="#process" data-menu-link>${t.nav.process}</a></li>
          <li><a href="#contact" data-menu-link>${t.nav.contact}</a></li>
        </ul>
        <div class="mobile-menu-foot">
          <div class="lang-toggle" role="group" aria-label="Language">
            <button data-lang="it" class="${lang === "it" ? "active" : ""}">IT</button>
            <button data-lang="en" class="${lang === "en" ? "active" : ""}">EN</button>
          </div>
        </div>
      </div>
    </div>`;
}

function heroTitleMain(text) {
  const words = text.split(" ");
  const last = words.pop();
  return `${words.join(" ")} <em>${last}</em>`;
}

function tickerSpansHTML() {
  let one = "";
  TICKER_WORDS.forEach(w => { one += `<span>${w}</span><span class="dot"></span>`; });
  return one;
}

function heroHTML(h) {
  return `
    <section id="top" class="hero hero-dark">
      <div class="hero-bg">
        <img src="assets/chiara-hero.jpg" alt="Chiara Barretta" />
        <div class="hero-bg-overlay"></div>
      </div>
      <div class="shell">
        <div class="hero-grid hero-grid-centered">
          <div class="hero-left">
            <div class="hero-eyebrow" style="margin-bottom:32px">${h.eyebrow}</div>
            <div class="hero-title-block">
              <span class="script-display">${h.titleScript}</span>
              <span class="h-display">${heroTitleMain(h.titleMain)}</span>
            </div>
            <p class="hero-sub">${h.sub}</p>
            <div class="hero-ctas">
              <a href="#contact" class="btn btn-on-dark">${h.cta}<span class="btn-arrow">→</span></a>
              <a href="#portfolio" class="btn btn-ghost-on-dark">${h.ctaSecondary}<span class="btn-arrow">↓</span></a>
            </div>
          </div>
        </div>
        <div class="hero-ticker">
          <div class="hero-ticker-track">
            <span>${tickerSpansHTML()}${tickerSpansHTML()}</span>
          </div>
        </div>
      </div>
    </section>`;
}

function aboutHTML(a) {
  const stats = a.stats.map(s => `
    <div class="stat">
      <span class="n">${s.n}</span>
      <span class="l">${s.l}</span>
    </div>`).join("");
  return `
    <section id="about" class="about section-pad">
      <div class="shell">
        <div class="about-grid">
          <div class="about-left">
            <div class="about-meta-card">
              <span class="mono">co-founder</span>
              <div class="name">HexisAI</div>
              <div class="role">design + frontend</div>
            </div>
            <div class="about-photo">
              <img src="assets/about-photo.jpg" alt="Chiara Barretta" />
            </div>
            <span class="about-script-overlay">About.</span>
          </div>
          <div class="about-right">
            <div class="about-right-head">
              <span class="eyebrow">${a.eyebrow}</span>
              <h2 class="h-section" style="margin-top:24px">${a.title}</h2>
            </div>
            <div class="about-right-body">
              <p class="lead">${a.body}</p>
              <p class="lead" style="margin-top:20px">${a.body2}</p>
              <div class="stat-row">${stats}</div>
            </div>
          </div>
        </div>
      </div>
    </section>`;
}

function lastTwoItalic(text) {
  const words = text.split(" ");
  if (words.length < 2) return text;
  const head = words.slice(0, words.length - 2).join(" ");
  const tail1 = words[words.length - 2];
  const tail2 = words[words.length - 1];
  return `${head} <em>${tail1} </em><em>${tail2} </em>`;
}

function commaSplitItalic(text) {
  const parts = text.split(",");
  if (parts.length < 2) return text;
  return `${parts[0]}, <em>${parts.slice(1).join(",")}</em>`;
}

function lastWordScript(text) {
  const m = text.match(/^([\s\S]*?)(\S+?)([.!?]?)\s*$/);
  if (!m) return text;
  const [, head, last, punct] = m;
  return `${head}<span class="script-inline">${last}</span>${punct}`;
}

function servicesHTML(s) {
  const rows = s.items.map((it, i) => `
    <a class="service-row" href="#contact" data-service="${it.t}">
      <span class="num">${it.n}</span>
      <span class="t">${it.t}</span>
      <span class="d">${it.d}</span>
      ${SERVICE_ICONS[i] || ""}
    </a>`).join("");
  return `
    <section id="services" class="services section-pad">
      <div class="shell">
        <div class="services-head">
          <div>
            <span class="eyebrow on-dark">${s.eyebrow}</span>
            <span class="script-md" style="display:block;margin-top:12px">${s.script}</span>
            <h2 class="h-section" style="margin-top:8px">${lastTwoItalic(s.title)}</h2>
          </div>
          <div class="services-head-right">
            <a href="#contact" class="btn btn-on-dark">${s.cta} <span class="btn-arrow">→</span></a>
          </div>
        </div>
        <ul class="service-list">${rows}</ul>
      </div>
    </section>`;
}

function portfolioHTML(p) {
  const rows = p.items.map((it, i) => {
    const hasCase = Array.isArray(it.gallery) && it.gallery.length > 0;
    return `
    <a class="work-row${hasCase ? " has-case" : ""}" href="#case-${it.n}" data-work-index="${i}" data-work-label="${it.t.toUpperCase()}">
      <span class="num">${it.n}</span>
      <span class="t">${it.t}</span>
      <span class="cat">${it.cat} · ${it.desc}</span>
      <span class="year">${it.year}</span>
      <span class="arrow">→</span>
    </a>`;
  }).join("");
  return `
    <section id="portfolio" class="portfolio section-pad">
      <div class="shell">
        <div class="portfolio-head">
          <div>
            <span class="eyebrow">${p.eyebrow}</span>
            <h2 class="h-section" style="margin-top:12px">${lastWordScript(p.title)}</h2>
          </div>
        </div>
        <ul class="work-list" style="list-style:none">${rows}</ul>
        ${p.note ? `<p class="portfolio-note">${p.note}</p>` : ""}
      </div>
      <div class="work-preview" id="work-preview">
        <img class="work-preview-img" alt="" />
        <div class="ph dark" data-label=""></div>
      </div>
    </section>`;
}

function caseModalHTML(p) {
  const labels = p.labels || { role: "Role", client: "Client", year: "Year", visit: "Visit site", close: "Close" };
  return `
    <div class="case-modal" id="case-modal" aria-hidden="true" data-labels='${JSON.stringify(labels)}'>
      <div class="case-backdrop" data-case-close></div>
      <div class="case-dialog" role="dialog" aria-modal="true" aria-labelledby="case-title">
        <button class="case-close" aria-label="${labels.close}" data-case-close>
          <span aria-hidden="true">×</span>
        </button>
        <div class="case-scroll">
          <div class="case-content">
            <aside class="case-meta">
              <span class="case-num mono"></span>
              <h3 class="case-title" id="case-title"></h3>
              <span class="case-cat eyebrow no-line"></span>
              <p class="case-desc"></p>
              <dl class="case-info"></dl>
              <a class="case-link btn btn-ghost" target="_blank" rel="noopener" hidden>
                <span class="case-link-label">${labels.visit}</span> <span class="btn-arrow">→</span>
              </a>
            </aside>
            <div class="case-gallery"></div>
          </div>
        </div>
      </div>
    </div>`;
}

function processHTML(pr) {
  const steps = pr.steps.map(s => `
    <div class="process-step">
      <span class="num">${s.n}</span>
      <div class="t">${s.t}</div>
      <div class="d">${s.d}</div>
    </div>`).join("");
  return `
    <section id="process" class="process section-pad">
      <div class="shell">
        <div class="process-head">
          <span class="eyebrow no-line">${pr.eyebrow}</span>
          <span class="script-md" style="display:block;color:var(--ink);margin-top:8px">${pr.script}</span>
          <h2 class="h-section">${commaSplitItalic(pr.title)}</h2>
        </div>
        <div class="process-grid">${steps}</div>
      </div>
    </section>`;
}

function contactHTML(c) {
  return `
    <section id="contact" class="contact section-pad">
      <div class="shell">
        <div class="contact-grid">
          <div class="contact-left">
            <span class="eyebrow on-dark">${c.eyebrow}</span>
            <span class="script-md" style="display:block;margin-top:14px">${c.script}</span>
            <h2 class="h-section" style="margin-top:4px">${c.title}<br/><em>${c.titleAlt}</em></h2>
            <p class="lead">${c.sub}</p>
            <div class="contact-direct">
              <a href="mailto:info@hexisai.eu">
                <span class="icon">@</span>
                info@hexisai.eu
                <span class="arrow">→</span>
              </a>
              <a href="https://wa.me/393894732108">
                <span class="icon">W</span>
                +39 389 473 2108
                <span class="arrow">→</span>
              </a>
              <a href="https://www.linkedin.com/in/chiarabarretta" target="_blank" rel="noopener">
                <span class="icon">IN</span>
                Chiara Barretta
                <span class="arrow">→</span>
              </a>
            </div>
          </div>

          <form class="form-card" id="brief-form">
            <h3>${c.formH3}</h3>

            <div class="form-row">
              <label>${c.labelName}</label>
              <input type="text" name="name" required placeholder="${c.phName}" />
            </div>
            <div class="form-row">
              <label>${c.labelEmail}</label>
              <input type="email" name="email" required placeholder="hello@brand.com" />
            </div>
            <div class="form-row">
              <label>${c.labelMsg}</label>
              <textarea name="message" required placeholder="${c.phMsg}"></textarea>
            </div>

            <div class="form-foot">
              <button type="submit" class="btn">${c.submit} <span class="btn-arrow">→</span></button>
            </div>

            <div class="form-confirmation" aria-live="polite">
              <span class="form-confirmation-mark">✓</span>
              <p>${c.sent}</p>
            </div>
          </form>
        </div>
      </div>
    </section>`;
}

function faqHTML(f) {
  const items = f.items.map((it, i) => `
    <li class="faq-item${openFaq === i ? " open" : ""}" data-faq-index="${i}">
      <div class="faq-q">
        <span>${it.q}</span>
        <span class="faq-toggle">+</span>
      </div>
      <div class="faq-a"><p>${it.a}</p></div>
    </li>`).join("");
  return `
    <section id="faq" class="faq section-pad">
      <div class="shell">
        <div class="faq-grid">
          <div class="faq-left">
            <span class="eyebrow">${f.eyebrow}</span>
            <span class="script-md" style="display:block;margin-top:14px">${f.script}</span>
          </div>
          <ul class="faq-list" style="list-style:none">${items}</ul>
        </div>
      </div>
    </section>`;
}

function footerHTML(f) {
  return `
    <footer class="footer">
      <div class="shell">
        <div class="footer-big">
          <span class="script">let's</span>
          <em>build something good</em>
        </div>
        <div class="footer-row">
          <div>
            <div class="logo" style="color:var(--nude)">
              <span class="logo-script" style="color:var(--gold)">C.B.</span>
              <span>Chiara Barretta</span>
            </div>
            <div class="mono" style="margin-top:8px">${f.tagline} · ${f.basedIn}</div>
          </div>
          <div class="row-flex" style="gap:32px">
            <a href="mailto:info@hexisai.eu" class="mono">info@hexisai.eu</a>
            <a href="https://wa.me/393894732108" class="mono">+39 389 473 2108</a>
            <div class="footer-social">
              <a href="https://www.linkedin.com/in/chiarabarretta" target="_blank" rel="noopener" aria-label="LinkedIn">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.95v5.66H9.36V9h3.41v1.56h.05c.47-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z"/></svg>
              </a>
              <a href="https://www.upwork.com/freelancers/~01bceb46ecd3cb024e?mp_source=share" target="_blank" rel="noopener" aria-label="Upwork">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.56 5.34c-2.4 0-4.3 1.6-5.06 4.06-1.16-1.76-2.04-3.86-2.55-5.66H8.34v6.78a2.42 2.42 0 1 1-4.84 0V3.74H0v6.78c0 3.45 2.83 6.28 6.28 6.28a6.3 6.3 0 0 0 6.28-6.28V8.84c.49 1.04 1.07 2.04 1.74 3.04l-1.5 7.02h3.16l1.07-5.06c.95.59 2 .94 3.15.94 2.56 0 4.65-2.1 4.65-4.7s-2.1-4.74-4.65-4.74zm0 6.13c-.87 0-1.7-.38-2.45-.97l.27-1.04c.21-1.17 1.05-1.95 2.18-1.95 1.06 0 1.97.9 1.97 1.98a1.98 1.98 0 0 1-1.97 1.98z"/></svg>
              </a>
            </div>
          </div>
          <div class="footer-meta">
            <span class="mono">© ${new Date().getFullYear()} · ${f.rights}</span>
            <a href="#privacy" class="mono privacy-trigger" data-open="privacy">${f.privacy}</a>
          </div>
        </div>
      </div>
    </footer>`;
}

function privacyModalHTML(f) {
  return `
    <div class="privacy-modal" id="privacy-modal" aria-hidden="true">
      <div class="privacy-backdrop" data-privacy-close></div>
      <div class="privacy-dialog" role="dialog" aria-modal="true" aria-labelledby="privacy-title">
        <button class="privacy-close" aria-label="${f.privacyClose}" data-privacy-close>
          <span aria-hidden="true">×</span>
        </button>
        <div class="privacy-scroll">
          <article class="privacy-content">${f.privacyContent}</article>
        </div>
      </div>
    </div>`;
}

function render() {
  const t = COPY[lang];
  document.documentElement.lang = lang;
  const root = document.getElementById("full-site");
  root.innerHTML =
    navHTML(t) +
    heroHTML(t.hero) +
    aboutHTML(t.about) +
    servicesHTML(t.services) +
    portfolioHTML(t.portfolio) +
    processHTML(t.process) +
    contactHTML(t.contact) +
    faqHTML(t.faq) +
    footerHTML(t.footer) +
    caseModalHTML(t.portfolio) +
    privacyModalHTML(t.footer);
  wireSection();
}

function wireSection() {
  // Restore mobile menu state after re-render (e.g. language switch)
  if (menuOpen) {
    const m = document.getElementById("mobile-menu");
    if (m) m.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  // Language toggle
  document.querySelectorAll(".lang-toggle button").forEach(b => {
    b.addEventListener("click", () => {
      const next = b.dataset.lang;
      if (next && next !== lang) {
        lang = next;
        const y = window.scrollY;
        render();
        window.scrollTo(0, y);
      }
    });
  });

  // Mobile menu toggle
  const menuToggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      if (menuOpen) closeMobileMenu();
      else openMobileMenu();
    });
    mobileMenu.querySelectorAll("[data-menu-link]").forEach(a => {
      a.addEventListener("click", () => { closeMobileMenu(); });
    });
  }
  if (!window.__mobileMenuKeyBound) {
    document.addEventListener("keydown", (e) => {
      const m = document.getElementById("mobile-menu");
      if (!m || !m.classList.contains("open")) return;
      if (e.key === "Escape") { closeMobileMenu(); return; }
      if (e.key === "Tab") trapMobileMenuFocus(e, m);
    });
    window.__mobileMenuKeyBound = true;
  }
  if (!window.__mobileMenuResizeBound) {
    window.addEventListener("resize", () => {
      if (window.innerWidth > 860 && menuOpen) closeMobileMenu();
    });
    window.__mobileMenuResizeBound = true;
  }

  // FAQ accordion
  document.querySelectorAll(".faq-item").forEach(li => {
    li.addEventListener("click", () => {
      const i = parseInt(li.dataset.faqIndex, 10);
      openFaq = openFaq === i ? -1 : i;
      document.querySelectorAll(".faq-item").forEach(el => {
        el.classList.toggle("open", parseInt(el.dataset.faqIndex, 10) === openFaq);
      });
    });
  });

  // Portfolio hover preview + case modal
  const portfolio = document.querySelector(".portfolio");
  const preview = document.getElementById("work-preview");
  if (portfolio && preview) {
    const previewLabel = preview.querySelector(".ph");
    const previewImg = preview.querySelector(".work-preview-img");
    portfolio.addEventListener("mousemove", (e) => {
      preview.style.left = e.clientX + "px";
      preview.style.top = e.clientY + "px";
    });
    document.querySelectorAll(".work-row").forEach(row => {
      row.addEventListener("mouseenter", () => {
        const idx = parseInt(row.dataset.workIndex, 10);
        const item = COPY[lang].portfolio.items[idx];
        const firstShot = item && Array.isArray(item.gallery) && item.gallery[0];
        if (firstShot && firstShot.src) {
          previewImg.src = firstShot.src;
          preview.classList.add("has-image");
        } else {
          previewImg.removeAttribute("src");
          preview.classList.remove("has-image");
        }
        previewLabel.setAttribute("data-label", row.dataset.workLabel || "");
        preview.classList.add("visible");
      });
      row.addEventListener("mouseleave", () => {
        preview.classList.remove("visible");
      });
      row.addEventListener("click", (e) => {
        if (!row.classList.contains("has-case")) return;
        e.preventDefault();
        const idx = parseInt(row.dataset.workIndex, 10);
        const item = COPY[lang].portfolio.items[idx];
        if (item) openCaseModal(item);
      });
    });
  }

  // Case modal close handlers
  const modal = document.getElementById("case-modal");
  if (modal) {
    modal.querySelectorAll("[data-case-close]").forEach(el => {
      el.addEventListener("click", closeCaseModal);
    });
  }
  if (!window.__caseModalKeyBound) {
    document.addEventListener("keydown", (e) => {
      const m = document.getElementById("case-modal");
      if (e.key === "Escape" && m && m.classList.contains("open")) closeCaseModal();
    });
    window.__caseModalKeyBound = true;
  }

  // Form
  const form = document.getElementById("brief-form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      form.reset();
      form.classList.add("sent");
      setTimeout(() => { form.classList.remove("sent"); }, 5000);
    });
  }

  // Privacy modal
  document.querySelectorAll('[data-open="privacy"]').forEach(el => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      openPrivacyModal(el);
    });
  });
  const pModal = document.getElementById("privacy-modal");
  if (pModal) {
    pModal.querySelectorAll("[data-privacy-close]").forEach(el => {
      el.addEventListener("click", closePrivacyModal);
    });
  }
  if (!window.__privacyModalKeyBound) {
    document.addEventListener("keydown", (e) => {
      const m = document.getElementById("privacy-modal");
      if (!m || !m.classList.contains("open")) return;
      if (e.key === "Escape") { closePrivacyModal(); return; }
      if (e.key === "Tab") trapPrivacyFocus(e, m);
    });
    window.__privacyModalKeyBound = true;
  }
}

function openCaseModal(item) {
  const modal = document.getElementById("case-modal");
  if (!modal) return;
  const labels = JSON.parse(modal.dataset.labels || "{}");

  modal.querySelector(".case-num").textContent = `Case ${item.n}`;
  modal.querySelector(".case-title").textContent = item.t;
  modal.querySelector(".case-cat").textContent = item.cat;
  modal.querySelector(".case-desc").textContent = item.longDesc || item.desc || "";

  const info = modal.querySelector(".case-info");
  const rows = [];
  if (item.client) rows.push([labels.client, item.client]);
  if (item.role)   rows.push([labels.role, item.role]);
  if (item.year)   rows.push([labels.year, item.year]);
  info.innerHTML = rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("");

  const link = modal.querySelector(".case-link");
  if (item.link) {
    link.href = item.link;
    link.hidden = false;
  } else {
    link.hidden = true;
  }

  const gallery = modal.querySelector(".case-gallery");
  const shots = (item.gallery || []).map(s => typeof s === "string" ? { src: s, name: "", tag: "" } : s);
  gallery.innerHTML = shots.map((s, i) => {
    const num = String(i + 1).padStart(2, "0");
    const left = s.name ? `${num} — ${s.name}` : num;
    const label = `${item.t} — ${s.name || `shot ${i + 1}`}`;
    const media = s.type === "video"
      ? `<video class="case-shot-video" autoplay loop muted playsinline preload="metadata"${s.poster ? ` poster="${s.poster}"` : ""} aria-label="${label}">
            ${s.webm ? `<source src="${s.webm}" type="video/webm" />` : ""}
            ${s.mp4 ? `<source src="${s.mp4}" type="video/mp4" />` : ""}
          </video>`
      : `<img src="${s.src}" alt="${label}" loading="lazy" />`;
    return `
      <figure class="case-shot">
        <div class="case-shot-frame">${media}</div>
        <figcaption class="case-shot-caption">
          <span>${left}</span>
          ${s.tag ? `<span>${s.tag}</span>` : ""}
        </figcaption>
      </figure>`;
  }).join("");

  const scroll = modal.querySelector(".case-scroll");
  if (scroll) scroll.scrollTop = 0;

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";

  setupCaseVideoObserver(scroll);
}

let caseVideoObserver = null;

function setupCaseVideoObserver(root) {
  teardownCaseVideoObserver();
  const videos = document.querySelectorAll(".case-shot-video");
  if (!videos.length) return;
  caseVideoObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const v = entry.target;
      if (entry.isIntersecting) {
        const p = v.play();
        if (p && typeof p.catch === "function") p.catch(() => {});
      } else {
        v.pause();
      }
    });
  }, { root: root || null, threshold: 0.5 });
  videos.forEach(v => caseVideoObserver.observe(v));
}

function teardownCaseVideoObserver() {
  if (caseVideoObserver) {
    caseVideoObserver.disconnect();
    caseVideoObserver = null;
  }
  document.querySelectorAll(".case-shot-video").forEach(v => {
    try { v.pause(); } catch (_) {}
  });
}

function closeCaseModal() {
  const modal = document.getElementById("case-modal");
  if (!modal) return;
  teardownCaseVideoObserver();
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function openMobileMenu() {
  const modal = document.getElementById("mobile-menu");
  const toggle = document.getElementById("menu-toggle");
  if (!modal || !toggle) return;
  menuOpen = true;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  toggle.setAttribute("aria-expanded", "true");
  document.body.style.overflow = "hidden";
  const firstLink = modal.querySelector("[data-menu-link]");
  if (firstLink) setTimeout(() => firstLink.focus(), 60);
}

function closeMobileMenu() {
  const modal = document.getElementById("mobile-menu");
  const toggle = document.getElementById("menu-toggle");
  if (!modal || !toggle) return;
  menuOpen = false;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  toggle.setAttribute("aria-expanded", "false");
  document.body.style.overflow = "";
  if (typeof toggle.focus === "function") toggle.focus();
}

function trapMobileMenuFocus(e, modal) {
  const toggle = document.getElementById("menu-toggle");
  const inner = Array.from(modal.querySelectorAll(
    'button:not([disabled]), [href]:not([disabled])'
  ));
  // Toggle button sits in nav (outside dialog) but acts as the close X
  const list = toggle ? [...inner, toggle] : inner;
  if (!list.length) { e.preventDefault(); return; }
  const first = list[0];
  const last = list[list.length - 1];
  const active = document.activeElement;
  if (e.shiftKey) {
    if (active === first || !list.includes(active)) {
      e.preventDefault();
      last.focus();
    }
  } else {
    if (active === last || !list.includes(active)) {
      e.preventDefault();
      first.focus();
    }
  }
}

let privacyTrigger = null;

function getPrivacyFocusables(modal) {
  return Array.from(modal.querySelectorAll(
    'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
  ));
}

function openPrivacyModal(trigger) {
  const modal = document.getElementById("privacy-modal");
  if (!modal) return;
  privacyTrigger = trigger || document.activeElement;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  const scroll = modal.querySelector(".privacy-scroll");
  if (scroll) scroll.scrollTop = 0;
  const closeBtn = modal.querySelector(".privacy-close");
  if (closeBtn) closeBtn.focus();
}

function closePrivacyModal() {
  const modal = document.getElementById("privacy-modal");
  if (!modal) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  if (privacyTrigger && typeof privacyTrigger.focus === "function") {
    privacyTrigger.focus();
  }
  privacyTrigger = null;
}

function trapPrivacyFocus(e, modal) {
  const focusables = getPrivacyFocusables(modal);
  if (!focusables.length) { e.preventDefault(); return; }
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  const active = document.activeElement;
  if (e.shiftKey && (active === first || !modal.contains(active))) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && (active === last || !modal.contains(active))) {
    e.preventDefault();
    first.focus();
  }
}

document.addEventListener("DOMContentLoaded", render);
