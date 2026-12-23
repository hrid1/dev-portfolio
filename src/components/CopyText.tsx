"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

type CopyTextProps = {
  value: string;
  label: string;
  fallback: string;
  onDark?: boolean;
};

export default function CopyText({ value, label, fallback, onDark = false }: CopyTextProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const copied = status === "copied";
  const Icon = copied ? Check : Copy;

  async function copyValue() {
    try {
      await navigator.clipboard.writeText(value);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={copyValue}
        className={`action ${onDark ? "action-inverse" : "action-outline"}`}
      >
        <Icon aria-hidden="true" size={16} />
        {copied ? "Copied" : label}
      </button>
      <span role="status" className={status === "failed" ? "body-copy-small basis-full" : "sr-only"}>
        {status === "failed" && fallback}
        {copied && "Copied to clipboard."}
      </span>
    </>
  );
}
