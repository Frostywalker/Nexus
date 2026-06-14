"use client";
import React, { useState, useEffect, useRef } from "react";

/**
 * NEXUS — Landing Page
 * A Kureshi Industries Company
 *
 * Single-file React component. Drop into any Next.js / React project.
 *  - Default export, no required props.
 *  - All styles are self-contained (injected <style> tag) so it works anywhere
 *    without Tailwind or external CSS.
 *  - Waitlist form logs signups to the browser console + on-screen list (demo mode).
 *
 * TO CUSTOMISE LATER:
 *  - Swap the CONTACT_EMAIL constant below.
 *  - Replace the <LogoMark/> component with your own hexagon logo when ready.
 *  - To save signups for real, replace handleSubmit's body with a fetch() to your
 *    backend / Formspree / Supabase endpoint.
 */

const CONTACT_EMAIL = "aayansaad@gmail.com"; // <-- change to your real email

// ----------------------------------------------------------------------------
// Content
// ----------------------------------------------------------------------------
const STEPS = [
  {
    k: "01",
    t: "Post or get discovered",
    d: "Clients post a project with scope and budget. Freelancers build a verified profile and get matched to serious work.",
  },
  {
    k: "02",
    t: "Agree and fund escrow",
    d: "Settle terms in one place. The client funds escrow up front, so the money is secured before any work begins.",
  },
  {
    k: "03",
    t: "Build with confidence",
    d: "Communicate, share files, and track milestones on-platform. Everything stays documented and accountable.",
  },
  {
    k: "04",
    t: "Deliver and get paid",
    d: "The client approves the work, escrow releases to the freelancer, and both sides leave an honest review.",
  },
];

const FEATURES = [
  {
    t: "Verified talent, not noise",
    d: "Every Nexus Verified professional clears identity, skills, portfolio, and reference checks. You hire signal, not guesswork.",
  },
  {
    t: "Escrow on every contract",
    d: "Funds are held securely and released only on approval. No more chasing payments or abandoned projects.",
  },
  {
    t: "Built for Pakistan",
    d: "JazzCash, Easypaisa, and local bank transfers — priced in PKR, with no foreign-currency friction.",
  },
  {
    t: "Honest ratings",
    d: "Two-way reviews across quality, communication, and timeliness. Reputation you can actually trust.",
  },
  {
    t: "On-platform messaging",
    d: "Briefs, files, and decisions stay in one thread — fully documented if a dispute ever arises.",
  },
  {
    t: "Fair, transparent fees",
    d: "Clear tiered pricing that drops as contracts grow. No hidden cuts, no surprises at payout.",
  },
];

const VERIFY_STAGES = [
  { t: "Identity", d: "CNIC verification and a live selfie match confirm every professional is real." },
  { t: "Profile", d: "Portfolio, credentials, and professional history reviewed by the Nexus team." },
  { t: "Skills", d: "A category skills assessment — a minimum score is required to pass." },
  { t: "References", d: "Direct interviews with past clients or employers to confirm track record." },
  { t: "Approval", d: "Final review, then the Verified badge — renewed annually to stay current." },
];

const FAQS = [
  {
    q: "What is Nexus?",
    a: "Nexus is a premium contract marketplace that connects Pakistani businesses, startups, and individuals with verified freelancers and professional service providers — built around trust, verification, and quality work.",
  },
  {
    q: "How is Nexus different from global platforms?",
    a: "Nexus is built specifically for Pakistan. That means local payment methods, pricing in PKR, a rigorous verification programme, and a community that understands the local professional context — none of which global platforms offer well.",
  },
  {
    q: "What does Nexus Verified mean?",
    a: "It's our trust badge. A Verified professional has cleared a multi-stage screening process covering identity, skills, portfolio, and professional references. It tells clients this person has been independently checked.",
  },
  {
    q: "How do payments work?",
    a: "Every contract is backed by escrow. The client funds the project up front, the money is held securely by Nexus, and it's released to the freelancer only once the work is approved.",
  },
  {
    q: "How much does it cost?",
    a: "Joining the waitlist is free. On the platform, Nexus charges a transparent, tiered service fee per contract that decreases as contract value grows. Verification has a separate one-time fee.",
  },
  {
    q: "When does Nexus launch?",
    a: "We're onboarding our first professionals and clients now. Join the waitlist and you'll be among the first invited at launch, with early-adopter benefits.",
  },
];

// ----------------------------------------------------------------------------
// Small logo placeholder (swap for your hexagon logo later)
// ----------------------------------------------------------------------------
function LogoMark({ size = 34 }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
      <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
        <polygon
          points="92,50 71,86.5 29,86.5 8,50 29,13.5 71,13.5"
          fill="#2E1065"
          stroke="#7C3AED"
          strokeWidth="3"
        />
        <polygon
          points="92,50 71,86.5 29,86.5 8,50 29,13.5 71,13.5"
          fill="none"
          stroke="#7C3AED"
          strokeWidth="1"
          opacity="0.4"
          transform="scale(0.82) translate(11,11)"
        />
      </svg>
      <span className="nx-logo-word">NEXUS</span>
    </span>
  );
}

// ----------------------------------------------------------------------------
// Reusable: reveal-on-scroll wrapper
// ----------------------------------------------------------------------------
function Reveal({ children, delay = 0, as: Tag = "div", className = "" }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setShown(true);
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag
      ref={ref}
      className={`nx-reveal ${shown ? "nx-in" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}

// ----------------------------------------------------------------------------
// Main component
// ----------------------------------------------------------------------------
export default function NexusLanding() {
  const [form, setForm] = useState({ name: "", email: "", role: "" });
  const [signups, setSignups] = useState([]);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  function validEmail(v) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  }

  function handleSubmit(e) {
    e.preventDefault();
    setError("");
    if (!form.name.trim()) return setError("Please enter your name.");
    if (!validEmail(form.email)) return setError("Please enter a valid email address.");
    if (!form.role) return setError("Please tell us whether you're a freelancer or a client.");

    const entry = { ...form, at: new Date().toISOString() };
    // DEMO MODE: log to console + keep in browser memory.
    // To persist for real, POST `entry` to your backend here.
    console.log("[Nexus waitlist signup]", entry);
    setSignups((s) => [entry, ...s]);
    setDone(true);
    setForm({ name: "", email: "", role: "" });
  }

  const nav = [
    ["How it works", "#how"],
    ["Why Nexus", "#why"],
    ["Verified", "#verified"],
    ["For you", "#audience"],
    ["FAQ", "#faq"],
  ];

  return (
    <div className="nx-root">
      <style>{CSS}</style>

      {/* ambient background */}
      <div className="nx-bg" aria-hidden="true">
        <div className="nx-grid" />
        <div className="nx-glow nx-glow-a" />
        <div className="nx-glow nx-glow-b" />
      </div>

      {/* ---------------- Nav ---------------- */}
      <header className="nx-nav">
        <a href="#top" className="nx-nav-logo" aria-label="Nexus home">
          <LogoMark />
        </a>
        <nav className="nx-nav-links" aria-label="Primary">
          {nav.map(([label, href]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </nav>
        <a href="#waitlist" className="nx-btn nx-btn-sm nx-nav-cta">
          Join waitlist
        </a>
        <button
          className="nx-burger"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((m) => !m)}
        >
          <span /><span /><span />
        </button>
      </header>
      {menuOpen && (
        <div className="nx-mobile-menu">
          {nav.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
          <a
            href="#waitlist"
            className="nx-btn nx-btn-sm"
            onClick={() => setMenuOpen(false)}
          >
            Join waitlist
          </a>
        </div>
      )}

      {/* ---------------- Hero ---------------- */}
      <section className="nx-hero" id="top">
        <div className="nx-hero-inner">
          <div className="nx-eyebrow">
            <span className="nx-dot" /> A Kureshi Industries Company
          </div>
          <h1 className="nx-h1">
            Pakistan&apos;s marketplace
            <br />
            built on <span className="nx-grad">trust</span>.
          </h1>
          <p className="nx-lede">
            Nexus connects businesses and individuals with verified freelancers and
            professional service providers — escrow-backed, quality-screened, and made
            for how work really happens in Pakistan.
          </p>
          <div className="nx-hero-tag">Connect. Build. Deliver.</div>
          <div className="nx-hero-cta">
            <a href="#waitlist" className="nx-btn">
              Join the waitlist
            </a>
            <a href="#how" className="nx-btn nx-btn-ghost">
              See how it works
            </a>
          </div>
          <div className="nx-hero-meta">
            <div>
              <strong>Verified</strong>
              <span>talent only</span>
            </div>
            <div className="nx-hero-sep" />
            <div>
              <strong>Escrow</strong>
              <span>on every contract</span>
            </div>
            <div className="nx-hero-sep" />
            <div>
              <strong>PKR</strong>
              <span>local payments</span>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- How it works ---------------- */}
      <section className="nx-section" id="how">
        <Reveal as="div" className="nx-section-head">
          <span className="nx-kicker">How it works</span>
          <h2 className="nx-h2">Four steps from brief to delivery</h2>
          <p className="nx-sub">
            A single, accountable flow — so both sides always know where things stand.
          </p>
        </Reveal>
        <div className="nx-steps">
          {STEPS.map((s, i) => (
            <Reveal key={s.k} delay={i * 90} className="nx-step">
              <div className="nx-step-k">{s.k}</div>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------------- Why Nexus / Features ---------------- */}
      <section className="nx-section" id="why">
        <Reveal as="div" className="nx-section-head">
          <span className="nx-kicker">Why Nexus</span>
          <h2 className="nx-h2">Trust isn&apos;t a feature. It&apos;s the product.</h2>
          <p className="nx-sub">
            Everything on Nexus is designed to make professional work predictable,
            protected, and worth your time.
          </p>
        </Reveal>
        <div className="nx-feat-grid">
          {FEATURES.map((f, i) => (
            <Reveal key={f.t} delay={(i % 3) * 80} className="nx-feat">
              <div className="nx-feat-mark" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="20" height="20">
                  <polygon
                    points="22,12 17,20.5 7,20.5 2,12 7,3.5 17,3.5"
                    fill="none"
                    stroke="#7C3AED"
                    strokeWidth="1.6"
                  />
                </svg>
              </div>
              <h3>{f.t}</h3>
              <p>{f.d}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------------- Nexus Verified ---------------- */}
      <section className="nx-section nx-verified" id="verified">
        <div className="nx-verified-wrap">
          <Reveal className="nx-verified-left">
            <span className="nx-kicker">Nexus Verified</span>
            <h2 className="nx-h2">
              The badge that
              <br />
              means business.
            </h2>
            <p className="nx-sub">
              Anyone can claim to be good. Verified professionals have proven it. Our
              five-stage process is the strongest trust signal in Pakistani professional
              services — so clients hire with confidence and great freelancers stand out.
            </p>
            <div className="nx-badge-demo" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="18" height="18">
                <polygon
                  points="22,12 17,20.5 7,20.5 2,12 7,3.5 17,3.5"
                  fill="#7C3AED"
                />
                <path
                  d="M8 12.2l2.6 2.6L16 9.4"
                  fill="none"
                  stroke="#0A0A0A"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Nexus Verified
            </div>
          </Reveal>
          <div className="nx-stages">
            {VERIFY_STAGES.map((s, i) => (
              <Reveal key={s.t} delay={i * 80} className="nx-stage">
                <div className="nx-stage-line">
                  <span className="nx-stage-num">{i + 1}</span>
                  {i < VERIFY_STAGES.length - 1 && <span className="nx-stage-rail" />}
                </div>
                <div className="nx-stage-body">
                  <h3>{s.t}</h3>
                  <p>{s.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- For Freelancers / For Clients ---------------- */}
      <section className="nx-section" id="audience">
        <Reveal as="div" className="nx-section-head">
          <span className="nx-kicker">For you</span>
          <h2 className="nx-h2">Two sides. One standard.</h2>
        </Reveal>
        <div className="nx-aud-grid">
          <Reveal className="nx-aud nx-aud-free">
            <h3>For freelancers</h3>
            <p className="nx-aud-line">
              Build a credible reputation and reach clients who take your work seriously.
            </p>
            <ul>
              <li>Win contracts with serious, paying clients</li>
              <li>Get paid on time, every time, through escrow</li>
              <li>Stand out with a Nexus Verified badge</li>
              <li>Grow a portfolio and rating that travels with you</li>
            </ul>
            <a href="#waitlist" className="nx-btn nx-btn-ghost">
              Join as a freelancer
            </a>
          </Reveal>
          <Reveal delay={120} className="nx-aud nx-aud-client">
            <h3>For clients</h3>
            <p className="nx-aud-line">
              Hire screened professionals without the risk, the chasing, or the guesswork.
            </p>
            <ul>
              <li>Access verified, quality-checked talent</li>
              <li>Protect every rupee with escrow payments</li>
              <li>Keep briefs, files, and decisions in one place</li>
              <li>Hire on reputation you can actually trust</li>
            </ul>
            <a href="#waitlist" className="nx-btn nx-btn-ghost">
              Join as a client
            </a>
          </Reveal>
        </div>
      </section>

      {/* ---------------- Waitlist ---------------- */}
      <section className="nx-section nx-waitlist" id="waitlist">
        <div className="nx-waitlist-card">
          <Reveal>
            <span className="nx-kicker">Early access</span>
            <h2 className="nx-h2">Be first on Nexus</h2>
            <p className="nx-sub">
              Join the waitlist and you&apos;ll be among the first invited at launch — with
              early-adopter benefits for both freelancers and clients.
            </p>
          </Reveal>

          {done ? (
            <div className="nx-success" role="status">
              <div className="nx-success-mark" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="26" height="26">
                  <polygon
                    points="22,12 17,20.5 7,20.5 2,12 7,3.5 17,3.5"
                    fill="#7C3AED"
                  />
                  <path
                    d="M8 12.2l2.6 2.6L16 9.4"
                    fill="none"
                    stroke="#0A0A0A"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h3>You&apos;re on the list.</h3>
              <p>
                Thanks for joining. We&apos;ll be in touch at launch. Want to add another
                person?
              </p>
              <button className="nx-btn nx-btn-ghost" onClick={() => setDone(false)}>
                Add another
              </button>
            </div>
          ) : (
            <form className="nx-form" onSubmit={handleSubmit} noValidate>
              <div className="nx-field">
                <label htmlFor="nx-name">Name</label>
                <input
                  id="nx-name"
                  type="text"
                  value={form.name}
                  placeholder="Your full name"
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>
              <div className="nx-field">
                <label htmlFor="nx-email">Email</label>
                <input
                  id="nx-email"
                  type="email"
                  value={form.email}
                  placeholder="you@example.com"
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
              <div className="nx-field">
                <label>I am a…</label>
                <div className="nx-role">
                  {["Freelancer", "Client"].map((r) => (
                    <button
                      type="button"
                      key={r}
                      className={`nx-role-opt ${form.role === r ? "nx-role-on" : ""}`}
                      onClick={() => setForm({ ...form, role: r })}
                      aria-pressed={form.role === r}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>
              {error && <div className="nx-error">{error}</div>}
              <button type="submit" className="nx-btn nx-btn-full">
                Join the waitlist
              </button>
              <p className="nx-form-note">
                No spam. We&apos;ll only email you about your early access.
              </p>
            </form>
          )}

          {signups.length > 0 && (
            <div className="nx-signups">
              <div className="nx-signups-head">
                Demo signups this session ({signups.length})
              </div>
              <ul>
                {signups.map((s, i) => (
                  <li key={i}>
                    <span className="nx-su-name">{s.name}</span>
                    <span className="nx-su-email">{s.email}</span>
                    <span className="nx-su-role">{s.role}</span>
                  </li>
                ))}
              </ul>
              <p className="nx-signups-note">
                Demo only — these are stored in the browser and logged to the console.
                Connect a backend to save them for real.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* ---------------- FAQ ---------------- */}
      <section className="nx-section" id="faq">
        <Reveal as="div" className="nx-section-head">
          <span className="nx-kicker">FAQ</span>
          <h2 className="nx-h2">Questions, answered</h2>
        </Reveal>
        <div className="nx-faq">
          {FAQS.map((f, i) => {
            const open = openFaq === i;
            return (
              <div key={i} className={`nx-faq-item ${open ? "nx-faq-open" : ""}`}>
                <button
                  className="nx-faq-q"
                  onClick={() => setOpenFaq(open ? -1 : i)}
                  aria-expanded={open}
                >
                  <span>{f.q}</span>
                  <span className="nx-faq-ico" aria-hidden="true">
                    {open ? "–" : "+"}
                  </span>
                </button>
                <div className="nx-faq-a" style={{ maxHeight: open ? 240 : 0 }}>
                  <p>{f.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ---------------- Contact + Footer ---------------- */}
      <footer className="nx-footer" id="contact">
        <div className="nx-footer-top">
          <div className="nx-footer-brand">
            <LogoMark />
            <p className="nx-footer-tag">Connect. Build. Deliver.</p>
            <p className="nx-footer-sm">A Kureshi Industries Company</p>
          </div>
          <div className="nx-footer-contact">
            <span className="nx-kicker">Get in touch</span>
            <a className="nx-footer-email" href={`mailto:${CONTACT_EMAIL}`}>
              {CONTACT_EMAIL}
            </a>
            <p className="nx-footer-sm">Lahore, Pakistan</p>
          </div>
          <nav className="nx-footer-nav" aria-label="Footer">
            {nav.map(([label, href]) => (
              <a key={href} href={href}>
                {label}
              </a>
            ))}
            <a href="#waitlist">Join waitlist</a>
          </nav>
        </div>
        <div className="nx-footer-bottom">
          <span>© {new Date().getFullYear()} Nexus — Kureshi Industries. All rights reserved.</span>
          <span className="nx-footer-bottom-links">
            <a href="#top">Back to top ↑</a>
          </span>
        </div>
      </footer>
    </div>
  );
}

// ----------------------------------------------------------------------------
// Styles (self-contained)
// ----------------------------------------------------------------------------
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@600;700;900&family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500;600&display=swap');

.nx-root{
  --black:#0A0A0A;
  --purple:#2E1065;
  --violet:#7C3AED;
  --violet-2:#9F60FF;
  --white:#FFFFFF;
  --ink:#E9E6F5;
  --muted:#9D98B3;
  --line:rgba(124,58,237,0.18);
  --card:rgba(46,16,101,0.16);
  --card-2:rgba(255,255,255,0.02);
  position:relative;
  background:var(--black);
  color:var(--ink);
  font-family:'Inter',system-ui,sans-serif;
  -webkit-font-smoothing:antialiased;
  overflow-x:hidden;
  line-height:1.6;
}
.nx-root *{box-sizing:border-box;}
.nx-root a{color:inherit;text-decoration:none;}

/* ---------- background ---------- */
.nx-bg{position:fixed;inset:0;z-index:0;pointer-events:none;}
.nx-grid{
  position:absolute;inset:0;
  background-image:linear-gradient(rgba(124,58,237,0.05) 1px,transparent 1px),
    linear-gradient(90deg,rgba(124,58,237,0.05) 1px,transparent 1px);
  background-size:54px 54px;
  mask-image:radial-gradient(ellipse 80% 60% at 50% 0%,#000 30%,transparent 75%);
  -webkit-mask-image:radial-gradient(ellipse 80% 60% at 50% 0%,#000 30%,transparent 75%);
}
.nx-glow{position:absolute;border-radius:50%;filter:blur(120px);opacity:0.5;}
.nx-glow-a{width:560px;height:560px;background:#2E1065;top:-160px;left:-120px;}
.nx-glow-b{width:520px;height:520px;background:rgba(124,58,237,0.35);top:200px;right:-160px;opacity:0.35;}

.nx-root > *:not(.nx-bg){position:relative;z-index:1;}

/* ---------- buttons ---------- */
.nx-btn{
  display:inline-flex;align-items:center;justify-content:center;
  background:var(--violet);color:#fff;
  font-family:'Space Grotesk',sans-serif;font-weight:600;font-size:15px;
  padding:13px 26px;border-radius:10px;border:1px solid transparent;
  cursor:pointer;transition:transform .18s ease,box-shadow .18s ease,background .18s ease;
  box-shadow:0 0 0 rgba(124,58,237,0);
}
.nx-btn:hover{background:#8B49F5;transform:translateY(-2px);box-shadow:0 12px 30px rgba(124,58,237,0.35);}
.nx-btn-ghost{background:transparent;border-color:var(--line);color:var(--ink);}
.nx-btn-ghost:hover{background:rgba(124,58,237,0.08);border-color:var(--violet);box-shadow:none;}
.nx-btn-sm{padding:9px 18px;font-size:14px;border-radius:8px;}
.nx-btn-full{width:100%;padding:15px;font-size:16px;}

/* ---------- nav ---------- */
.nx-nav{
  position:sticky;top:0;z-index:50;
  display:flex;align-items:center;gap:24px;
  padding:16px clamp(18px,5vw,56px);
  background:rgba(10,10,10,0.72);
  backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);
  border-bottom:1px solid var(--line);
}
.nx-logo-word{
  font-family:'Orbitron',sans-serif;font-weight:700;letter-spacing:3px;
  font-size:20px;color:#fff;
}
.nx-nav-links{display:flex;gap:26px;margin-left:18px;}
.nx-nav-links a{
  font-size:14.5px;color:var(--muted);font-weight:500;
  transition:color .15s ease;
}
.nx-nav-links a:hover{color:var(--white);}
.nx-nav-cta{margin-left:auto;}
.nx-burger{
  display:none;margin-left:auto;background:none;border:0;cursor:pointer;
  flex-direction:column;gap:5px;padding:6px;
}
.nx-burger span{display:block;width:24px;height:2px;background:var(--ink);border-radius:2px;}
.nx-mobile-menu{
  position:sticky;top:65px;z-index:49;
  display:flex;flex-direction:column;gap:8px;
  padding:16px clamp(18px,5vw,56px) 22px;
  background:rgba(10,10,10,0.96);border-bottom:1px solid var(--line);
}
.nx-mobile-menu a{color:var(--ink);padding:8px 0;font-weight:500;}
.nx-mobile-menu .nx-btn{margin-top:6px;}

/* ---------- hero ---------- */
.nx-hero{padding:clamp(60px,11vw,130px) clamp(18px,5vw,56px) clamp(48px,8vw,96px);}
.nx-hero-inner{max-width:920px;margin:0 auto;text-align:center;}
.nx-eyebrow{
  display:inline-flex;align-items:center;gap:9px;
  font-size:12.5px;letter-spacing:1.5px;text-transform:uppercase;
  color:var(--violet-2);font-weight:600;
  border:1px solid var(--line);border-radius:999px;
  padding:7px 16px;margin-bottom:30px;
  background:rgba(124,58,237,0.06);
}
.nx-dot{width:7px;height:7px;border-radius:50%;background:var(--violet);
  box-shadow:0 0 12px var(--violet);animation:nx-pulse 2.4s infinite;}
@keyframes nx-pulse{0%,100%{opacity:1;}50%{opacity:.35;}}
.nx-h1{
  font-family:'Space Grotesk',sans-serif;font-weight:700;
  font-size:clamp(40px,7.2vw,76px);line-height:1.04;letter-spacing:-1.5px;
  color:#fff;margin:0 0 22px;
}
.nx-grad{
  background:linear-gradient(105deg,#7C3AED 0%,#9F60FF 50%,#C9A6FF 100%);
  -webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;
}
.nx-lede{
  font-size:clamp(16px,2vw,19px);color:var(--muted);
  max-width:660px;margin:0 auto 22px;
}
.nx-hero-tag{
  font-family:'Orbitron',sans-serif;font-weight:600;letter-spacing:5px;
  font-size:13px;color:var(--violet-2);text-transform:uppercase;margin-bottom:34px;
}
.nx-hero-cta{display:flex;gap:14px;justify-content:center;flex-wrap:wrap;margin-bottom:46px;}
.nx-hero-meta{
  display:inline-flex;align-items:center;gap:clamp(16px,4vw,40px);
  padding:20px 30px;border:1px solid var(--line);border-radius:14px;
  background:var(--card);flex-wrap:wrap;justify-content:center;
}
.nx-hero-meta > div{display:flex;flex-direction:column;align-items:center;gap:2px;}
.nx-hero-meta strong{font-family:'Space Grotesk',sans-serif;color:#fff;font-size:18px;}
.nx-hero-meta span{font-size:12.5px;color:var(--muted);letter-spacing:.3px;}
.nx-hero-sep{width:1px;height:34px;background:var(--line);}

/* ---------- generic section ---------- */
.nx-section{
  max-width:1120px;margin:0 auto;
  padding:clamp(56px,9vw,104px) clamp(18px,5vw,40px);
}
.nx-section-head{text-align:center;max-width:680px;margin:0 auto clamp(40px,6vw,64px);}
.nx-kicker{
  display:inline-block;font-family:'Space Grotesk',sans-serif;
  font-size:12.5px;font-weight:600;letter-spacing:2.5px;text-transform:uppercase;
  color:var(--violet-2);margin-bottom:16px;
}
.nx-h2{
  font-family:'Space Grotesk',sans-serif;font-weight:700;
  font-size:clamp(28px,4.4vw,46px);line-height:1.1;letter-spacing:-1px;
  color:#fff;margin:0 0 16px;
}
.nx-sub{font-size:clamp(15px,1.8vw,17px);color:var(--muted);margin:0;}

/* ---------- steps ---------- */
.nx-steps{
  display:grid;grid-template-columns:repeat(4,1fr);gap:18px;
}
.nx-step{
  border:1px solid var(--line);border-radius:16px;padding:28px 24px;
  background:var(--card);position:relative;overflow:hidden;
  transition:transform .25s ease,border-color .25s ease;
}
.nx-step:hover{transform:translateY(-5px);border-color:rgba(124,58,237,0.45);}
.nx-step-k{
  font-family:'Orbitron',sans-serif;font-weight:700;font-size:13px;
  color:var(--violet);letter-spacing:2px;
  border:1px solid var(--line);border-radius:8px;
  width:46px;height:34px;display:flex;align-items:center;justify-content:center;
  margin-bottom:18px;background:rgba(124,58,237,0.07);
}
.nx-step h3{font-family:'Space Grotesk',sans-serif;font-size:18px;color:#fff;margin:0 0 9px;font-weight:600;}
.nx-step p{font-size:14px;color:var(--muted);margin:0;}

/* ---------- features ---------- */
.nx-feat-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;}
.nx-feat{
  border:1px solid var(--line);border-radius:16px;padding:28px 26px;
  background:var(--card-2);transition:transform .25s ease,border-color .25s ease,background .25s ease;
}
.nx-feat:hover{transform:translateY(-5px);border-color:rgba(124,58,237,0.45);background:var(--card);}
.nx-feat-mark{
  width:44px;height:44px;border-radius:12px;display:flex;align-items:center;justify-content:center;
  background:rgba(124,58,237,0.1);border:1px solid var(--line);margin-bottom:18px;
}
.nx-feat h3{font-family:'Space Grotesk',sans-serif;font-size:18px;color:#fff;margin:0 0 10px;font-weight:600;}
.nx-feat p{font-size:14.5px;color:var(--muted);margin:0;}

/* ---------- verified ---------- */
.nx-verified-wrap{
  display:grid;grid-template-columns:1fr 1fr;gap:clamp(32px,6vw,72px);align-items:start;
  border:1px solid var(--line);border-radius:24px;
  padding:clamp(30px,5vw,56px);
  background:linear-gradient(160deg,rgba(46,16,101,0.35),rgba(10,10,10,0.1));
}
.nx-verified-left .nx-kicker{margin-bottom:14px;}
.nx-verified-left .nx-h2{text-align:left;}
.nx-verified-left .nx-sub{text-align:left;margin-bottom:26px;}
.nx-badge-demo{
  display:inline-flex;align-items:center;gap:9px;
  font-family:'Space Grotesk',sans-serif;font-weight:600;font-size:14px;color:#fff;
  padding:10px 18px;border-radius:999px;
  background:rgba(124,58,237,0.12);border:1px solid var(--violet);
}
.nx-stages{display:flex;flex-direction:column;}
.nx-stage{display:flex;gap:18px;}
.nx-stage-line{display:flex;flex-direction:column;align-items:center;}
.nx-stage-num{
  flex:none;width:34px;height:34px;border-radius:50%;
  display:flex;align-items:center;justify-content:center;
  font-family:'Orbitron',sans-serif;font-weight:700;font-size:13px;color:#fff;
  background:var(--purple);border:1px solid var(--violet);
}
.nx-stage-rail{width:1px;flex:1;background:var(--line);margin:6px 0;min-height:26px;}
.nx-stage-body{padding-bottom:26px;}
.nx-stage-body h3{font-family:'Space Grotesk',sans-serif;font-size:17px;color:#fff;margin:5px 0 6px;font-weight:600;}
.nx-stage-body p{font-size:14px;color:var(--muted);margin:0;}

/* ---------- audience ---------- */
.nx-aud-grid{display:grid;grid-template-columns:1fr 1fr;gap:20px;}
.nx-aud{
  border:1px solid var(--line);border-radius:20px;padding:clamp(28px,4vw,40px);
  background:var(--card);
}
.nx-aud-client{background:linear-gradient(160deg,rgba(124,58,237,0.12),rgba(10,10,10,0.1));}
.nx-aud h3{font-family:'Space Grotesk',sans-serif;font-size:23px;color:#fff;margin:0 0 10px;font-weight:700;}
.nx-aud-line{font-size:15px;color:var(--muted);margin:0 0 22px;}
.nx-aud ul{list-style:none;padding:0;margin:0 0 28px;display:flex;flex-direction:column;gap:13px;}
.nx-aud li{position:relative;padding-left:28px;font-size:15px;color:var(--ink);}
.nx-aud li::before{
  content:"";position:absolute;left:0;top:7px;width:11px;height:11px;
  background:var(--violet);
  clip-path:polygon(50% 0,93% 25%,93% 75%,50% 100%,7% 75%,7% 25%);
}

/* ---------- waitlist ---------- */
.nx-waitlist{max-width:680px;}
.nx-waitlist-card{
  border:1px solid var(--line);border-radius:24px;
  padding:clamp(30px,5vw,52px);text-align:center;
  background:linear-gradient(160deg,rgba(46,16,101,0.4),rgba(10,10,10,0.2));
}
.nx-waitlist-card .nx-sub{margin-bottom:32px;}
.nx-form{text-align:left;display:flex;flex-direction:column;gap:18px;}
.nx-field{display:flex;flex-direction:column;gap:8px;}
.nx-field label{font-size:13px;font-weight:600;color:var(--ink);letter-spacing:.3px;}
.nx-field input{
  background:rgba(10,10,10,0.6);border:1px solid var(--line);border-radius:10px;
  padding:13px 15px;font-size:15px;color:#fff;font-family:'Inter',sans-serif;
  transition:border-color .15s ease,box-shadow .15s ease;
}
.nx-field input::placeholder{color:#5e596f;}
.nx-field input:focus{outline:none;border-color:var(--violet);box-shadow:0 0 0 3px rgba(124,58,237,0.18);}
.nx-role{display:grid;grid-template-columns:1fr 1fr;gap:12px;}
.nx-role-opt{
  padding:13px;border-radius:10px;border:1px solid var(--line);
  background:rgba(10,10,10,0.5);color:var(--muted);font-size:15px;font-weight:600;
  font-family:'Space Grotesk',sans-serif;cursor:pointer;transition:all .15s ease;
}
.nx-role-opt:hover{border-color:var(--violet);color:var(--ink);}
.nx-role-on{background:rgba(124,58,237,0.16);border-color:var(--violet);color:#fff;}
.nx-error{
  background:rgba(255,80,80,0.08);border:1px solid rgba(255,80,80,0.35);
  color:#ff9a9a;font-size:14px;padding:11px 14px;border-radius:9px;
}
.nx-form-note{font-size:12.5px;color:var(--muted);text-align:center;margin:2px 0 0;}

.nx-success{text-align:center;padding:14px 0;}
.nx-success-mark{
  width:58px;height:58px;margin:0 auto 18px;display:flex;align-items:center;justify-content:center;
  background:rgba(124,58,237,0.12);border:1px solid var(--violet);border-radius:50%;
}
.nx-success h3{font-family:'Space Grotesk',sans-serif;font-size:24px;color:#fff;margin:0 0 10px;}
.nx-success p{color:var(--muted);font-size:15px;max-width:420px;margin:0 auto 22px;}

.nx-signups{margin-top:34px;border-top:1px solid var(--line);padding-top:24px;text-align:left;}
.nx-signups-head{font-family:'Space Grotesk',sans-serif;font-size:13px;font-weight:600;
  color:var(--violet-2);letter-spacing:1px;text-transform:uppercase;margin-bottom:14px;}
.nx-signups ul{list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:8px;}
.nx-signups li{
  display:flex;gap:12px;align-items:center;flex-wrap:wrap;
  background:rgba(10,10,10,0.5);border:1px solid var(--line);border-radius:9px;
  padding:10px 14px;font-size:13.5px;
}
.nx-su-name{font-weight:600;color:#fff;}
.nx-su-email{color:var(--muted);}
.nx-su-role{
  margin-left:auto;font-family:'Space Grotesk',sans-serif;font-size:12px;font-weight:600;
  color:var(--violet-2);border:1px solid var(--line);border-radius:999px;padding:3px 11px;
}
.nx-signups-note{font-size:12px;color:var(--muted);margin:14px 0 0;}

/* ---------- faq ---------- */
.nx-faq{max-width:760px;margin:0 auto;display:flex;flex-direction:column;gap:12px;}
.nx-faq-item{border:1px solid var(--line);border-radius:14px;background:var(--card-2);overflow:hidden;
  transition:border-color .2s ease,background .2s ease;}
.nx-faq-open{border-color:rgba(124,58,237,0.45);background:var(--card);}
.nx-faq-q{
  width:100%;display:flex;align-items:center;justify-content:space-between;gap:16px;
  background:none;border:0;cursor:pointer;text-align:left;
  padding:20px 22px;color:#fff;font-family:'Space Grotesk',sans-serif;
  font-size:16.5px;font-weight:600;
}
.nx-faq-ico{font-size:22px;color:var(--violet);flex:none;line-height:1;width:22px;text-align:center;}
.nx-faq-a{overflow:hidden;transition:max-height .3s ease;}
.nx-faq-a p{padding:0 22px 20px;margin:0;color:var(--muted);font-size:15px;}

/* ---------- footer ---------- */
.nx-footer{
  border-top:1px solid var(--line);margin-top:40px;
  padding:clamp(40px,6vw,64px) clamp(18px,5vw,56px) 28px;
  background:rgba(10,10,10,0.6);
}
.nx-footer-top{
  max-width:1120px;margin:0 auto;
  display:grid;grid-template-columns:1.4fr 1fr 1fr;gap:40px;
  padding-bottom:40px;border-bottom:1px solid var(--line);
}
.nx-footer-tag{font-family:'Orbitron',sans-serif;font-size:11px;letter-spacing:3px;
  color:var(--violet-2);text-transform:uppercase;margin:16px 0 8px;}
.nx-footer-sm{font-size:13px;color:var(--muted);margin:4px 0 0;}
.nx-footer-contact{display:flex;flex-direction:column;}
.nx-footer-contact .nx-kicker{margin-bottom:12px;}
.nx-footer-email{font-family:'Space Grotesk',sans-serif;font-size:18px;color:#fff;font-weight:600;
  transition:color .15s ease;}
.nx-footer-email:hover{color:var(--violet-2);}
.nx-footer-nav{display:flex;flex-direction:column;gap:11px;}
.nx-footer-nav a{font-size:14.5px;color:var(--muted);transition:color .15s ease;}
.nx-footer-nav a:hover{color:#fff;}
.nx-footer-bottom{
  max-width:1120px;margin:0 auto;padding-top:22px;
  display:flex;justify-content:space-between;gap:14px;flex-wrap:wrap;
  font-size:13px;color:var(--muted);
}
.nx-footer-bottom-links a:hover{color:#fff;}

/* ---------- reveal anim ---------- */
.nx-reveal{opacity:0;transform:translateY(22px);transition:opacity .6s ease,transform .6s ease;}
.nx-reveal.nx-in{opacity:1;transform:none;}

/* ---------- responsive ---------- */
@media (max-width:960px){
  .nx-steps{grid-template-columns:repeat(2,1fr);}
  .nx-feat-grid{grid-template-columns:repeat(2,1fr);}
  .nx-verified-wrap{grid-template-columns:1fr;}
  .nx-verified-left .nx-h2,.nx-verified-left .nx-sub{text-align:left;}
  .nx-footer-top{grid-template-columns:1fr 1fr;}
}
@media (max-width:640px){
  .nx-nav-links,.nx-nav-cta{display:none;}
  .nx-burger{display:flex;}
  .nx-steps,.nx-feat-grid,.nx-aud-grid{grid-template-columns:1fr;}
  .nx-footer-top{grid-template-columns:1fr;gap:30px;}
  .nx-hero-meta{gap:14px;padding:16px 18px;}
  .nx-hero-sep{display:none;}
}
`;
