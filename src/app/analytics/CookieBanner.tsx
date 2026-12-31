"use client";

import { X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  ANALYTICS_CONSENT_KEY,
  ANALYTICS_DISMISS_DAYS,
  getCookie,
  setCookie,
} from "./consent";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const bannerRef = useRef<HTMLElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const consent = getCookie(ANALYTICS_CONSENT_KEY);
    setVisible(
      consent !== "granted" && consent !== "denied" && consent !== "dismissed",
    );
  }, []);

  useEffect(() => {
    const open = () => {
      openerRef.current =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;
      setVisible(true);
      // Already open: the effect below will not run, so focus it here.
      bannerRef.current?.focus();
    };
    window.addEventListener("cookie-settings-open", open);
    return () => window.removeEventListener("cookie-settings-open", open);
  }, []);

  useEffect(() => {
    if (visible && openerRef.current) bannerRef.current?.focus();
  }, [visible]);

  const save = (value: "granted" | "denied" | "dismissed", days?: number) => {
    setCookie(ANALYTICS_CONSENT_KEY, value, days);
    setVisible(false);
    openerRef.current?.focus();
    openerRef.current = null;
    window.dispatchEvent(
      new Event(
        value === "granted"
          ? "analytics-consent-granted"
          : "analytics-consent-denied",
      ),
    );
  };

  if (!visible) return null;

  return (
    <section
      ref={bannerRef}
      tabIndex={-1}
      aria-label="We value your privacy"
      className="fixed w-full bottom-0 p-8 bg-background text-foreground z-9999 shadow-lg border border-border outline-none"
    >
      <div className="container mx-auto">
        <div className="mb-4 flex items-start justify-between gap-4">
          <h2 className="font-display text-2xl font-semibold text-foreground">
            We value your privacy
          </h2>
          <button
            type="button"
            aria-label="Close cookie banner for now"
            className="flex size-10 shrink-0 translate-x-2.5 -translate-y-1 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            onClick={() => save("dismissed", ANALYTICS_DISMISS_DAYS)}
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        <p className="font-display text-md text-foreground mb-6">
          We use cookies and similar technologies to collect aggregated
          analytics data that helps us understand how the site is used and
          improve its performance and user experience. Analytics data may be
          collected through third-party services.
        </p>

        <div className="flex gap-2 justify-center sm:justify-end">
          <button
            type="button"
            className="bg-accent-gradient text-accent-foreground font-semibold px-8 py-4 rounded-lg text-center hover:opacity-90 transition-opacity text-base"
            onClick={() => save("granted")}
          >
            Accept
          </button>
          <button
            type="button"
            className="border border-primary/30 dark:border-primary/30 text-primary dark:text-primary font-medium px-8 py-4 rounded-lg text-center hover:bg-primary/10 transition-colors text-base"
            onClick={() => save("denied")}
          >
            Decline
          </button>
        </div>
      </div>
    </section>
  );
}
