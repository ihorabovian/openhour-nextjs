import { Container } from "@/components/shared/container";
import { CountUp } from "@/components/shared/count-up";
import { STATS } from "@/content/home";

export const Stats = () => (
  <section aria-label="Openhour in numbers" className="dark bg-background pt-20 pb-24 text-foreground md:pt-28 md:pb-32">
    <Container className="flex flex-col items-center gap-14 text-center">
      <p className="max-w-md text-lead text-balance text-muted-foreground">{STATS.intro}</p>
      <dl className="grid w-full max-w-4xl grid-cols-1 gap-12 sm:grid-cols-3">
        {STATS.items.map((stat) => (
          <div key={stat.label} className="flex flex-col-reverse items-center gap-3">
            <dt className="text-small">{stat.label}</dt>
            <dd>
              <CountUp
                className="text-[3.5rem] leading-none font-light tracking-[-0.06em] md:text-h1"
                value={stat.value}
                prefix={stat.prefix}
                suffix={stat.suffix}
                decimals={stat.decimals}
              />
            </dd>
          </div>
        ))}
      </dl>
    </Container>
  </section>
);
