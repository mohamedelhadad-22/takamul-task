"use client";

import { useState, useEffect } from "react";

/**
 * Returns true once the user has scrolled past the given threshold (in pixels).
 * Uses a passive scroll listener for performance.
 */
export function useScrolled(threshold = 50): boolean {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > threshold);
    };

    // Check initial position (e.g. page refreshed while scrolled)
    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [threshold]);

  return scrolled;
}
