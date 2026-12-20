import React from "react";
import { Zap } from "lucide-react";

// The band under the hero: the titles of the newest published reels, scrolling
// like a news ticker. It only carries real reel titles; when there is nothing
// published it shows the brand line instead, so the band is never a wall of
// invented headlines.
const FALLBACK = [
  "Where all the baddies at?",
  "Watch. Post. Tap in.",
  "One link. One scan. One tap.",
  "Free to watch · no account needed",
];

function TickerRun({ items, hidden }) {
  return (
    <ul className="rtvh-ticker-run" aria-hidden={hidden ? "true" : undefined}>
      {items.map((text, index) => (
        <li key={index}>
          <span className="rtvh-ticker-dot" aria-hidden="true" />
          {text}
        </li>
      ))}
    </ul>
  );
}

export default function ReelsTvHomeTicker({ reels = [] }) {
  const titles = reels
    .map((reel) => reel.title)
    .filter(Boolean)
    .slice(0, 10)
    .map((title) => (title.length > 64 ? `${title.slice(0, 61).trim()}…` : title));

  const items = titles.length >= 3 ? titles : FALLBACK;
  // The run is duplicated so the scroll loops without a visible jump.
  const doubled = [...items, ...items];

  return (
    <div className="rtvh-ticker" role="region" aria-label="Latest on BaddieReels">
      <p className="rtvh-ticker-tag">
        <Zap size={12} className="fill-current" aria-hidden="true" />
        {titles.length >= 3 ? "Just posted" : "BaddieReels"}
      </p>
      <div className="rtvh-ticker-track">
        <TickerRun items={doubled} hidden />
        <ul className="sr-only">
          {items.map((text, index) => <li key={index}>{text}</li>)}
        </ul>
      </div>
    </div>
  );
}
