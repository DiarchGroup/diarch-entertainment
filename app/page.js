"use client";

import { useEffect, useRef, useState } from "react";

const NAV = [
  ["#vision", "VISION"],
  ["#what", "WHAT WE DO"],
  ["#showcase", "SHOWCASE"],
  ["#talent", "TALENT"],
  ["#contact", "CONTACT"],
];

const VISION = [
  ["01", "The Vision", "Diarch exists to prove that world-class entertainment doesn't need a metro zip code. We are building the infrastructure, the talent pipelines and the distribution muscle to put regional stories on national screens."],
  ["02", "The Audacity", "We treat culture as an economy. Every film financed, every artist signed and every festival staged is a deliberate investment into a creative ecosystem that has been overlooked for far too long."],
  ["03", "The Craft", "Streaming platforms, recording studios, live production and celebrity management — under one roof, one standard, zero compromise. We own the full stack of storytelling."],
];

const DIVISIONS = [
  ["01", "OTT Streaming", "OTT screening still"],
  ["02", "Music Production", "Studio microphone"],
  ["03", "Event Management", "Live event"],
  ["04", "Celebrity Management", "Talent on the red carpet"],
  ["05", "Talent Development", "Workshop rehearsal"],
];

const SHOWCASE = [
  ["show-1", "EVENTS · 2025", "Patna Live Nights", "Stage lighting at a live event"],
  ["show-2", "MUSIC · ONGOING", "Studio Sessions", "Studio microphone in black and white"],
  ["show-3", "OTT · IN POST", "Untitled Feature", "Still from an OTT feature"],
];

const TALENT = [
  ["talent-1", "Playback Artists", "MUSIC", "Portrait of a playback artist"],
  ["talent-2", "Screen Actors", "FILM · OTT", "Portrait of a screen actor"],
  ["talent-3", "Directors", "PRODUCTION", "Portrait of a director"],
  ["talent-4", "Digital Creators", "SOCIAL", "Portrait of a digital creator"],
];

const SOCIALS = [
  ["INSTAGRAM", "https://instagram.com/diarch"],
  ["YOUTUBE", "https://youtube.com/@diarch"],
  ["LINKEDIN", "https://linkedin.com/company/diarch"],
];

/** Drop the real photo at public/images/<id>.jpg. */
function Shot({ id, alt, className = "", ...rest }) {
  return (
    <div className={`shot ${className}`} {...rest}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/images/${id}.jpg`} alt={alt} loading={id === "hero-bg" ? "eager" : "lazy"} />
    </div>
  );
}

export default function Page() {
  useEffect(() => {
    const nodes = document.querySelectorAll("[data-reveal]:not([data-revealed])");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.setAttribute("data-revealed", "");
          io.unobserve(e.target);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <Header />

      <section id="top" className="hero">
        <Shot id="hero-bg" alt="Film camera in warm low light" />
        <div className="scrim scrim-warm" />
        <div className="scrim scrim-vert" />

        <div className="hero-inner">
          <div className="hero-meta" data-reveal>
            <div className="col">
              <div className="rec">
                <span className="dot" />
                <span>REC — BIHAR, INDIA</span>
              </div>
              <div className="sub">OTT · MUSIC · EVENTS · CELEBRITY MANAGEMENT</div>
            </div>
            <div className="right">
              <span>EST. 2024</span>
              <span>ENTERTAINMENT NETWORK</span>
            </div>
          </div>

          <h1>
            <span data-reveal data-anim="wipe" style={{ "--d": "120ms" }}>Building</span>
            <span data-reveal data-anim="wipe" style={{ "--d": "260ms" }}>Bihar&apos;s</span>
            <span className="accent" data-reveal data-anim="wipe" style={{ "--d": "400ms" }}>Cultural Economy</span>
          </h1>

          <div className="hero-foot" data-reveal style={{ "--d": "560ms" }}>
            <p>An entertainment network financing, producing and distributing the stories of a region the industry keeps skipping.</p>
            <div className="scroll-cue">
              <span>SCROLL</span>
              <span className="scroll-track"><span /></span>
            </div>
          </div>
        </div>
      </section>

      <section id="vision" className="vision">
        {VISION.map(([num, title, copy]) => (
          <div className="vision-row" key={num}>
            <div className="numeral">{num}</div>
            <div className="vision-copy">
              <h2 data-reveal data-anim="wipe" style={{ "--d": "120ms" }}>{title}</h2>
              <p data-reveal style={{ "--d": "220ms" }}>{copy}</p>
            </div>
          </div>
        ))}
      </section>

      <Divisions />

      <section id="showcase" className="showcase">
        <div className="showcase-head" data-reveal>
          <h2>The Showcase</h2>
          <p>A glimpse into the productions, releases and spectacles shaping our catalogue.</p>
        </div>
        <div className="showcase-grid">
          {SHOWCASE.map(([id, eyebrow, title, alt], i) => (
            <div
              key={id}
              className={`showcase-card${i === 0 ? " lead" : ""}`}
              data-reveal
              style={i === 0 ? undefined : { "--d": "160ms" }}
            >
              <Shot id={id} alt={alt} />
              <div className="card-scrim" />
              <div className="caption">
                <span className="eyebrow">{eyebrow}</span>
                <span className="title">{title}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="talent" className="talent">
        <div className="label-row" data-reveal>
          <span className="accent">/ TALENT</span>
          <span>ROSTER — OPEN</span>
        </div>
        <div className="talent-grid">
          {TALENT.map(([id, name, cat, alt], i) => (
            <div className="talent-card" key={id} data-reveal style={{ "--d": `${i * 90}ms` }}>
              <Shot id={id} alt={alt} />
              <div className="meta">
                <span className="name">{name}</span>
                <span className="cat">{cat}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer id="contact" className="contact">
        <div className="contact-grid">
          <div className="contact-left" data-reveal>
            <span className="kicker">/ GET IN TOUCH</span>
            <h2>
              <span data-reveal data-anim="wipe">Let&apos;s</span>
              <span className="outline" data-reveal data-anim="wipe" style={{ "--d": "180ms" }}>Talk</span>
            </h2>
            <a className="mail" href="mailto:hello@diarch.network">
              HELLO@DIARCH.NETWORK <span>↗</span>
            </a>
          </div>
          <ContactForm />
        </div>
        <div className="footer-bar">
          <span>© 2026 DIARCH ENTERTAINMENT NETWORK</span>
          <span>PATNA · BIHAR · INDIA</span>
          <div>
            {SOCIALS.map(([label, href]) => (
              <a key={label} href={href} target="_blank" rel="noreferrer noopener">{label}</a>
            ))}
          </div>
        </div>
      </footer>
    </>
  );
}

function Header() {
  const menu = useRef(null);
  const close = () => { if (menu.current) menu.current.open = false; };

  return (
    <header className="header">
      <a className="wordmark" href="#top">
        <span className="dot" />
        <span>DIARCH</span>
      </a>
      <nav className="nav-links">
        {NAV.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
      </nav>
      {/* ponytail: <details> is the whole mobile menu — no state, no outside-click handler */}
      <details className="menu" ref={menu}>
        <summary aria-label="Menu">MENU</summary>
        <nav className="nav-links" onClick={close}>
          {NAV.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
        </nav>
      </details>
    </header>
  );
}

function Divisions() {
  const [active, setActive] = useState(1); // default: Music Production

  return (
    <section id="what" className="what">
      <div className="label-row" data-reveal>
        <span className="accent">/ WHAT WE DO</span>
        <span>05 DIVISIONS</span>
      </div>
      <div className="what-grid">
        <div className="division-list">
          {DIVISIONS.map(([num, name], i) => (
            <button
              key={num}
              type="button"
              className="division"
              aria-pressed={i === active}
              // hover, focus and tap all activate — the prototype was hover-only
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
            >
              <span className="num">{num}</span>
              <span className="name">{name}</span>
              <span className="arrow" aria-hidden="true">↗</span>
            </button>
          ))}
        </div>
        <div className="division-stage" data-reveal style={{ "--d": "140ms" }}>
          {DIVISIONS.map(([num, name, alt], i) => (
            <Shot
              key={num}
              id={`div-${num}`}
              alt={`${name} — ${alt}`}
              data-active={i === active}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactForm() {
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setStatus("submitting");
    setErrors({});
    setMessage("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(data),
      });
      const body = await res.json();
      if (!res.ok) {
        setErrors(body.errors || {});
        setMessage(body.message || "Something went wrong. Try again or email us.");
        setStatus("error");
        return;
      }
      setStatus("success");
      e.target.reset();
    } catch {
      setMessage("Network error. Try again or email us.");
      setStatus("error");
    }
  }

  const label = { idle: "SEND MESSAGE", submitting: "SENDING", success: "MESSAGE SENT", error: "TRY AGAIN" }[status];

  return (
    <form className="form" onSubmit={onSubmit} data-reveal style={{ "--d": "140ms" }} noValidate>
      <Field name="name" label="NAME" placeholder="Your name" error={errors.name} />
      <Field name="email" label="EMAIL" type="email" placeholder="you@company.com" error={errors.email} />
      <Field name="message" label="MESSAGE" as="textarea" placeholder="Tell us about your project" error={errors.message} />
      <button className="send" type="submit" disabled={status === "submitting"}>
        {label} <span aria-hidden="true">↗</span>
      </button>
      {message ? <p className="form-error" role="alert">{message}</p> : null}
    </form>
  );
}

function Field({ name, label, error, as, ...rest }) {
  const id = `f-${name}`;
  return (
    <label className="field" htmlFor={id} data-invalid={Boolean(error)}>
      <span>{label}</span>
      {as === "textarea" ? (
        <textarea id={id} name={name} rows={4} aria-invalid={Boolean(error)} {...rest} />
      ) : (
        <input id={id} name={name} aria-invalid={Boolean(error)} {...rest} />
      )}
      {error ? <span className="error">{error}</span> : null}
    </label>
  );
}
