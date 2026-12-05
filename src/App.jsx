import { useEffect, useRef, useState } from "react";

const CONTACT = "contact@issa-diallo.com";
const makeMail = (subject, body) =>
  "mailto:" + CONTACT + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);

const VIEWS = [
  {
    num: "01",
    label: "Original",
    eyebrow: "LA BOISSON · 01 / 03",
    title: "La datte,",
    italic: "autrement.",
    description: "Une nouvelle façon de découvrir la datte. Des bulles fines, une recette courte et une signature singulière dans l'univers des boissons sans alcool.",
    fact: "25 cl",
    factTitle: "Canette slim",
    theme: "original"
  },
  {
    num: "02",
    label: "La recette",
    eyebrow: "LA RECETTE · 02 / 03",
    title: "L'essentiel,",
    italic: "dans chaque goutte.",
    description: "De l'eau gazeuse, du concentré d'extrait de dattes, du jus de citron concentré et des arômes naturels. Rien de plus dans la liste d'ingrédients déclarée.",
    fact: "0,0 %",
    factTitle: "Alcool",
    theme: "recipe"
  },
  {
    num: "03",
    label: "Professionnels",
    eyebrow: "DISTRIBUTION · 03 / 03",
    title: "Une nouvelle",
    italic: "référence à découvrir.",
    description: "Un conditionnement professionnel et une organisation d'approvisionnement pensée pour la distribution en France et en Suisse.",
    fact: "3 456",
    factTitle: "Canettes par palette",
    theme: "trade"
  }
];

const QUESTIONS = [
  ["Quelle est la composition ?", "Eau gazeuse, concentré d'extrait de dattes, jus de citron concentré et arômes naturels, selon la fiche technique Seven Dates Original du 2 novembre 2026."],
  ["Est-ce une boisson sans sucre ?", "Non. La fiche technique indique 10 g de sucres pour 100 ml, dont 0 g de sucres ajoutés déclarés. La conformité réglementaire de cette allégation doit être confirmée sur l'étiquette destinée au marché concerné."],
  ["Quelle est la quantité minimale de commande ?", "L'offre professionnelle actuellement confirmée porte sur un camion complet de 25 palettes, soit 86 400 canettes. Aucune commande fractionnée n'est garantie."],
  ["Quels sont les délais d'approvisionnement ?", "La production est lancée à la commande. Le délai communiqué est d'environ 8 semaines entre confirmation et expédition, sans inclure le transport final."],
  ["Comment fonctionne la livraison en Suisse ?", "L'offre actuelle est établie en DAP au lieu convenu en Suisse. Le vendeur organise le transport ; le dédouanement et les taxes d'importation restent à la charge de l'acheteur."],
  ["Les documents qualité sont-ils disponibles ?", "La fiche technique et plusieurs certificats ont été reçus. La portée de certains certificats et l'étiquetage final sont à confirmer pour le lot et le marché visés. Le dossier technique peut être communiqué dans le cadre de l'étude de référencement."]
];

function Icon({ name, size = 20 }) {
  const common = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true };
  const path = {
    arrow: <><path d="M4 12h16M14 6l6 6-6 6"/></>,
    arrowUp: <><path d="M5 19 19 5M8 5h11v11"/></>,
    leaf: <><path d="M20 4C8 3 4 9 4 16c0 3 3 4 6 3 6-2 10-9 10-15Z"/><path d="M6 19c3-5 7-8 12-11"/></>,
    bubbles: <><circle cx="7" cy="17" r="3"/><circle cx="16" cy="10" r="5"/><circle cx="7" cy="5" r="2"/></>,
    box: <><path d="m3 7 9-4 9 4-9 5-9-5Z"/><path d="M3 7v10l9 5 9-5V7M12 12v10"/></>,
    truck: <><path d="M2 5h12v12H2zM14 9h4l4 4v4h-8"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/></>,
    clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
    check: <path d="m4 12 5 5L20 6"/>,
    minus: <path d="M5 12h14"/>,
    plus: <path d="M12 5v14M5 12h14"/>,
    menu: <path d="M4 7h16M4 12h16M4 17h16"/>,
    close: <path d="m5 5 14 14M19 5 5 19"/>,
    globe: <><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c5 5 5 13 0 18M12 3c-5 5-5 13 0 18"/></>,
    spark: <><path d="m12 2 2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4L12 2Z"/></>
  }[name];
  return <svg {...common}>{path}</svg>;
}

function BrandMark({ compact = false }) {
  return <a className="brand" href="#accueil" aria-label="Seven Dates — retour à l'accueil">
    <span className="brand-sun" aria-hidden="true"><span>7</span></span>
    <span className="brand-words"><strong>SEVEN DATES</strong>{!compact && <small>ORIGINAL · 25 CL</small>}</span>
  </a>;
}

function CanVisual({ spin, onPointerMove, onPointerLeave, onPointerDown, onPointerUp, dragging }) {
  return <div
    className={"product-stage" + (dragging ? " dragging" : "")}
    onPointerMove={onPointerMove}
    onPointerLeave={onPointerLeave}
    onPointerDown={onPointerDown}
    onPointerUp={onPointerUp}
    role="img"
    aria-label="Illustration animée de la canette dorée et verte Seven Dates Original"
  >
    <div className="orbit orbit-one" /><div className="orbit orbit-two" />
    <div className="can-shadow" />
    <div className="can-float" style={{ "--spin": spin + "deg" }}>
      <div className="can-body">
        <div className="can-top"><span className="can-opening" /></div>
        <div className="can-green"><span className="crown">✦</span> THE KING OF DRINKS</div>
        <div className="can-label">
          <span className="can-overline">SINCE 2010</span>
          <span className="can-brand-name">SEVEN DATES</span>
          <span className="can-original">ORIGINAL</span>
          <span className="date-seal"><span className="seal-number">7</span><span className="seal-word">DATES</span></span>
          <span className="can-caption">FROM THE BEST DATES</span>
          <span className="can-flags">NO ADDED SUGAR · 0% ALCOHOL</span>
          <span className="can-bottom-text">TASTE OF NATURE</span>
        </div>
        <div className="can-rim" />
      </div>
    </div>
    <span className="float-date date-one" aria-hidden="true">✹</span>
    <span className="float-date date-two" aria-hidden="true">✧</span>
    <span className="float-date date-three" aria-hidden="true">✹</span>
    <span className="drag-label">SURVOLEZ LA CANETTE <span>↗</span></span>
  </div>;
}

function Reveal({ children, className = "" }) {
  const el = useRef(null);
  useEffect(() => {
    if (!el.current) return;
    if (!("IntersectionObserver" in window)) { el.current.classList.add("is-visible"); return; }
    const io = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("is-visible"); io.unobserve(entry.target); }
    }), { threshold: .12 });
    io.observe(el.current);
    return () => io.disconnect();
  }, []);
  return <div ref={el} className={"reveal " + className}>{children}</div>;
}

const inquiryHref = makeMail("Seven Dates Original — Demande d'informations B2B", "Bonjour,\n\nJe souhaite recevoir des informations sur Seven Dates Original 25 cl et les conditions professionnelles de distribution.\n\nEntreprise :\nPays et ville :\nVolume envisagé :\n\nCordialement,");

export default function App() {
  const [view, setView] = useState(0);
  const [spin, setSpin] = useState(-12);
  const [dragging, setDragging] = useState(false);
  const [faq, setFaq] = useState(0);
  const [trucks, setTrucks] = useState(1);
  const [menuOpen, setMenuOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [nowYear] = useState(() => new Date().getFullYear());
  const current = VIEWS[view];
  const lastX = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const room = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(room > 0 ? 100 * window.scrollY / room : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
      if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) return;
      if (event.key === "ArrowRight") setView(v => (v + 1) % VIEWS.length);
      if (event.key === "ArrowLeft") setView(v => (v + VIEWS.length - 1) % VIEWS.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const onPointerMove = (e) => {
    if (e.pointerType === "touch" && !dragging) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const relative = (e.clientX - rect.left) / rect.width;
    if (dragging) {
      setSpin(s => Math.max(-35, Math.min(35, s + (e.clientX - lastX.current) * .27)));
      lastX.current = e.clientX;
    } else {
      setSpin((relative - .5) * 28);
    }
  };

  return <div className={"site theme-" + current.theme}>
    <div className="reading-progress" style={{ width: progress + "%" }} />
    <header className="header-shell" id="accueil">
      <BrandMark />
      <nav className={"desktop-nav " + (menuOpen ? "open" : "")} aria-label="Navigation principale">
        <a onClick={() => setMenuOpen(false)} href="#produit">La boisson</a>
        <a onClick={() => setMenuOpen(false)} href="#savoir-faire">La recette</a>
        <a onClick={() => setMenuOpen(false)} href="#professionnels">Professionnels</a>
        <a onClick={() => setMenuOpen(false)} href="#faq">Questions</a>
      </nav>
      <a className="header-cta" href={inquiryHref}>Nous contacter <Icon name="arrowUp" size={16}/></a>
      <button className="menu-toggle" onClick={() => setMenuOpen(v => !v)} aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"} aria-expanded={menuOpen}><Icon name={menuOpen ? "close" : "menu"} size={24}/></button>
    </header>

    <main>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-grain" />
        <div className="bubbles" aria-hidden="true">{Array.from({ length: 22 }, (_, i) =>
          <span key={i} style={{ "--i": i, "--bx": ((i * 47 + 13) % 97) + "%", "--duration": (6 + i % 6) + "s", "--delay": -(i % 12) + "s", "--size": (3 + i % 9) + "px" }} />)}</div>
        <span className="hero-outline" aria-hidden="true">ORIGINAL</span>
        <div className="hero-copy" key={view}>
          <div className="eyebrow"><span className="eyebrow-dash" /> {current.eyebrow}</div>
          <h1 id="hero-title"><span>{current.title}</span><em>{current.italic}</em></h1>
          <p className="hero-description">{current.description}</p>
          <div className="hero-actions">
            <a className="button button-gold" href="#produit">Découvrir <Icon name="arrowUp" size={18}/></a>
            <a className="button button-outline" href="#professionnels">Espace B2B <Icon name="arrow" size={18}/></a>
          </div>
        </div>
        <CanVisual spin={spin} dragging={dragging}
          onPointerMove={onPointerMove}
          onPointerLeave={() => { if (!dragging) setSpin(-12); }}
          onPointerDown={e => { setDragging(true); lastX.current = e.clientX; e.currentTarget.setPointerCapture?.(e.pointerId); }}
          onPointerUp={() => setDragging(false)}
        />
        <div className="hero-side">
          <span className="hero-side-label">LA SIGNATURE ORIGINAL</span>
          <strong>{current.fact}</strong>
          <span>{current.factTitle}</span>
          <div className="side-rule"/>
          <span className="hero-side-second">UNE SAVEUR HORS DU COMMUN</span>
        </div>
        <div className="hero-bottom">
          <div className="scene-switcher" role="group" aria-label="Explorer Seven Dates">
            {VIEWS.map((scene, i) => <button key={scene.num} className={"scene-button" + (view === i ? " selected" : "")} aria-pressed={view === i} onClick={() => setView(i)}>
              <span className="scene-number">{scene.num}</span><span>{scene.label}</span><i/>
            </button>)}
          </div>
          <a href="#produit" className="scroll-cue">DÉFILER POUR DÉCOUVRIR <span>↓</span></a>
        </div>
        <div className="hero-liquid" aria-hidden="true" />
      </section>

      <section className="intro-section content-section" id="produit">
        <div className="section-container">
          <Reveal className="eyebrow dark">01 / UNE AUTRE IDÉE DU SOFT DRINK</Reveal>
          <div className="intro-grid">
            <Reveal>
              <h2>Un fruit millénaire.<br/><em>Une nouvelle expérience.</em></h2>
            </Reveal>
            <Reveal>
              <p className="large-body">Seven Dates Original propose une boisson pétillante à partir d'extrait de dattes : une recette courte, une personnalité singulière et un format pratique à découvrir au quotidien.</p>
              <p className="note-text">La description et les valeurs présentées reposent sur la fiche technique du 02/11/2026.</p>
            </Reveal>
          </div>
          <div className="pillars">
            <Reveal className="pillar"><span className="pillar-icon"><Icon name="bubbles" size={29}/></span><strong>Une boisson pétillante</strong><p>Une expérience fraîche, portée par les bulles.</p></Reveal>
            <Reveal className="pillar"><span className="pillar-icon"><Icon name="leaf" size={29}/></span><strong>Une recette courte</strong><p>Quatre familles d'ingrédients déclarées.</p></Reveal>
            <Reveal className="pillar"><span className="pillar-icon"><Icon name="spark" size={29}/></span><strong>Sans alcool</strong><p>0,0 % vol. selon la fiche technique.</p></Reveal>
          </div>
        </div>
      </section>

      <section className="formula-section content-section" id="savoir-faire">
        <div className="section-container formula-layout">
          <Reveal className="formula-heading">
            <div className="eyebrow">02 / LA RECETTE</div>
            <h2>La datte<br/><em>en lumière.</em></h2>
            <p>Une composition pensée autour de l'extrait de dattes, avec une touche de citron et des arômes naturels.</p>
            <a className="text-link" href={inquiryHref}>Demander la fiche technique <Icon name="arrowUp" size={17}/></a>
          </Reveal>
          <Reveal className="ingredients-card">
            <span className="card-overline">ORIGINAL · 250 ML</span>
            <div className="ingredient-row"><span>01</span><strong>Eau gazeuse</strong></div>
            <div className="ingredient-row"><span>02</span><strong>Concentré d'extrait de dattes</strong></div>
            <div className="ingredient-row"><span>03</span><strong>Jus de citron concentré</strong></div>
            <div className="ingredient-row"><span>04</span><strong>Arômes naturels</strong></div>
            <div className="nutritional">
              <div><strong>40</strong><span>kcal / 100 ml</span></div>
              <div><strong>10 g</strong><span>sucres / 100 ml</span></div>
              <div><strong>0 g</strong><span>sucres ajoutés déclarés*</span></div>
            </div>
            <p className="legal-note">* Mention de la fiche technique ; l'allégation « sans sucres ajoutés » et son étiquetage sont à valider pour le marché concerné.</p>
          </Reveal>
        </div>
      </section>

      <section className="trade-section content-section" id="professionnels">
        <div className="section-container">
          <Reveal className="trade-heading">
            <div className="eyebrow dark">03 / POUR LES PROFESSIONNELS</div>
            <h2>Une nouvelle référence.<br/><em>Un vrai format de distribution.</em></h2>
            <p>Pour les enseignes, importateurs et grossistes qui souhaitent explorer une offre différente dans le rayon des boissons sans alcool.</p>
          </Reveal>
          <div className="trade-metrics">
            <Reveal className="metric"><Icon name="box" size={24}/><strong>24</strong><span>canettes / carton</span></Reveal>
            <Reveal className="metric"><Icon name="box" size={24}/><strong>3 456</strong><span>canettes / palette</span></Reveal>
            <Reveal className="metric"><Icon name="truck" size={24}/><strong>25</strong><span>palettes minimum</span></Reveal>
            <Reveal className="metric"><Icon name="clock" size={24}/><strong>≈ 8 sem.</strong><span>avant expédition</span></Reveal>
          </div>
          <Reveal className="quantity-panel">
            <div>
              <span className="card-overline">ESTIMATEUR DE VOLUME · COMMANDES COMPLÈTES</span>
              <h3>Projetez votre approvisionnement</h3>
              <p>Simulation des quantités sur la base de l'offre actuelle : 25 palettes par camion. Il ne s'agit pas d'une commande en ligne.</p>
            </div>
            <div className="quantity-tool">
              <div className="stepper"><button onClick={() => setTrucks(n => Math.max(1, n - 1))} disabled={trucks === 1} aria-label="Retirer un camion"><Icon name="minus"/></button><strong>{trucks}</strong><button onClick={() => setTrucks(n => Math.min(5, n + 1))} disabled={trucks === 5} aria-label="Ajouter un camion"><Icon name="plus"/></button></div>
              <span>camion{trucks > 1 ? "s" : ""} complet{trucks > 1 ? "s" : ""}</span>
              <div className="estimated-volume"><strong>{(trucks * 86400).toLocaleString("fr-FR")}</strong><span>canettes</span></div>
              <div className="vol-summary">{trucks * 25} palettes · {(trucks * 3600).toLocaleString("fr-FR")} cartons</div>
            </div>
          </Reveal>
          <div className="trade-conditions">
            <Reveal><Icon name="globe" size={23}/><div><strong>France</strong><p>Offre franco toute France pour camion complet, selon les conditions communiquées.</p></div></Reveal>
            <Reveal><Icon name="truck" size={23}/><div><strong>Suisse</strong><p>Livraison DAP au lieu convenu, dédouanement et taxes à la charge de l'acheteur.</p></div></Reveal>
            <Reveal><Icon name="clock" size={23}/><div><strong>Production à la commande</strong><p>Environ 8 semaines entre la confirmation et l'expédition ; livraison ensuite.</p></div></Reveal>
          </div>
          <Reveal className="trade-cta">
            <div><span className="eyebrow">ET SI NOUS EN PARLIONS ?</span><h3>Étudions votre projet<br/>de distribution.</h3></div>
            <a className="button button-gold" href={inquiryHref}>Demander le dossier B2B <Icon name="arrowUp" size={18}/></a>
          </Reveal>
        </div>
      </section>

      <section className="faq-section content-section" id="faq">
        <div className="section-container faq-layout">
          <Reveal><div className="eyebrow dark">04 / VOS QUESTIONS</div><h2>Tout savoir<br/><em>sur l'Original.</em></h2><p>Les réponses essentielles pour découvrir le produit ou étudier son référencement.</p></Reveal>
          <div className="faq-list">
            {QUESTIONS.map(([q, a], i) => <div key={q} className={"faq-item" + (faq === i ? " expanded" : "")}>
              <button onClick={() => setFaq(faq === i ? -1 : i)} aria-expanded={faq === i} aria-controls={"faq-answer-" + i}><span>{q}</span><Icon name={faq === i ? "minus" : "plus"} size={20}/></button>
              <div id={"faq-answer-" + i} className="faq-answer" hidden={faq !== i}><p>{a}</p></div>
            </div>)}
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-inner">
          <div className="eyebrow">POUR LES PARTENAIRES PROFESSIONNELS</div>
          <h2>La suite<br/><em>s'écrit ensemble.</em></h2>
          <p>Une question, un projet de référencement ou une demande de documentation ? Parlons de votre marché.</p>
          <a className="button button-gold" href={inquiryHref}>Prendre contact <Icon name="arrowUp" size={18}/></a>
          <div className="contact-decoration" aria-hidden="true">7</div>
        </div>
      </section>
    </main>
    <footer><BrandMark compact/><span>Présentation commerciale indépendante · Informations susceptibles d'être confirmées avant contractualisation.</span><span>© {nowYear} Seven Dates — Présentation B2B</span></footer>
  </div>;
}
