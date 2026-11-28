"use client";

import { useEffect, useState } from "react";
import { PauseIcon, PlayIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";

const AUTOPLAY_MS = 4500;

type SlidePose = {
  transform: string;
  opacity: number;
  zIndex: number;
};

const getRelativeOffset = (index: number, activeIndex: number, count: number) => {
  const raw = (index - activeIndex + count) % count;
  return raw > count / 2 ? raw - count : raw;
};

const getPose = (offset: number): SlidePose => {
  const distance = Math.abs(offset);
  const direction = Math.sign(offset);

  if (distance === 0) {
    return { transform: "translateX(-50%) translateZ(0) rotateY(0deg)", opacity: 1, zIndex: 3 };
  }

  if (distance === 1) {
    return {
      transform: `translateX(calc(-50% + ${direction * 92}%)) translateZ(-180px) rotateY(${direction * -24}deg)`,
      opacity: 1,
      zIndex: 2,
    };
  }

  return {
    transform: `translateX(calc(-50% + ${direction * 170}%)) translateZ(-360px) rotateY(${direction * -32}deg)`,
    opacity: 0,
    zIndex: 1,
  };
};

type HeroShowcaseProps = {
  labels: string[];
  children: React.ReactNode[];
};

export const HeroShowcase = ({ labels, children }: HeroShowcaseProps) => {
  const count = children.length;
  const [activeIndex, setActiveIndex] = useState(Math.floor(count / 2));
  const [isPausedByUser, setIsPausedByUser] = useState(false);
  const shouldReduceMotion = usePrefersReducedMotion();
  const isPlaying = !isPausedByUser && !shouldReduceMotion;

  useEffect(() => {
    if (!isPlaying) return;

    const timerId = window.setInterval(() => {
      if (document.hidden) return;
      setActiveIndex((index) => (index + 1) % count);
    }, AUTOPLAY_MS);

    return () => window.clearInterval(timerId);
  }, [isPlaying, count]);

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Websites built with Openhour"
      className="relative"
    >
      <div className="relative mx-auto h-[calc(min(46rem,84vw)*0.625)] [perspective:1600px]">
        {children.map((child, index) => {
          const offset = getRelativeOffset(index, activeIndex, count);
          const pose = getPose(offset);
          const isActive = offset === 0;

          return (
            <div
              key={labels[index]}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${count}: ${labels[index]}`}
              aria-hidden={!isActive}
              inert={!isActive}
              onClick={() => setActiveIndex(index)}
              style={{ transform: pose.transform, opacity: pose.opacity, zIndex: pose.zIndex }}
              className={cn(
                "absolute top-0 left-1/2 aspect-[16/10] w-[min(46rem,84vw)] overflow-hidden rounded-t-card shadow-[0_40px_80px_rgb(0_0_0/0.5)] transition-[transform,opacity] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] [transform-style:preserve-3d] motion-reduce:transition-none",
                !isActive && "cursor-pointer",
              )}
            >
              {child}
            </div>
          );
        })}
      </div>

      <div className="mx-auto mt-6 flex max-w-[46rem] items-center justify-between px-5">
        <div className="flex items-center">
          {labels.map((label, index) => (
            <button
              key={label}
              type="button"
              aria-label={`Show ${label}`}
              aria-current={index === activeIndex}
              onClick={() => setActiveIndex(index)}
              className="group/dot flex h-6 min-w-6 items-center justify-center px-1"
            >
              <span
                className={cn(
                  "h-1.5 rounded-full bg-foreground/30 transition-all duration-300",
                  index === activeIndex ? "w-8 bg-foreground" : "w-1.5 group-hover/dot:bg-foreground/60",
                )}
              />
            </button>
          ))}
        </div>
        <p className="text-small text-muted-foreground" aria-live="polite">
          {labels[activeIndex]}
        </p>
        <Button variant="outline" size="round" onClick={() => setIsPausedByUser((isPaused) => !isPaused)}>
          {isPlaying ? <PauseIcon aria-hidden /> : <PlayIcon aria-hidden />}
          <span className="sr-only">{isPlaying ? "Pause slideshow" : "Play slideshow"}</span>
        </Button>
      </div>
    </div>
  );
};
