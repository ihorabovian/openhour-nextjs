import Image from "next/image";
import { ArrowRightIcon } from "lucide-react";

import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import { CarouselArrows, CarouselDots } from "@/components/shared/carousel-controls";
import { Container } from "@/components/shared/container";
import { Section } from "@/components/shared/section";
import { PLATFORM } from "@/content/home";

export const Platform = () => (
  <Section id="platform" tone="light" aria-labelledby="platform-title" className="pt-0 md:pt-0">
    <Container className="flex flex-col gap-12">
      <div className="grid gap-6 md:grid-cols-2 md:gap-10">
        <h2 id="platform-title" className="max-w-md text-[2rem] leading-[1.08] font-light tracking-[-0.04em] md:text-h2">
          {PLATFORM.title}
        </h2>
        <p className="max-w-xl text-lead text-muted-foreground">{PLATFORM.body}</p>
      </div>

      <Carousel opts={{ align: "start" }} aria-label="Platform tools">
        <CarouselContent className="-ml-4 md:-ml-10">
          {PLATFORM.items.map((item) => (
            <CarouselItem key={item.title} className="basis-[78%] pl-4 sm:basis-1/2 md:pl-10 lg:basis-1/4">
              <article className="group/card dark relative isolate flex aspect-[4/5] flex-col justify-between overflow-hidden rounded-card bg-graphite p-6 text-foreground">
                <Image
                  src={item.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 78vw"
                  className="-z-10 object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/card:scale-[1.06] motion-reduce:transition-none"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(0_0_0/0.72)_0%,rgb(0_0_0/0.2)_45%,rgb(0_0_0/0.35)_100%)]"
                />
                <div className="flex flex-col gap-2">
                  <h3 className="text-[1.375rem] leading-tight font-normal tracking-[-0.02em]">{item.title}</h3>
                  <p className="text-body text-foreground/75">{item.description}</p>
                </div>
                <ArrowRightIcon
                  className="size-5 self-end transition-transform duration-300 group-hover/card:translate-x-1"
                  aria-hidden
                />
              </article>
            </CarouselItem>
          ))}
        </CarouselContent>
        <div className="mt-8 flex items-center justify-between">
          <span className="w-[5.25rem]" aria-hidden />
          <CarouselDots />
          <CarouselArrows />
        </div>
      </Carousel>
    </Container>
  </Section>
);
