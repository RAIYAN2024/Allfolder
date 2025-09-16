import { useState } from "react";

export function useCopyToClipboard(timeout: number = 2000) {
  const [isCopied, setIsCopied] = useState(false);

  const fallbackCopy = (text: string) => {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    try {
      document.execCommand("copy");
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), timeout);
    } catch (err) {
      console.error("Fallback copy failed", err);
      setIsCopied(false);
    }
    document.body.removeChild(textarea);
  };

  const copy = async (text: string) => {
    if (!text) return;

    if (!navigator.clipboard) {
      fallbackCopy(text);
      return;
    }

    // try {
    //   await navigator.clipboard.writeText(text);
    //   setIsCopied(true);
    //   setTimeout(() => setIsCopied(false), timeout);
    // } catch (error) {
    //   console.error("Copy failed, using fallback:", error);
    //   fallbackCopy(text);
    // }
    try {
      await navigator.clipboard.writeText(text);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), timeout);
    } catch (error) {
      console.error("Copy Failed");
      fallbackCopy(text);
    }
  };

  return { copy, isCopied };
}
