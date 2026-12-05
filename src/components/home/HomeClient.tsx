"use client";

import { useEffect } from "react";

/** Attaches motion, explorers, Fi chat and the contact form to the server-rendered markup. */
export default function HomeClient() {
  useEffect(() => {
    let cleanup: (() => void) | undefined;
    let cancelled = false;
    import("./behaviors").then((m) => {
      if (!cancelled) cleanup = m.initHome();
    });
    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, []);
  return null;
}
