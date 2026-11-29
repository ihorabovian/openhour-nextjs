"use client";

import { useCallback, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";

import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from "@/components/ui/carousel";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { CarouselAutoplay, CarouselDots } from "@/components/shared/carousel-controls";
import { cn } from "@/lib/utils";
import type { Feature } from "@/content/home";

import { FeatureWidget } from "./feature-widget";

const AUTOPLAY_MS = 6000;

type FeaturesCarouselProps = {
  items: Feature[];
};

export const FeaturesCarousel = ({ items }: FeaturesCarouselProps) => {
  const [api, setApi] = useState<CarouselApi>();

  const subscribe = useCallback(
    (onChange: () => void) => {
      if (!api) return () => {};

      api.on("select", onChange);

      return () => {
        api.off("select", onChange);
      };
    },
    [api],
  );

  const selectedIndex = useSyncExternalStore(
    subscribe,
    () => api?.selectedScrollSnap() ?? 0,
    () => 0,
  );

  const handleTabChange = (values: string[]) => {
    const nextId = values.at(0);
    const nextIndex = items.findIndex((item) => item.id === nextId);

    if (nextIndex >= 0) api?.scrollTo(nextIndex);
  };

  return (
    <div className="flex flex-col gap-10">
      <ToggleGroup
        value={[items[selectedIndex].id]}
        onValueChange={handleTabChange}
        size="pill"
        spacing={1}
        aria-label="Choose a feature"
        className="mx-auto max-w-full flex-wrap justify-center px-5"
      >
        {items.map((item) => (
          <ToggleGroupItem key={item.id} value={item.id} className="aria-pressed:bg-mist hover:bg-mist/70">
            {item.tab}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>

      <Carousel setApi={setApi} opts={{ align: "center", loop: true }} aria-label="Openhour features">
        <CarouselContent className="-ml-4 md:-ml-10">
          {items.map((item, index) => {
            const isActive = index === selectedIndex;

            return (
              <CarouselItem key={item.id} className="basis-[88%] pl-4 md:basis-[62%] md:pl-10">
                <article
                  className={cn(
                    "dark relative flex aspect-[4/5] flex-col justify-between overflow-hidden rounded-media bg-graphite p-6 text-foreground transition-opacity duration-500 sm:aspect-[16/10] md:aspect-[1.85] md:p-8",
                    !isActive && "opacity-60",
                  )}
                >
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 62vw, 88vw"
                    className={cn(
                      "object-cover transition-transform duration-[1600ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                      isActive ? "scale-100" : "scale-110",
                    )}
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-[linear-gradient(100deg,rgb(0_0_0/0.55)_0%,rgb(0_0_0/0.15)_55%,transparent_100%)]"
                  />
                  <div className="relative z-10 flex max-w-sm flex-col gap-2">
                    <h3 className="font-serif text-title">{item.title}</h3>
                    <p className="text-body text-foreground/75">{item.description}</p>
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center pt-24 sm:justify-end sm:pt-0 sm:pr-[12%]">
                    <div className="origin-center scale-[0.85] sm:scale-100">
                      <div
                        className={cn(
                          "transition-[opacity,translate] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                          isActive ? "translate-y-0 opacity-100 delay-300" : "translate-y-6 opacity-0",
                        )}
                      >
                        <FeatureWidget kind={item.id} />
                      </div>
                    </div>
                  </div>
                  <div className="relative z-10 flex items-end justify-between gap-4">
                    <p className="text-small text-foreground/70">Great for {item.greatFor.toLowerCase()}</p>
                    <Link
                      href={item.href}
                      tabIndex={isActive ? 0 : -1}
                      aria-label={`Learn more: ${item.title}`}
                      className="grid size-11 shrink-0 place-items-center rounded-full bg-white/15 backdrop-blur transition-colors hover:bg-white/25"
                    >
                      <ArrowRightIcon className="size-5" aria-hidden />
                    </Link>
                  </div>
                </article>
              </CarouselItem>
            );
          })}
        </CarouselContent>
        <div className="relative mx-auto mt-8 flex max-w-site items-center justify-center px-5 md:px-gutter">
          <CarouselDots />
          <CarouselAutoplay intervalMs={AUTOPLAY_MS} className="absolute right-5 md:right-gutter" />
        </div>
      </Carousel>
    </div>
  );
};
