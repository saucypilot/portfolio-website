"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const isDark = mounted && resolvedTheme === "dark";

  return (
    <button
      className="themeToggle"
      type="button"
      disabled={!mounted}
      onClick={() => {
        const currentlyDark = document.documentElement.classList.contains("dark");
        setTheme(currentlyDark ? "light" : "dark");
      }}
      aria-label={mounted ? `Switch to ${isDark ? "light" : "dark"} mode` : "Change color theme"}
      aria-pressed={isDark}
      data-mounted={mounted}
    >
      <span>Mode</span>
      <span className="themeToggleValue">{mounted ? (isDark ? "Dark" : "Light") : "—"}</span>
      <span className="themeToggleMark" aria-hidden="true" />
    </button>
  );
}
