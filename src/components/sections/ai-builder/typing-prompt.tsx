"use client";

import { useEffect, useState } from "react";

import { LogoMark } from "@/components/shared/logo";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

const TYPE_MS = 85;
const ERASE_MS = 35;
const HOLD_MS = 1600;

type TypingPromptProps = {
  names: string[];
};

export const TypingPrompt = ({ names }: TypingPromptProps) => {
  const shouldReduceMotion = usePrefersReducedMotion();
  const [nameIndex, setNameIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [isErasing, setIsErasing] = useState(false);

  const fullName = names[nameIndex];

  useEffect(() => {
    if (shouldReduceMotion) return;

    const isComplete = charCount === fullName.length;
    const isEmpty = charCount === 0;

    const delayMs = (() => {
      if (!isErasing && isComplete) return HOLD_MS;
      return isErasing ? ERASE_MS : TYPE_MS;
    })();

    const timerId = window.setTimeout(() => {
      if (!isErasing && isComplete) {
        setIsErasing(true);
        return;
      }

      if (isErasing && isEmpty) {
        setIsErasing(false);
        setNameIndex((index) => (index + 1) % names.length);
        return;
      }

      setCharCount((count) => count + (isErasing ? -1 : 1));
    }, delayMs);

    return () => window.clearTimeout(timerId);
  }, [charCount, isErasing, fullName, names.length, shouldReduceMotion]);

  const visibleText = shouldReduceMotion ? names[0] : fullName.slice(0, charCount);

  return (
    <div className="flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.06] px-5 py-4 text-left shadow-[inset_0_1px_0_rgb(255_255_255/0.08)]">
      <LogoMark className="size-6 shrink-0" />
      <span className="sr-only">Example business names: {names.join(", ")}</span>
      <span aria-hidden className="min-w-0 truncate text-[1.375rem] tracking-[-0.02em]">
        {visibleText}
        <span className="ml-0.5 inline-block h-[1.1em] w-[2px] translate-y-[0.18em] animate-pulse bg-lamp" />
      </span>
    </div>
  );
};
