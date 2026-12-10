"use client";

import { useEffect, useState } from "react";
import type { Dictionary } from "./dictionaries";
import { site } from "./site";

type Status = "idle" | "copied" | "failed";

export default function CopyEmail({ text }: { text: Dictionary["contact"]["copy"] }) {
  const [status, setStatus] = useState<Status>("idle");

  useEffect(() => {
    if (status !== "copied") return;
    const timer = setTimeout(() => setStatus("idle"), 2500);
    return () => clearTimeout(timer);
  }, [status]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(site.email);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  const label = { idle: text.idle, copied: text.copied, failed: site.email }[status];

  return (
    <button className="button button-light" type="button" onClick={copy}>
      <span className="copy-label" aria-live="polite">
        {label}
      </span>
    </button>
  );
}
