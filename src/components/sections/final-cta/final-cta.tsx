import { ButtonLink } from "@/components/shared/button-link";
import { FINAL_CTA } from "@/content/home";

import { ClockRing } from "./clock-ring";

export const FinalCta = () => (
  <section aria-labelledby="final-cta-title" className="dark relative overflow-hidden bg-background text-foreground">
    <div className="relative mx-auto flex aspect-square max-h-[52rem] w-full max-w-[52rem] items-center justify-center px-5">
      <ClockRing />
      <div className="relative flex max-w-lg flex-col items-center gap-6 text-center">
        <h2 id="final-cta-title" className="text-[2.5rem] leading-[1.05] font-light tracking-[-0.05em] md:text-cta">
          {FINAL_CTA.title}
        </h2>
        <p className="text-body text-foreground/80">{FINAL_CTA.note}</p>
        <ButtonLink href={FINAL_CTA.cta.href}>{FINAL_CTA.cta.label}</ButtonLink>
      </div>
    </div>
  </section>
);
