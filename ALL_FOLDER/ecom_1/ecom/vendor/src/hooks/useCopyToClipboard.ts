import { useState } from "react";

export function useCopyToClipboard(timeout: number = 2000) {
  const [isCopied, setIsCopied] = useState(false);

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), timeout);
    } catch (error) {
      console.error("Copy failed:", error);
      setIsCopied(false);
    }
  };

  return { copy, isCopied };
}
