import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import useMobileLayout from "@/hooks/useMobileLayout";
import MobileBottomTabs from "@/components/mobile/MobileBottomTabs";
import MobileSelectDrawer from "@/components/mobile/MobileSelectDrawer";
import MobilePullRefresh from "@/components/mobile/MobilePullRefresh";
import { rememberTab } from "@/lib/tabStacks";
import { isBaddieLinkHost } from "@/lib/baddielinkHost";
import { isProductLandingHost } from "@/premium/ProductLanding";
import "@/components/mobile/mobile-app.css";
import "@/components/mobile/mobile-phone.css";
import "@/components/mobile/mobile-readiness.css";

export default function MobileAppEnhancements() {
  const mobile = useMobileLayout();
  const phone = useMobileLayout(767);
  const { pathname } = useLocation();
  useEffect(() => {
    document.body.classList.toggle("mobile-app-shell", mobile);
    return () => document.body.classList.remove("mobile-app-shell");
  }, [mobile]);
  // Keep each bottom tab's place so switching tabs can reopen it.
  useEffect(() => {
    rememberTab(pathname);
  }, [pathname]);
  // The link-in-bio front door (baddielink.me) is a public landing page: no app chrome.
  if (!mobile || isBaddieLinkHost() || isProductLandingHost()) return null;
  return <>
    <MobileBottomTabs />
    {phone && <MobileSelectDrawer key={pathname} />}
    <MobilePullRefresh key={pathname} />
  </>;
}