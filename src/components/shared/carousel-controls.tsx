"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { ChevronLeftIcon, ChevronRightIcon, PauseIcon, PlayIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useCarousel } from "@/components/ui/carousel";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";

const EMPTY_SNAPS: number[] = [];

const useSelectedIndex = () => {
  const { api } = useCarousel();

  const subscribe = useCallback(
    (onChange: () => void) => {
      if (!api) return () => {};

      api.on("select", onChange).on("reInit", onChange);

      return () => {
        api.off("select", onChange).off("reInit", onChange);
      };
    },
    [api],
  );

  const selectedIndex = useSyncExternalStore(
    subscribe,
    () => api?.selectedScrollSnap() ?? 0,
    () => 0,
  );
  const snaps = useSyncExternalStore(
    subscribe,
    () => api?.scrollSnapList() ?? EMPTY_SNAPS,
    () => EMPTY_SNAPS,
  );

  return { api, selectedIndex, snapCount: snaps.length };
};

type CarouselDotsProps = {
  className?: string;
};

export const CarouselDots = ({ className }: CarouselDotsProps) => {
  const { api, selectedIndex, snapCount } = useSelectedIndex();

  return (
    <div className={cn("flex items-center justify-center", className)}>
      {Array.from({ length: snapCount }, (_, index) => {
        const isActive = index === selectedIndex;

        return (
          <button
            key={index}
            type="button"
            aria-label={`Go to slide ${index + 1} of ${snapCount}`}
            aria-current={isActive}
            onClick={() => api?.scrollTo(index)}
            className="group/dot flex h-6 min-w-6 items-center justify-center px-1"
          >
            <span
              className={cn(
                "h-1.5 rounded-full bg-foreground/25 transition-all duration-300",
                isActive ? "w-8 bg-foreground" : "w-1.5 group-hover/dot:bg-foreground/50",
              )}
            />
          </button>
        );
      })}
    </div>
  );
};

type CarouselArrowsProps = {
  className?: string;
};

export const CarouselArrows = ({ className }: CarouselArrowsProps) => {
  const { scrollPrev, scrollNext, canScrollPrev, canScrollNext } = useCarousel();

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <Button variant="outline" size="round" onClick={scrollPrev} disabled={!canScrollPrev}>
        <ChevronLeftIcon aria-hidden />
        <span className="sr-only">Previous slide</span>
      </Button>
      <Button variant="outline" size="round" onClick={scrollNext} disabled={!canScrollNext}>
        <ChevronRightIcon aria-hidden />
        <span className="sr-only">Next slide</span>
      </Button>
    </div>
  );
};

type CarouselAutoplayProps = {
  intervalMs: number;
  className?: string;
};

export const CarouselAutoplay = ({ intervalMs, className }: CarouselAutoplayProps) => {
  const { api } = useCarousel();
  const shouldReduceMotion = usePrefersReducedMotion();
  const [isPausedByUser, setIsPausedByUser] = useState(false);
  const isPlaying = !isPausedByUser && !shouldReduceMotion;

  useEffect(() => {
    if (!api || !isPlaying) return;

    const timerId = window.setInterval(() => {
      if (document.hidden) return;

      if (api.canScrollNext()) {
        api.scrollNext();
        return;
      }

      api.scrollTo(0);
    }, intervalMs);

    return () => window.clearInterval(timerId);
  }, [api, isPlaying, intervalMs]);

  return (
    <Button
      variant="outline"
      size="round"
      className={className}
      onClick={() => setIsPausedByUser((isPaused) => !isPaused)}
    >
      {isPlaying ? <PauseIcon aria-hidden /> : <PlayIcon aria-hidden />}
      <span className="sr-only">{isPlaying ? "Pause slideshow" : "Play slideshow"}</span>
    </Button>
  );
};
