"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <span
        className="h-10 w-10"
        aria-hidden="true"
      />
    );
  }

  const dark = theme === "dark";

  return (
    <button
      type="button"
      onClick={() =>
        setTheme(dark ? "light" : "dark")
      }
      className="icon-button"
      aria-label={`Switch to ${
        dark ? "light" : "dark"
      } mode`}
      title={`Switch to ${
        dark ? "light" : "dark"
      } mode`}
    >
      {dark ? (
        <Sun size={18} />
      ) : (
        <Moon size={18} />
      )}
    </button>
  );
}