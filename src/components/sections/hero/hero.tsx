import { ButtonLink } from "@/components/shared/button-link";
import { HERO, MOCK_SITES } from "@/content/home";

import { HeroBackdrop } from "./hero-backdrop";
import { HeroShowcase } from "./hero-showcase";
import { MockSite } from "./mock-site";

export const Hero = () => (
  <section className="dark relative overflow-hidden bg-background pt-header text-foreground">
    <HeroBackdrop />
    <div className="relative flex flex-col items-center gap-8 px-5 pt-20 pb-16 text-center md:pt-32 md:pb-20">
      <h1 className="max-w-[12ch] text-[3rem] leading-[1] font-light tracking-[-0.055em] sm:text-h1 md:text-display">
        {HERO.title}
      </h1>
      <ButtonLink href={HERO.cta.href}>{HERO.cta.label}</ButtonLink>
      <p className="text-body text-foreground/80">{HERO.note}</p>
    </div>
    <div className="relative">
      <HeroShowcase labels={MOCK_SITES.map((site) => site.name)}>
        {MOCK_SITES.map((site) => (
          <MockSite key={site.name} site={site} imageLoading="eager" />
        ))}
      </HeroShowcase>
    </div>
  </section>
);
