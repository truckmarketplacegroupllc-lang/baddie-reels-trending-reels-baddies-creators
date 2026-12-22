import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Gem, Search, Sparkles } from "lucide-react";
import "@/premium/blhome.css";

// One Maison landing per product domain. Each domain gets its own page: its own
// name, headline, promise, photo and CTA — never the BaddieReels homepage.
const SISTER = [
  ["Reels", "https://baddiereels.tv"],
  ["Link", "https://baddielink.me"],
  ["Vibes", "https://baddievibes.tv"],
  ["Tap", "https://baddietap.com"],
  ["Trucker", "https://baddietrucker.com"],
  ["Baddie ID", "https://baddie.id"],
];

export const LANDINGS = {
  "baddievibes.tv": {
    brand: "Baddie Vibes", tone: "rose", img: "/images/premium/hero-1080.jpg",
    eyebrow: "Short videos, big energy",
    h1: ["Vibes that ", "hit different."],
    lead: "Quick, fun videos for the moments between reels: outfits, food, dancing, the car ride. Post one, share it, let the girls see.",
    cta: ["Make a vibe", "/vibes/welcome"], cta2: ["See vibes", "/vibes"],
    strip: ["Outfits", "Dance", "Food", "Get ready with me", "Car vibes", "Night out", "Girls trip"],
    features: [
      ["Post in seconds", "No editing app. Pick a clip, add a caption and post it."],
      ["Made to share", "Every vibe has a share link built for Stories and texts."],
      ["Your people first", "Vibes from creators you follow show up first, not strangers."],
    ],
  },
  "baddietap.com": {
    brand: "Baddie Tap", tone: "gold", img: "/images/premium/mirror-800.jpg",
    eyebrow: "Your card, in one tap",
    h1: ["One tap. ", "You're connected."],
    lead: "A tap card and QR code that opens your BaddieLink page. Swap numbers at the door, the party or the job site without fumbling for anything.",
    cta: ["Get your tap card", "/register"], cta2: ["How it works", "/tap"],
    strip: ["Tap card", "QR code", "Save contact", "Apple Wallet", "No app needed", "Instant"],
    features: [
      ["Tap to share", "Hold your card to her phone. Your page opens and she saves your contact."],
      ["Scan the QR", "Printed or on your screen, one scan and they're on your page."],
      ["Works everywhere", "Any phone, no app to download on either side."],
    ],
  },
  "baddiestapin.com": {
    brand: "Baddie Tap-In", tone: "gold", img: "/images/premium/brunch-1600.jpg",
    eyebrow: "Check in, stand out",
    h1: ["Tap in at the ", "places you love."],
    lead: "Brunches, clubs, studios and salons. Tap in to show where you are, earn love from your favorites and get discovered in your city.",
    cta: ["Tap in now", "/tap-in"], cta2: ["Places near you", "/reels-tv/places"],
    strip: ["Brunch spots", "Clubs", "Salons", "Studios", "City guide", "Earn love", "Get discovered"],
    features: [
      ["Check in anywhere", "Tap in at partner spots and get on the list."],
      ["Get discovered", "Your check-ins put you in front of people in your city."],
      ["Earn love", "Regulars get perks and rewards from places you keep showing up to."],
    ],
  },
  "baddie.id": {
    brand: "Baddie ID", tone: "ink", img: "/images/premium/hero-640.jpg",
    eyebrow: "Your verified digital ID card",
    h1: ["Your name, ", "verified."],
    lead: "A Baddie ID is your creator card: your handle, your badge and your real numbers, checked by a person. No bots, no fake followers.",
    cta: ["Get your Baddie ID", "/register"], cta2: ["See badges", "/baddie-id"],
    strip: ["Verified by a human", "Creator card", "Real numbers", "No bots", "Your brand"],
    features: [
      ["Human reviewed", "A real person looks at every card before it's issued."],
      ["Your real numbers", "Followers, views and reels pulled straight from your account."],
      ["Carry it anywhere", "Share it on your link page, in your bio or as a tap card."],
    ],
  },
  "baddietag.com": {
    brand: "Baddie Tag", tone: "rose", img: "/images/premium/mirror-800.jpg",
    eyebrow: "Tags for everything you touch",
    h1: ["Tag it. ", "They follow."],
    lead: "NFC tags for your phone case, car, nail set, bag and business cards. One tap opens your page. Your brand, everywhere you go.",
    cta: ["Get your tags", "/register"], cta2: ["See how it works", "/tap"],
    strip: ["Phone case", "Car", "Nails", "Bag", "Business card", "Stickers", "Tap to share"],
    features: [
      ["Small and cute", "Tags in gold, rose and blush that match your style."],
      ["One tap to open", "Program a tag to your page, shop or a specific reel."],
      ["Made to last", "Stick it, drive with it, wash your hands. It still works."],
    ],
  },
  "baddietrucker.com": {
    brand: "Baddie Trucker", tone: "ink", img: "/images/premium/brunch-1600.jpg",
    eyebrow: "The home for women who run the road",
    h1: ["Run the road. ", "Own your lane."],
    lead: "Loads, jobs, eats and a crew that gets it. Baddie Trucker is built for women in trucking, not squeezed into a men's app.",
    cta: ["Enter Baddie Trucker", "/trucker/discover"], cta2: ["Trucker jobs", "/trucker/jobs"],
    strip: ["Loads", "Jobs", "Eats", "Owner-operators", "CDL life", "Crew", "Money"],
    features: [
      ["Find the work", "Loads and jobs posted for drivers, with no broker games."],
      ["Eat well on the road", "Trucker-approved stops and food you can park at."],
      ["Your crew", "Follow other women in trucking, share wins and warnings."],
    ],
  },
  "baddietruckers.com": null, // alias of baddietrucker.com
};

export function landingForHost(hostname) {
  const h = String(hostname || (typeof window !== "undefined" ? window.location.hostname : ""))
    .toLowerCase().replace(/^www\./, "");
  if (h === "baddietruckers.com") return LANDINGS["baddietrucker.com"];
  return LANDINGS[h] || null;
}

export function isProductLandingHost(hostname) {
  return Boolean(landingForHost(hostname));
}

export default function ProductLanding({ config, signedIn }) {
  const nav = useNavigate();
  const [ask, setAsk] = useState("");
  const { brand, tone, img, eyebrow, h1, lead, cta, cta2, strip, features } = config;
  useEffect(() => {
    document.title = `${brand} | ${eyebrow}`;
    return () => {};
  }, [brand, eyebrow]);
  const askJasmine = (e) => {
    e.preventDefault();
    const q = ask.trim();
    nav(q ? `/reels-tv?q=${encodeURIComponent(q)}` : "/reels-tv");
  };
  return (
    <div className={`blm pl-tone-${tone}`}>
      <header className="blm-nav">
        <Link to="/" className="blm-brand">{brand}<span>™</span></Link>
        <nav>{SISTER.slice(0, 4).map(([n, u]) => <a key={n} href={u}>{n}</a>)}</nav>
        <div className="blm-nav-cta">
          <Link to="/login" className="blm-login">Log in</Link>
          <Link to={signedIn ? "/dashboard" : "/register"} className="blm-pill">Join free</Link>
        </div>
      </header>

      <section className="blm-hero">
        <div className="blm-hero-copy">
          <p className="blm-eyebrow"><span /> {eyebrow}</p>
          <h1>{h1[0]}<br /><em>{h1[1]}</em></h1>
          <p className="blm-lead">{lead}</p>
          <div className="pl-ctas">
            <Link to={cta[1]} className="blm-pill">{cta[0]} <ArrowRight size={15} /></Link>
            <Link to={cta2[1]} className="blm-ghost">{cta2[0]}</Link>
          </div>
          <form className="blm-ask" onSubmit={askJasmine}>
            <Sparkles size={16} aria-hidden="true" />
            <input value={ask} onChange={(e) => setAsk(e.target.value)} placeholder={`Ask Jasmine about ${brand}`} aria-label="AI search" />
            <button type="submit" aria-label="Search"><Search size={16} /></button>
          </form>
          <p className="blm-fine">Part of BaddieLink · Free to join · No credit card</p>
        </div>
        <div className="blm-hero-art pl-art">
          <img src={img} alt="" />
          <span className="pl-word">{brand.split(" ")[1] || brand}</span>
        </div>
      </section>

      <div className="blm-strip" aria-hidden="true">
        <div>{[...strip, ...strip].map((x, i) => <span key={i}>{x} <Gem size={12} /></span>)}</div>
      </div>

      <section className="blm-features">
        <p className="blm-eyebrow"><span /> Why {brand}</p>
        <h2>Made for <em>you.</em></h2>
        <div className="blm-grid pl-grid3">
          {features.map(([t, b]) => (
            <article key={t}><i><Gem size={18} /></i><h3>{t}</h3><p>{b}</p></article>
          ))}
        </div>
      </section>

      <section className="blm-close">
        <h2>Ready when <em>you are.</em></h2>
        <div className="blm-close-ctas">
          <Link to={signedIn ? "/dashboard" : "/register"} className="blm-pill gold">Join free</Link>
          <Link to={cta[1]} className="blm-ghost">{cta[0]}</Link>
        </div>
      </section>

      <footer className="blm-foot">
        <span className="blm-brand">BaddieLink<span>™</span></span>
        <nav>{SISTER.map(([n, u]) => <a key={n} href={u}>{n}</a>)}</nav>
        <small>© {new Date().getFullYear()} BaddieLink</small>
      </footer>
    </div>
  );
}
