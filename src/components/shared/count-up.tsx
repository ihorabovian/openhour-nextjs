"use client";

import { useEffect, useRef } from "react";
import { animate, useInView } from "motion/react";

import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

type CountUpProps = {
  value: number;
  prefix: string;
  suffix: string;
  decimals: number;
  className?: string;
};

const DURATION_S = 1.8;

const format = (value: number, decimals: number) =>
  value.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

export const CountUp = ({ value, prefix, suffix, decimals, className }: CountUpProps) => {
  const numberRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(numberRef, { once: true, margin: "0px 0px -10% 0px" });
  const shouldReduceMotion = usePrefersReducedMotion();
  const finalText = `${prefix}${format(value, decimals)}${suffix}`;

  useEffect(() => {
    const node = numberRef.current;

    if (!node || !isInView) return;

    if (shouldReduceMotion) {
      node.textContent = finalText;
      return;
    }

    const controls = animate(0, value, {
      duration: DURATION_S,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        node.textContent = `${prefix}${format(latest, decimals)}${suffix}`;
      },
    });

    return () => controls.stop();
  }, [isInView, shouldReduceMotion, value, prefix, suffix, decimals, finalText]);

  return (
    <span className={className}>
      <span ref={numberRef} aria-hidden className="tabular-nums">
        {`${prefix}${format(0, decimals)}${suffix}`}
      </span>
      <span className="sr-only">{finalText}</span>
    </span>
  );
};
