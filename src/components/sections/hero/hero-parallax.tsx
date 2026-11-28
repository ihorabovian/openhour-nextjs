"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";

import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

const POINTER_SHIFT_PCT = 1.6;
const INTRO_DURATION_S = 2.6;

type HeroParallaxProps = {
  children: React.ReactNode;
};

export const HeroParallax = ({ children }: HeroParallaxProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = usePrefersReducedMotion();

  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end start"] });
  const scrollScale = useTransform(scrollYProgress, [0, 1], [1, 1.22]);
  const scrollY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 40, damping: 20 });
  const smoothY = useSpring(pointerY, { stiffness: 40, damping: 20 });
  const shiftX = useTransform(smoothX, (value) => `${value * -POINTER_SHIFT_PCT}%`);
  const shiftY = useTransform(smoothY, (value) => `${value * -POINTER_SHIFT_PCT}%`);

  useEffect(() => {
    if (shouldReduceMotion) return;

    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!isFinePointer) return;

    const handlePointerMove = (event: PointerEvent) => {
      pointerX.set(event.clientX / window.innerWidth - 0.5);
      pointerY.set(event.clientY / window.innerHeight - 0.5);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, [shouldReduceMotion, pointerX, pointerY]);

  if (shouldReduceMotion) {
    return (
      <div ref={containerRef} className="absolute inset-0">
        {children}
      </div>
    );
  }

  return (
    <div ref={containerRef} className="absolute inset-0">
      <motion.div className="absolute inset-0" style={{ scale: scrollScale, y: scrollY }}>
        <motion.div className="absolute -inset-[3%]" style={{ x: shiftX, y: shiftY }}>
          <motion.div
            className="absolute inset-0"
            initial={{ scale: 1.18 }}
            animate={{ scale: 1 }}
            transition={{ duration: INTRO_DURATION_S, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="absolute inset-0 animate-kenburns will-change-transform">{children}</div>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
};
