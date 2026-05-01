/* global React, ReactDOM, CONTENT, TweaksPanel, useTweaks, TweakSection, TweakRadio, TweakSelect, TweakToggle, TweakSlider, TweakColor */
const { useState, useEffect, useMemo, useRef } = React;

const DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "#d4ff3a",
  "displayFont": "Archivo",
  "bodyFont": "Space Grotesk",
  "monoFont": "JetBrains Mono",
  "density": "comfortable",
  "buttonStyle": "block",
  "showPhoto": true,
  "motion": 1,
  "heroLayout": "split"
}/*EDITMODE-END*/;

const FONT_DISPLAY_OPTIONS = ["Archivo", "Space Grotesk", "JetBrains Mono"];
const FONT_BODY_OPTIONS = ["Space Grotesk", "Archivo", "JetBrains Mono"];

// ───────── Reusable bits ─────────
function Kicker({ children }) {
  return <div className="kicker">{children}</div>;
}

function SectionHead({ kicker, title }) {
  return (
    <div className="section-head">
      <Kicker>{kicker}</Kicker>
      <h2 className="section-title">{title}</h2>
    </div>
  );
}

function Btn({ children, variant = "primary", as = "button", ...props }) {
  const Tag = as;
  return <Tag className={`btn btn-${variant}`} {...props}>{children}</Tag>;
}

// ───────── Header ─────────
function Header({ lang, setLang, theme, setTheme, t }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header className={`hdr ${scrolled ? "hdr-scrolled" : ""}`}>
      <div className="hdr-inner">
        <a href="#top" className="brand">
          <span className="brand-mark">JM</span>
          <span className="brand-name">Juan Maneiro</span>
        </a>
        <nav className="nav">
          <a href="#about">{t.nav.about}</a>
          <a href="#experience">{t.nav.experience}</a>
          <a href="#skills">{t.nav.skills}</a>
          <a href="#education">{t.nav.education}</a>
          <a href="#contact">{t.nav.contact}</a>
        </nav>
        <div className="hdr-actions">
          <div className="lang-toggle" role="tablist" aria-label="Language">
            <button className={lang === "es" ? "on" : ""} onClick={() => setLang("es")}>ES</button>
            <button className={lang === "en" ? "on" : ""} onClick={() => setLang("en")}>EN</button>
          </div>
          <button className="theme-btn" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label="Toggle theme">
            {theme === "dark" ? "◐" : "◑"}
          </button>
        </div>
      </div>
    </header>
  );
}

// ───────── Hero ─────────
function Hero({ t, tweaks }) {
  return (
    <section className={`hero hero-${tweaks.heroLayout}`} id="top">
      <div className="hero-grid">
        <div className="hero-left">
          <div className="hero-tag">
            <span className="dot" /> {t.hero.tag}
          </div>
          <h1 className="hero-name">
            {t.hero.name.split("\n").map((line, i) => <span key={i} className="hero-line">{line}</span>)}
          </h1>
          <div className="hero-role mono">{t.hero.role}</div>
          <p className="hero-pitch">{t.hero.pitch}</p>
          <div className="hero-ctas">
            <Btn as="a" href="#experience" variant="primary">→ {t.hero.cta1}</Btn>
            <Btn as="a" href="#contact" variant="ghost">{t.hero.cta2}</Btn>
          </div>
          <div className="hero-meta mono">
            {t.hero.meta.map((m, i) => <span key={i}>{m}</span>)}
          </div>
        </div>
        {tweaks.showPhoto && (
          <div className="hero-right">
            <div className="photo-frame">
              <img src="assets/juan.jpg" alt="Juan Mariano Maneiro" />
              <div className="photo-corner tl" />
              <div className="photo-corner tr" />
              <div className="photo-corner bl" />
              <div className="photo-corner br" />
            </div>
            <div className="photo-meta mono">
              <div><span>NAME</span><b>Juan M. Maneiro</b></div>
              <div><span>LOC</span><b>CABA / AR</b></div>
              <div><span>STATUS</span><b className="status-on">AVAILABLE</b></div>
            </div>
          </div>
        )}
      </div>
      <a href="#about" className="hero-scroll mono" aria-label="Scroll">
        <span>SCROLL ↓</span>
      </a>
    </section>
  );
}

// ───────── About ─────────
function About({ t }) {
  return (
    <section className="section section-about" id="about">
      <SectionHead kicker={t.about.kicker} title={t.about.title} />
      <div className="about-grid">
        {t.about.body.map((p, i) => (
          <p key={i} className="about-p" style={{ "--idx": i }}>{p}</p>
        ))}
      </div>
    </section>
  );
}

// ───────── Experience ─────────
function Experience({ t }) {
  const [open, setOpen] = useState(0);
  return (
    <section className="section section-exp" id="experience">
      <SectionHead kicker={t.experience.kicker} title={t.experience.title} />
      <div className="exp-list">
        {t.experience.jobs.map((job, i) => {
          const isOpen = open === i;
          return (
            <article key={i} className={`job ${isOpen ? "job-open" : ""}`}>
              <button className="job-head" onClick={() => setOpen(isOpen ? -1 : i)}>
                <div className="job-num mono">0{i + 1}</div>
                <div className="job-head-main">
                  <div className="job-role">{job.role}</div>
                  <div className="job-company mono">
                    <b>{job.company}</b><span className="sep">·</span><span>{job.period}</span><span className="sep">·</span><span>{job.location}</span>
                  </div>
                </div>
                <div className="job-toggle">{isOpen ? "−" : "+"}</div>
              </button>
              <div className="job-body" style={{ maxHeight: isOpen ? "1500px" : "0px" }}>
                <div className="job-body-inner">
                  <p className="job-summary">{job.summary}</p>
                  <ul className="job-bullets">
                    {job.bullets.map((b, j) => <li key={j}>{b}</li>)}
                  </ul>
                  <div className="job-stack">
                    {job.stack.map((s, j) => <span key={j} className="chip mono">{s}</span>)}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

// ───────── Skills ─────────
function Skills({ t }) {
  return (
    <section className="section section-skills" id="skills">
      <SectionHead kicker={t.skills.kicker} title={t.skills.title} />
      <div className="skills-grid">
        {t.skills.groups.map((g, i) => (
          <div key={i} className="skill-card">
            <div className="skill-card-head mono">[ {String(i + 1).padStart(2, "0")} ] {g.name}</div>
            <ul className="skill-list">
              {g.items.map((it, j) => <li key={j}>{it}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

// ───────── Education + Languages combined row ─────────
function EduLang({ t }) {
  return (
    <section className="section section-edu" id="education">
      <div className="edu-row">
        <div className="edu-col">
          <SectionHead kicker={t.education.kicker} title={t.education.title} />
          <div className="edu-list">
            {t.education.items.map((it, i) => (
              <div key={i} className="edu-item">
                <div className="edu-year mono">{it.year}</div>
                <div className="edu-main">
                  <div className="edu-title">{it.title}</div>
                  <div className="edu-org mono">{it.org}</div>
                  <div className="edu-note">{it.note}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="lang-col">
          <SectionHead kicker={t.languages.kicker} title={t.languages.title} />
          <div className="lang-list">
            {t.languages.items.map((it, i) => (
              <div key={i} className="lang-item">
                <div className="lang-row">
                  <span className="lang-name">{it.lang}</span>
                  <span className="lang-level mono">{it.level}</span>
                </div>
                <div className="lang-bar"><div className="lang-fill" style={{ width: `${it.bar}%` }} /></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ───────── Contact ─────────
function Contact({ t, tweaks }) {
  return (
    <section className="section section-contact" id="contact">
      <SectionHead kicker={t.contact.kicker} title={t.contact.title} />
      <div className="contact-grid">
        <p className="contact-body">{t.contact.body}</p>
        <div className={`contact-buttons style-${tweaks.buttonStyle}`}>
          {t.contact.buttons.map((b, i) => (
            <a key={i} href={b.href} className="contact-btn" {...(b.download ? { download: b.download, target: "_blank", rel: "noopener" } : { target: "_blank", rel: "noopener" })}>
              <div className="cb-num mono">0{i + 1}</div>
              <div className="cb-main">
                <div className="cb-label mono">{b.label}</div>
                <div className="cb-value">{b.value}</div>
              </div>
              <div className="cb-arrow">↗</div>
            </a>
          ))}
        </div>
        <div className="contact-loc mono">📍 {t.contact.location}</div>
      </div>
    </section>
  );
}

// ───────── Footer ─────────
function Footer({ t }) {
  return (
    <footer className="footer">
      <div className="footer-inner mono">
        <div>© {t.footer.year} JUAN MARIANO MANEIRO</div>
        <div>{t.footer.tagline}</div>
        <div>BUENOS AIRES · ARGENTINA</div>
      </div>
    </footer>
  );
}

// ───────── Tweaks ─────────
function MyTweaks({ tweaks, setTweak }) {
  return (
    <TweaksPanel title="Tweaks">
      <TweakSection title="Color">
        <TweakColor label="Accent" value={tweaks.accent} onChange={(v) => setTweak("accent", v)} />
      </TweakSection>
      <TweakSection title="Typography">
        <TweakSelect label="Display font" value={tweaks.displayFont} onChange={(v) => setTweak("displayFont", v)} options={FONT_DISPLAY_OPTIONS} />
        <TweakSelect label="Body font" value={tweaks.bodyFont} onChange={(v) => setTweak("bodyFont", v)} options={FONT_BODY_OPTIONS} />
      </TweakSection>
      <TweakSection title="Layout">
        <TweakRadio label="Hero" value={tweaks.heroLayout} onChange={(v) => setTweak("heroLayout", v)} options={[{value:"split",label:"Split"},{value:"stack",label:"Stacked"}]} />
        <TweakRadio label="Density" value={tweaks.density} onChange={(v) => setTweak("density", v)} options={[{value:"tight",label:"Tight"},{value:"comfortable",label:"Comfy"},{value:"airy",label:"Airy"}]} />
        <TweakRadio label="Buttons" value={tweaks.buttonStyle} onChange={(v) => setTweak("buttonStyle", v)} options={[{value:"block",label:"Block"},{value:"line",label:"Line"},{value:"compact",label:"Compact"}]} />
      </TweakSection>
      <TweakSection title="Display">
        <TweakToggle label="Show photo" value={tweaks.showPhoto} onChange={(v) => setTweak("showPhoto", v)} />
        <TweakSlider label="Motion intensity" value={tweaks.motion} onChange={(v) => setTweak("motion", v)} min={0} max={2} step={0.1} />
      </TweakSection>
    </TweaksPanel>
  );
}

// ───────── App ─────────
function App() {
  const [lang, setLang] = useState("es");
  const [theme, setTheme] = useState("dark");
  const [tweaks, setTweak] = useTweaks(DEFAULTS);
  const t = CONTENT[lang];

  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);
  useEffect(() => {
    const r = document.documentElement;
    r.style.setProperty("--accent", tweaks.accent);
    r.style.setProperty("--font-display", `'${tweaks.displayFont}', sans-serif`);
    r.style.setProperty("--font-body", `'${tweaks.bodyFont}', sans-serif`);
    r.style.setProperty("--motion", String(tweaks.motion));
    r.dataset.density = tweaks.density;
  }, [tweaks]);

  return (
    <div className="app">
      <Header lang={lang} setLang={setLang} theme={theme} setTheme={setTheme} t={t} />
      <main>
        <Hero t={t} tweaks={tweaks} />
        <About t={t} />
        <Experience t={t} />
        <Skills t={t} />
        <EduLang t={t} />
        <Contact t={t} tweaks={tweaks} />
      </main>
      <Footer t={t} />
      <MyTweaks tweaks={tweaks} setTweak={setTweak} />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
