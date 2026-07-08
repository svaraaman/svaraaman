"use client";

import { useState } from "react";

interface Props {
  text: string;
}

export default function CopyButton({ text }: Props) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    await navigator.clipboard.writeText(text);

    setCopied(true);

    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <button
      onClick={copy}
      className="rounded bg-gray-100 px-3 py-1 text-sm hover:bg-gray-200"
    >
      {copied ? "Copied!" : "Copy"}
    </button>
  );
}