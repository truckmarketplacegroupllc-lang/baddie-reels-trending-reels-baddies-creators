import React from "react";
import { Link } from "react-router-dom";
import { Play, UserPlus } from "lucide-react";

function formatCount(value) {
  const n = Number(value);
  if (!Number.isFinite(n) || n <= 0) return null;
  return new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 }).format(n);
}

// The first screen's copy: what this is, the two ways in, and the real numbers
// behind it. Every stat is counted from published reels and approved creators
// that opted into discovery; a stat with nothing behind it is left out.
export default function ReelsTvHomeHero({ signedIn, reels = 0, creators = 0, live = true }) {
  const stats = [];
  if (live) {
    const reelCount = formatCount(reels);
    const creatorCount = formatCount(creators);
    if (reelCount) stats.push({ value: reelCount, label: "Reels to watch" });
    if (creatorCount) stats.push({ value: creatorCount, label: "Creators" });
  }
  stats.push({ value: "Free", label: "To watch · no account", accent: true });

  return (
    <div className="rtvh-hero-text">
      <p className="rtvh-eyebrow">The home for women creators</p>
      <h1 className="rtvh-h1">
        <span className="rtvh-h1-line">Where all the</span>
        <span className="rtvh-h1-line rtvh-h1-pop">baddies at?</span>
      </h1>
      <p className="rtvh-h1-sub">Reels. Profiles. One tap.</p>
      <p className="rtvh-lead">
        Real reels from women creators of every background, with a BaddieLink profile behind every
        one: your links, your shop and your tap card, all on one link, one scan, one tap.
      </p>
      <div className="rtvh-ctas">
        <Link to="/reels" className="rtvh-btn rtvh-btn-primary">
          <Play size={15} className="fill-current" aria-hidden="true" /> Watch Reels
        </Link>
        <Link to={signedIn ? "/dashboard" : "/register"} className="rtvh-btn rtvh-btn-ghost">
          <UserPlus size={15} aria-hidden="true" /> Create profile
        </Link>
      </div>

      <dl className="rtvh-hero-stats">
        {stats.map((stat) => (
          <div key={stat.label} className={stat.accent ? "rtvh-stat rtvh-stat-accent" : "rtvh-stat"}>
            <dt className="sr-only">{stat.label}</dt>
            <dd>
              <span className="rtvh-stat-value">{stat.value}</span>
              <span className="rtvh-stat-label" aria-hidden="true">{stat.label}</span>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
