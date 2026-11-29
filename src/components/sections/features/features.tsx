import { Section } from "@/components/shared/section";
import { FEATURES } from "@/content/home";

import { FeaturesCarousel } from "./features-carousel";

export const Features = () => (
  <Section id="features" tone="light" aria-labelledby="features-title" className="overflow-hidden">
    <div className="mb-10 flex flex-col items-center gap-4 px-5 text-center">
      <h2 id="features-title" className="text-[2rem] leading-[1.08] font-light tracking-[-0.04em] md:text-h2">
        {FEATURES.title}
      </h2>
      <p className="text-lead text-balance text-muted-foreground">{FEATURES.subtitle}</p>
    </div>
    <FeaturesCarousel items={FEATURES.items} />
  </Section>
);
