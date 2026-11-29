import { ArrowLink } from "@/components/shared/button-link";
import { Container } from "@/components/shared/container";
import { LogoMark } from "@/components/shared/logo";
import { MockSite } from "@/components/sections/hero/mock-site";
import { AI_BUILDER, MOCK_SITES } from "@/content/home";

import { TypingPrompt } from "./typing-prompt";

type BuilderCardProps = {
  title: string;
  description: string;
  cta: { label: string; href: string };
  children: React.ReactNode;
};

const BuilderCard = ({ title, description, cta, children }: BuilderCardProps) => (
  <article className="dark flex flex-col overflow-hidden rounded-card bg-background text-foreground">
    <div className="relative flex h-64 items-center justify-center overflow-hidden px-8 md:h-72">{children}</div>
    <div className="flex flex-col items-center gap-3 px-8 pt-2 pb-10 text-center">
      <h3 className="text-body font-medium">{title}</h3>
      <p className="max-w-xs text-body text-muted-foreground">{description}</p>
      <ArrowLink href={cta.href} className="mt-2">
        {cta.label}
      </ArrowLink>
    </div>
  </article>
);

const TEMPLATE_TILES = MOCK_SITES.slice(0, 4);

export const AiBuilder = () => (
  <section
    id="ai-builder"
    aria-labelledby="ai-builder-title"
    className="relative bg-[linear-gradient(180deg,#ffffff_0%,#efe6dc_38%,#6e5a4a_72%,#000000_100%)] pt-24 pb-28 md:pt-40 md:pb-40"
  >
    <Container className="flex flex-col items-center gap-14">
      <div className="flex max-w-2xl flex-col items-center gap-5 text-center">
        <LogoMark className="size-8" />
        <h2 id="ai-builder-title" className="text-[2rem] leading-[1.08] font-light tracking-[-0.04em] md:text-h2">
          {AI_BUILDER.title}
        </h2>
        <p className="text-lead text-balance text-muted-foreground">{AI_BUILDER.subtitle}</p>
      </div>

      <div className="grid w-full max-w-[56rem] gap-6 md:grid-cols-2 md:gap-10">
        <BuilderCard {...AI_BUILDER.cards.builder}>
          <div className="w-full max-w-sm">
            <TypingPrompt names={AI_BUILDER.typedNames} />
          </div>
        </BuilderCard>
        <BuilderCard {...AI_BUILDER.cards.templates}>
          <div className="grid w-[120%] rotate-[-6deg] grid-cols-2 gap-3 opacity-90">
            {TEMPLATE_TILES.map((site) => (
              <div key={site.name} className="aspect-[16/10] overflow-hidden rounded-md" aria-hidden>
                <MockSite site={site} />
              </div>
            ))}
          </div>
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background to-transparent" />
        </BuilderCard>
      </div>
    </Container>
  </section>
);
