"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

const options = [
  { value: "dark", label: "Dark theme", Icon: Moon },
  { value: "system", label: "System theme", Icon: Monitor },
  { value: "light", label: "Light theme", Icon: Sun },
];

const ThemeToggle = () => {
  const { theme, setTheme } = useTheme();
  // The saved theme is unknown on the server, so nothing is selected until mount.
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const selectedIndex = mounted
    ? options.findIndex(({ value }) => value === theme)
    : -1;

  return (
    <div
      role="group"
      aria-label="Theme"
      className="relative inline-flex items-center gap-0.5 rounded-lg border border-primary-foreground/20 p-0.5 dark:border-muted-foreground/20"
    >
      {selectedIndex >= 0 && (
        // "!" is required: next-themes turns off all transitions with !important
        // while the theme is changing (disableTransitionOnChange).
        <span
          aria-hidden="true"
          className="absolute top-0.5 left-0.5 size-10 rounded-md bg-accent-gradient transition-transform! duration-300! ease-out! motion-reduce:transition-none! md:size-8"
          style={{
            transform: `translateX(calc(${selectedIndex} * (100% + 0.125rem)))`,
          }}
        />
      )}
      {options.map(({ value, label, Icon }, index) => {
        const selected = index === selectedIndex;
        return (
          <button
            key={value}
            type="button"
            aria-label={label}
            aria-pressed={selected}
            title={label}
            onClick={() => setTheme(value)}
            className={`relative flex size-10 cursor-pointer items-center justify-center rounded-md transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:size-8 ${
              selected
                ? "text-accent-foreground"
                : "text-primary-foreground/60 hover:text-primary-foreground dark:text-muted-foreground dark:hover:text-foreground"
            }`}
          >
            <Icon size={16} aria-hidden="true" />
          </button>
        );
      })}
    </div>
  );
};

export default ThemeToggle;
