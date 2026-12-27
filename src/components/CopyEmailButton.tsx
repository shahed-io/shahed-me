"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import GlowButton from "@/components/GlowButton";

export default function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <GlowButton
      type="button"
      size="sm"
      tone="soft"
      showArrow={false}
      onClick={handleCopy}
      icon={copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
    >
      {copied ? "Copied" : "Copy Email"}
    </GlowButton>
  );
}
