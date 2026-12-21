import React from "react";
import { Link } from "react-router-dom";
import { Play, Sparkles } from "lucide-react";

const HERO_SRC = "/images/premium/hero-1080.jpg";
const HERO_SRCSET = "/images/premium/hero-640.jpg 640w, /images/premium/hero-1080.jpg 1080w";

function formatCount(value) {
  const n = Number(value);
  if (!Number.isFinite(n) || n <= 0) return null;
  return new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 }).format(n);
}

// The front door. A quiet-luxury editorial hero: one real creator moment on
// the right, an invitation on the left, and only real numbers behind it.
export default function PremiumHero({ signedIn, reels = 0, creators = 0, live = true, featured = null, onOpen }) {
  const creatorCount = live ? formatCount(creators) : null;
  const featuredName = featured?.creator?.username;
  const featuredThumb = featured?.thumbnail || featured?.creator?.photo_url || null;

  return (
    <section className="pm-hero" aria-labelledby="pm-hero-title">
      <div className="pm-hero-copy">
        <p className="pm-eyebrow">The home for women creators</p>
        <h1 id="pm-hero-title" className="pm-hero-title">
          Where all the <em>baddies</em> are.
        </h1>
        <p className="pm-hero-sub">
          A grown-woman home for your reels, your links, your shop and your AI stylist — all on one
          beautiful link. Built for creators who run their own brand, not somebody else's algorithm.
        </p>
        <div className="pm-hero-ctas">
          <Link to={signedIn ? "/dashboard" : "/register"} className="pm-btn pm-btn-gold">
            <Sparkles size={15} aria-hidden="true" /> Join free
          </Link>
          <Link to="/reels" className="pm-btn pm-btn-ghost">
            <Play size={14} className="fill-current" aria-hidden="true" /> Watch reels
          </Link>
        </div>
        <ul className="pm-hero-trust" aria-label="What you get">
          <li>Free to start</li>
          <li>Real reels, human-reviewed</li>
          <li>No credit card to join</li>
        </ul>
      </div>

      <div className="pm-hero-visual">
        <div className="pm-hero-photo">
          <img
            src={HERO_SRC}
            srcSet={HERO_SRCSET}
            sizes="(min-width: 960px) 44vw, 92vw"
            alt="A BaddieReels creator in a champagne blazer on a golden-hour rooftop"
            fetchpriority="high"
          />
        </div>
        <span className="pm-hero-badge">Free to join</span>

        {featured && featuredName ? (
          <button
            type="button"
            className="pm-reel-card"
            onClick={() => onOpen?.(featured)}
            aria-label={`Watch the featured reel by @${featuredName}`}
          >
            {featuredThumb && <img className="pm-reel-card-thumb" src={featuredThumb} alt="" loading="lazy" />}
            <span>
              <strong>@{featuredName}</strong>
              <span>Featured reel · tap to watch</span>
            </span>
          </button>
        ) : (
          <div className="pm-reel-card">
            <span>
              <strong>Your reel goes here.</strong>
              <span>Be the first face on the front page.</span>
            </span>
          </div>
        )}

        {creatorCount && (
          <div className="pm-hero-stat">
            <strong>{creatorCount}</strong>
            <span>Creators on board</span>
          </div>
        )}
      </div>
    </section>
  );
}
