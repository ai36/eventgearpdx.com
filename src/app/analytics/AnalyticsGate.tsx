"use client";

import { useEffect, useState } from "react";
import { GoogleAnalytics } from "@next/third-parties/google";
import { ANALYTICS_CONSENT_KEY, getCookie } from "./consent";

export function AnalyticsGate({
  gaId,
  isProdDeployment,
}: {
  gaId: string;
  isProdDeployment: boolean;
}) {
  // Stays false until the saved choice is read, so GA never loads after a decline.
  const [isAllowed, setIsAllowed] = useState(false);

  useEffect(() => {
    const consent = getCookie(ANALYTICS_CONSENT_KEY);
    // Closing the banner counts as a decline until the cookie expires.
    setIsAllowed(consent !== "denied" && consent !== "dismissed");
  }, []);

  useEffect(() => {
    // Unmounting does not stop an already loaded gtag.js; this flag does.
    const setGaDisabled = (disabled: boolean) => {
      (window as unknown as Record<string, boolean>)[`ga-disable-${gaId}`] =
        disabled;
    };
    const onGranted = () => {
      setGaDisabled(false);
      setIsAllowed(true);
    };
    const onDenied = () => {
      setGaDisabled(true);
      setIsAllowed(false);
    };

    window.addEventListener("analytics-consent-granted", onGranted);
    window.addEventListener("analytics-consent-denied", onDenied);

    return () => {
      window.removeEventListener("analytics-consent-granted", onGranted);
      window.removeEventListener("analytics-consent-denied", onDenied);
    };
  }, [gaId]);

  if (!isProdDeployment) return null;
  if (!gaId) return null;
  if (!isAllowed) return null;

  return <GoogleAnalytics gaId={gaId} />;
}
