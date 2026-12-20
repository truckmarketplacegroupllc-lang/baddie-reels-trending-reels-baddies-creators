import React from "react";
import { Link } from "react-router-dom";
import { Play, UserPlus } from "lucide-react";

// Closing band: the last two ways in, in the same big editorial voice as the
// top of the page.
export default function ReelsTvHomeFooterCta({ signedIn }) {
  return (
    <section className="rtvh-final" aria-labelledby="rtvh-final-title">
      <span className="rtvh-sticker rtvh-sticker-final" aria-hidden="true">Your reel. Your profile. One link.</span>
      <h2 id="rtvh-final-title" className="rtvh-final-title">
        <span>You watched it.</span>
        <span className="rtvh-final-pop">Now post it.</span>
      </h2>
      <p>
        One Baddie account. One profile. Every reel, link, tap and tip pointing at the same you.
      </p>
      <div className="rtvh-ctas rtvh-final-ctas">
        <Link to={signedIn ? "/dashboard" : "/register"} className="rtvh-btn rtvh-btn-primary">
          <UserPlus size={15} aria-hidden="true" /> Create my free profile
        </Link>
        <Link to="/reels" className="rtvh-btn rtvh-btn-ghost">
          <Play size={15} className="fill-current" aria-hidden="true" /> Watch Reels
        </Link>
      </div>
    </section>
  );
}
