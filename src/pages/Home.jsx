import React, { useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { useAuth } from "@/lib/AuthContext";
import PremiumBaddieLinkHome from "@/premium/PremiumBaddieLinkHome";

// The BaddieLink homepage (baddielink.me and every alias host): the premium
// Maison link-in-bio landing with handle claim and AI search.
export default function Home() {
  const { isAuthenticated } = useAuth();

  useEffect(() => { base44.analytics.track({ eventName: "homepage_viewed" }); }, []);

  return <PremiumBaddieLinkHome signedIn={Boolean(isAuthenticated)} />;
}
