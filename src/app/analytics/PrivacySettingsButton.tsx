"use client";

export function PrivacySettingsButton({ className }: { className?: string }) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => window.dispatchEvent(new Event("cookie-settings-open"))}
    >
      Privacy Settings
    </button>
  );
}
