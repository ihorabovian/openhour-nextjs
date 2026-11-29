import { Container } from "@/components/shared/container";
import { Section } from "@/components/shared/section";
import { PRICING } from "@/content/home";

import { PricingPlans } from "./pricing-plans";

export const Pricing = () => (
  <Section id="pricing" tone="dark" aria-labelledby="pricing-title" className="pt-8 md:pt-10">
    <Container className="flex flex-col items-center gap-12">
      <div className="flex max-w-2xl flex-col items-center gap-4 text-center">
        <h2 id="pricing-title" className="text-[2rem] leading-[1.08] font-light tracking-[-0.04em] md:text-h2">
          {PRICING.title}
        </h2>
        <p className="text-lead text-balance text-muted-foreground">{PRICING.subtitle}</p>
      </div>
      <PricingPlans plans={PRICING.plans} annualNote={PRICING.annualNote} />
    </Container>
  </Section>
);
