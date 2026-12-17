"use client";

import { useEffect } from "react";

// Only one header menu stays open: opening one closes the others.
export default function CloseOtherMenus() {
  useEffect(() => {
    function onToggle(e: Event) {
      const target = e.target as HTMLDetailsElement;
      if (target.tagName !== "DETAILS" || !target.open) return;
      document.querySelectorAll("details[open]").forEach((d) => {
        if (d !== target) (d as HTMLDetailsElement).open = false;
      });
    }
    document.addEventListener("toggle", onToggle, true);
    return () => document.removeEventListener("toggle", onToggle, true);
  }, []);
  return null;
}
