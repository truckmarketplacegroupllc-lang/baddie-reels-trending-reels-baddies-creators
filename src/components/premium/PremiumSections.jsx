import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const WORDS = [
  "Beauty", "Fashion", "Travel", "HBCU Life", "Sisterhood", "Money Moves",
  "Fitness", "Lifestyle", "City Guides", "Creator Business", "Trucking Queens", "Glow",
];

// A slow editorial ribbon of the lanes women creators live in.
export function PremiumMarquee() {
  const row = [...WORDS, ...WORDS];
  return (
    <div className="pm-marquee" aria-hidden="true">
      <div className="pm-marquee-track">
        {row.map((word, index) => <span key={`${word}-${index}`}>{word}</span>)}
      </div>
    </div>
  );
}

const PILLARS = [
  {
    num: "No. 01",
    title: "Your link in bio, elevated.",
    body: "One elegant page for every link, drop, booking and tip. Replace five messy links with one that looks like you mean business.",
    to: "/register",
    cta: "Create your link",
  },
  {
    num: "No. 02",
    title: "Your AI stylist, Joslyn.",
    body: "Outfit ideas, caption help and profile polish, on call any hour. Like a best friend who also knows fashion.",
    to: "/help",
    cta: "Meet the assistant",
  },
  {
    num: "No. 03",
    title: "Get discovered.",
    body: "Post reels, get verified and show up in Trending, city pages and HBCU Baddies. Real plays, real audience, real reach.",
    to: "/reels",
    cta: "Watch the reels",
  },
];

export function PremiumPillars() {
  return (
    <section className="pm-section" aria-labelledby="pm-pillars-title">
      <div className="pm-section-head">
        <p className="pm-eyebrow">Everything you need</p>
        <h2 id="pm-pillars-title" className="pm-section-title">
          Your whole brand, <em className="pm-italic">on one link.</em>
        </h2>
        <p className="pm-section-sub">
          BaddieReels sits on top of BaddieLink, the link-in-bio built for women creators. Start with
          a link, grow into a profile, a shop and a fan base.
        </p>
      </div>
      <div className="pm-pillars">
        {PILLARS.map((pillar) => (
          <article key={pillar.title} className="pm-pillar">
            <span className="pm-pillar-num">{pillar.num}</span>
            <h3>{pillar.title}</h3>
            <p>{pillar.body}</p>
            <Link to={pillar.to} className="pm-pillar-link">{pillar.cta}</Link>
          </article>
        ))}
      </div>
    </section>
  );
}

const TIERS = [
  {
    name: "Viewer",
    price: "$0",
    note: "always free",
    items: ["Watch every public reel", "Follow creators", "Like, comment and save", "Share anywhere"],
    cta: "Start watching",
    to: "/reels",
  },
  {
    name: "Verified",
    price: "By review",
    note: "for creators",
    items: ["Verified badge on your profile", "Priority review for new reels", "Shows up in discovery"],
    cta: "See plans",
    to: "/reels-tv/plans",
    featured: true,
  },
  {
    name: "Spotlight",
    price: "By request",
    note: "for brands",
    items: ["Business placement on the front page", "Featured creator slots", "Promotion across city pages"],
    cta: "See plans",
    to: "/reels-tv/plans",
  },
];

// Memberships: every badge is approved by a person, never bought.
export function PremiumTiers() {
  return (
    <section className="pm-section" aria-labelledby="pm-tiers-title">
      <div className="pm-section-head">
        <p className="pm-eyebrow">Memberships</p>
        <h2 id="pm-tiers-title" className="pm-section-title">
          Watching is free. <em className="pm-italic">Always.</em>
        </h2>
        <p className="pm-section-sub">
          Paid tiers exist for verification and placement — and every badge is approved by a person,
          not bought.
        </p>
      </div>
      <div className="pm-tiers">
        {TIERS.map((tier) => (
          <article key={tier.name} className={tier.featured ? "pm-tier pm-tier-featured" : "pm-tier"}>
            <span className="pm-tier-name">{tier.name}</span>
            <p className="pm-tier-price">{tier.price} <small>{tier.note}</small></p>
            <ul>
              {tier.items.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <Link to={tier.to} className={tier.featured ? "pm-btn pm-btn-gold" : "pm-btn pm-btn-ghost"}>
              {tier.cta} <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}

// The brand story. Statements, not invented testimonials.
export function PremiumStory() {
  return (
    <section className="pm-section" aria-labelledby="pm-story-title">
      <div className="pm-story">
        <div className="pm-story-photo">
          <img
            src="/images/premium/brunch-1600.jpg"
            alt="Three friends laughing together over an elegant weekend brunch"
            loading="lazy"
          />
        </div>
        <div>
          <p className="pm-eyebrow">Why we built it</p>
          <h2 id="pm-story-title" className="pm-section-title">
            Sisterhood, but make it <em className="pm-italic">a business.</em>
          </h2>
          <div className="pm-quotes">
            <p className="pm-quote">Every woman creator deserves a home that looks as good as she does.</p>
            <p className="pm-quote">Your link, your reels, your money — you own all of it.</p>
            <p className="pm-quote">No fake follower counts. No fake badges. Just women getting seen.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function PremiumClosing({ signedIn }) {
  return (
    <section className="pm-closing" aria-labelledby="pm-closing-title">
      <p className="pm-eyebrow">Your turn</p>
      <h2 id="pm-closing-title">
        Your seat at the table <em>is waiting.</em>
      </h2>
      <p>
        Join free in under a minute. No credit card. Bring your links, your reels and your hustle —
        we'll bring the audience.
      </p>
      <div className="pm-hero-ctas">
        <Link to={signedIn ? "/dashboard" : "/register"} className="pm-btn pm-btn-gold">Join free</Link>
        <Link to="/reels-tv/plans" className="pm-btn pm-btn-ghost">See memberships</Link>
      </div>
    </section>
  );
}
