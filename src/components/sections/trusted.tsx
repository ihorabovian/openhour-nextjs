import Image from "next/image";

import { Container } from "@/components/shared/container";
import { Section } from "@/components/shared/section";
import { MockSite } from "@/components/sections/hero/mock-site";
import { cn } from "@/lib/utils";
import { MOCK_SITES, TRUSTED } from "@/content/home";

const WALL_COLUMNS = [
  { rotate: "[transform:rotateY(38deg)]", offset: "mt-24", sites: [0, 1, 2] },
  { rotate: "[transform:rotateY(18deg)]", offset: "mt-10", sites: [3, 4, 0] },
  { rotate: "", offset: "mt-0", sites: [1, 2, 3] },
  { rotate: "[transform:rotateY(-18deg)]", offset: "mt-10", sites: [4, 0, 1] },
  { rotate: "[transform:rotateY(-38deg)]", offset: "mt-24", sites: [2, 3, 4] },
];

export const Trusted = () => (
  <Section tone="dark" aria-labelledby="trusted-title" className="overflow-hidden">
    <Container className="flex flex-col items-center gap-10 text-center">
      <div className="flex" aria-hidden>
        {TRUSTED.avatars.map((avatar, index) => (
          <span
            key={avatar.src}
            className="relative -ml-3 size-14 overflow-hidden rounded-full border-2 border-background first:ml-0 md:size-16"
            style={{ zIndex: TRUSTED.avatars.length - index }}
          >
            <Image src={avatar} alt="" fill sizes="64px" className="object-cover" />
          </span>
        ))}
      </div>
      <h2 id="trusted-title" className="max-w-xl text-[2rem] leading-[1.08] font-light tracking-[-0.04em] md:text-h2">
        {TRUSTED.title}
      </h2>
    </Container>

    <div
      aria-hidden
      className="relative mx-auto mt-16 h-[26rem] max-w-[90rem] overflow-hidden [mask-image:linear-gradient(to_bottom,black_45%,transparent)] md:h-[34rem]"
    >
      <div className="grid h-full grid-cols-3 gap-4 px-4 [perspective:1400px] md:grid-cols-5 md:gap-8 md:px-8">
        {WALL_COLUMNS.map((column, columnIndex) => (
          <div
            key={columnIndex}
            className={cn(
              "flex flex-col gap-6",
              column.offset,
              column.rotate,
              (columnIndex === 0 || columnIndex === 4) && "hidden md:flex",
            )}
          >
            {column.sites.map((siteIndex, index) => (
              <div key={index} className="aspect-[16/10] overflow-hidden rounded-md opacity-80">
                <MockSite site={MOCK_SITES[siteIndex]} />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>

    <Container className="mt-4 grid gap-6 md:grid-cols-3">
      {TRUSTED.testimonials.map((testimonial) => (
        <figure key={testimonial.name} className="flex flex-col justify-between gap-8 rounded-card bg-card p-8">
          <blockquote className="font-serif text-[1.25rem] leading-[1.4]">“{testimonial.quote}”</blockquote>
          <figcaption className="flex items-center gap-3">
            <span aria-hidden className="relative size-11 shrink-0 overflow-hidden rounded-full">
              <Image src={testimonial.avatar} alt="" fill sizes="44px" className="object-cover" />
            </span>
            <span className="flex flex-col text-small">
              <span className="font-medium">{testimonial.name}</span>
              <span className="text-muted-foreground">
                {testimonial.business}, {testimonial.city}
              </span>
            </span>
          </figcaption>
        </figure>
      ))}
    </Container>
  </Section>
);
