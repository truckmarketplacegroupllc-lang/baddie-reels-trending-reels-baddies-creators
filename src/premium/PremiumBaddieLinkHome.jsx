import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight, BadgeCheck, CalendarHeart, Camera, CreditCard, Gem, Heart, Instagram, Link2,
  QrCode, Search, ShoppingBag, Sparkles, Store, Wand2,
} from "lucide-react";
import "@/premium/blhome.css";

const FEATURES = [
  { icon: Link2, title: "Every link, one page", body: "Shop, TikTok, YouTube, bookings, your cash app, your newsletter. Put everything behind one beautiful baddielink.me link." },
  { icon: Camera, title: "Reels that live with your links", body: "Your BaddieReels sit right on your page. Visitors watch, follow and tap through without leaving." },
  { icon: ShoppingBag, title: "Sell without a website", body: "Drop in a store, a digital product or a tip jar. No Shopify, no setup, no code." },
  { icon: Wand2, title: "Jasmine, your AI stylist", body: "Let Jasmine write your bio, name your page and answer visitor questions the way you would." },
  { icon: QrCode, title: "Tap card and QR code", body: "Every page comes with a QR code and a tap-to-share card. Swap contacts at the door, no apps needed." },
  { icon: BadgeCheck, title: "Verified by a human", body: "Real members are reviewed by real people. No bots, no fake followers, no bought badges." },
];

const STEPS = [
  { n: "01", title: "Claim your name", body: "Pick your handle. baddielink.me/yourname is yours in seconds." },
  { n: "02", title: "Make it yours", body: "Pick a look, add your photo and drop in your links. Jasmine can fill it in for you." },
  { n: "03", title: "Share everywhere", body: "Put it in your bio, on your QR code and on your tap card. One link, every app." },
];

export default function PremiumBaddieLinkHome({ signedIn }) {
  const nav = useNavigate();
  const [handle, setHandle] = useState("");
  const [ask, setAsk] = useState("");

  const claim = (e) => {
    e.preventDefault();
    const h = handle.trim().replace(/^@/, "").toLowerCase().replace(/[^a-z0-9._-]/g, "");
    if (h) { try { localStorage.setItem("bl_claim_handle", h); } catch { /* ignore */ } }
    nav(h ? `/register?handle=${encodeURIComponent(h)}` : "/register");
  };
  const askJasmine = (e) => {
    e.preventDefault();
    const q = ask.trim();
    if (q) nav(`/reels-tv?q=${encodeURIComponent(q)}`);
  };

  return (
    <div className="blm">
      <header className="blm-nav">
        <Link to="/" className="blm-brand">BaddieLink<span>™</span></Link>
        <nav>
          <a href="#features">Features</a>
          <a href="#pricing">Pricing</a>
          <Link to="/reels-tv">Reels</Link>
        </nav>
        <div className="blm-nav-cta">
          <Link to="/login" className="blm-login">Log in</Link>
          <Link to={signedIn ? "/dashboard" : "/register"} className="blm-pill">Join free</Link>
        </div>
      </header>

      <section className="blm-hero">
        <div className="blm-hero-copy">
          <p className="blm-eyebrow"><span /> The link-in-bio for women who run things</p>
          <h1>One link.<br /><em>Your whole world.</em></h1>
          <p className="blm-lead">
            Your links, your reels, your shop, your bookings and your AI stylist, all on one
            beautiful page. Built for creators who run their own brand.
          </p>

          <form className="blm-claim" onSubmit={claim}>
            <label htmlFor="blm-handle">Your link</label>
            <div className="blm-claim-row">
              <span className="blm-claim-prefix">baddielink.me/</span>
              <input id="blm-handle" value={handle} onChange={(e) => setHandle(e.target.value)} placeholder="yourname" autoComplete="off" />
              <button type="submit">Claim free <ArrowRight size={16} /></button>
            </div>
          </form>

          <form className="blm-ask" onSubmit={askJasmine}>
            <Sparkles size={16} aria-hidden="true" />
            <input value={ask} onChange={(e) => setAsk(e.target.value)} placeholder="Ask Jasmine: find hair creators in Atlanta, new reels, vibes…" aria-label="AI search" />
            <button type="submit" aria-label="Search"><Search size={16} /></button>
          </form>

          <p className="blm-fine">Free forever plan · No credit card · Human-reviewed badges</p>
        </div>

        <div className="blm-hero-art">
          <img src="/images/premium/mirror-800.jpg" alt="A creator getting ready in front of a mirror" loading="eager" />
          <div className="blm-phone">
            <div className="blm-phone-notch" />
            <div className="blm-phone-card">
              <div className="blm-phone-avatar"><img src="/images/premium/hero-640.jpg" alt="" /></div>
              <strong>Your Name <BadgeCheck size={14} /></strong>
              <small>@yourname</small>
              <p>ATL hair + beauty · bookings open</p>
              <div className="blm-phone-links">
                <span><ShoppingBag size={13} /> Shop my drops</span>
                <span><CalendarHeart size={13} /> Book me</span>
                <span><Heart size={13} /> Send a tip</span>
                <span><CreditCard size={13} /> Tap card</span>
              </div>
              <div className="blm-phone-social"><Instagram size={14} /> <Camera size={14} /> <Store size={14} /></div>
            </div>
          </div>
          <span className="blm-sticker"><Gem size={14} /> yourname.baddielink.me</span>
        </div>
      </section>

      <div className="blm-strip" aria-hidden="true">
        <div>
          {["Link in bio", "Reels", "Shop", "Tips", "Bookings", "QR card", "Tap card", "AI stylist", "Vibes", "Verified"].map((x) => (
            <span key={x}>{x} <Gem size={12} /></span>
          ))}
        </div>
      </div>

      <section className="blm-features" id="features">
        <p className="blm-eyebrow"><span /> Why BaddieLink</p>
        <h2>Everything she asks for <em>on one page.</em></h2>
        <div className="blm-grid">
          {FEATURES.map(({ icon: Icon, title, body }) => (
            <article key={title}>
              <i><Icon size={18} /></i>
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="blm-steps">
        <h2>Live in <em>three taps.</em></h2>
        <ol>
          {STEPS.map((s) => (
            <li key={s.n}><b>{s.n}</b><h3>{s.title}</h3><p>{s.body}</p></li>
          ))}
        </ol>
      </section>

      <section className="blm-pricing" id="pricing">
        <div>
          <p className="blm-eyebrow"><span /> Memberships</p>
          <h2>Start free.<br /><em>Level up when you're ready.</em></h2>
          <p>Watching and building your page is always free. Premium unlocks your own AI assistant, custom themes and deeper stats.</p>
          <Link to="/pricing" className="blm-ghost">Compare plans</Link>
        </div>
        <div className="blm-tier">
          <small>Premium</small>
          <strong>$10<sup>/mo</sup></strong>
          <ul>
            <li>Everything in Free</li>
            <li>Your own AI assistant (Jasmine)</li>
            <li>Custom page themes</li>
            <li>Visitor and tap analytics</li>
            <li>Verified badge review</li>
          </ul>
          <Link to={signedIn ? "/billing" : "/register"} className="blm-pill dark">Go premium <ArrowRight size={15} /></Link>
        </div>
      </section>

      <section className="blm-close">
        <h2>Your link is <em>waiting.</em></h2>
        <div className="blm-close-ctas">
          <Link to={signedIn ? "/dashboard" : "/register"} className="blm-pill gold">Claim your link free</Link>
          <Link to="/reels-tv" className="blm-ghost">Watch BaddieReels</Link>
        </div>
      </section>

      <footer className="blm-foot">
        <span className="blm-brand">BaddieLink<span>™</span></span>
        <nav>
          <Link to="/pricing">Pricing</Link>
          <Link to="/reels-tv/plans">Memberships</Link>
          <Link to="/help">Help</Link>
          <Link to="/privacy">Privacy</Link>
          <Link to="/terms">Terms</Link>
        </nav>
        <small>© {new Date().getFullYear()} BaddieLink</small>
      </footer>
    </div>
  );
}
