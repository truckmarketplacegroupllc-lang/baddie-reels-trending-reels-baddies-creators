import React from "react";
import { Link } from "react-router-dom";

// "Pick your lane": big tap targets that either switch the feed filter right
// below or lead to a real BaddieReels page. Nothing here is a promise the app
// cannot keep: every chip is a filter that exists on this page.
const LANES = [
  { key: "for_you", emoji: "✨", title: "For You", body: "The freshest reels, one after another." },
  { key: "trending", emoji: "🔥", title: "Trending", body: "What everyone is watching right now." },
  { key: "new", emoji: "🆕", title: "New", body: "Just posted by creators this week." },
  { key: "beauty", emoji: "💄", title: "Beauty", body: "Glam, skincare, tutorials." },
  { key: "fashion", emoji: "👗", title: "Fashion", body: "Fits, hauls, lookbooks." },
  { key: "lifestyle", emoji: "🏡", title: "Lifestyle", body: "Day in the life, routines, vibes." },
  { key: "music", emoji: "🎤", title: "Music", body: "Covers, snippets, performances." },
  { to: "/hbcu-baddies", emoji: "🎓", title: "HBCU Baddies", body: "Campus creators, game day to grad." },
  { to: "/baddest-baddie", emoji: "👑", title: "Baddest Baddie", body: "The contest: enter, vote, climb." },
];

export default function ReelsTvHomeChannels({ onChip }) {
  const pick = (lane) => {
    onChip(lane.key);
    window.setTimeout(() => {
      document.getElementById("rtvh-feed")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 30);
  };

  return (
    <section className="rtvh-lanes" id="lanes" aria-labelledby="rtvh-lanes-title">
      <p className="rtvh-kicker">Channels</p>
      <h2 id="rtvh-lanes-title" className="rtvh-sec-title">Pick your <em>lane.</em></h2>
      <p className="rtvh-sec-lead">Every reel has a home. Pick a lane and the feed below follows.</p>

      <div className="rtvh-lane-grid">
        {LANES.map((lane) => {
          const inner = (
            <>
              <span className="rtvh-lane-emoji" aria-hidden="true">{lane.emoji}</span>
              <span className="rtvh-lane-title">{lane.title}</span>
              <span className="rtvh-lane-body">{lane.body}</span>
            </>
          );
          return lane.to ? (
            <Link key={lane.title} to={lane.to} className="rtvh-lane rtvh-lane-link">{inner}</Link>
          ) : (
            <button key={lane.key} type="button" className="rtvh-lane" onClick={() => pick(lane)}>
              {inner}
            </button>
          );
        })}
      </div>
    </section>
  );
}
