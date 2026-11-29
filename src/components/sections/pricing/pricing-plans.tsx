"use client";

import { useState } from "react";
import { CheckIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { ButtonLink } from "@/components/shared/button-link";
import { cn } from "@/lib/utils";
import type { Plan } from "@/content/home";

type BillingPeriod = "monthly" | "annual";

type PricingPlansProps = {
  plans: Plan[];
  annualNote: string;
};

export const PricingPlans = ({ plans, annualNote }: PricingPlansProps) => {
  const [period, setPeriod] = useState<BillingPeriod>("annual");

  const handlePeriodChange = (values: string[]) => {
    const next = values.at(0);
    if (next === "monthly" || next === "annual") setPeriod(next);
  };

  return (
    <div className="flex flex-col items-center gap-12">
      <ToggleGroup
        value={[period]}
        onValueChange={handlePeriodChange}
        size="pill"
        spacing={1}
        aria-label="Billing period"
        className="rounded-full border border-border p-1"
      >
        <ToggleGroupItem value="monthly" className="aria-pressed:bg-foreground aria-pressed:text-background">
          Monthly
        </ToggleGroupItem>
        <ToggleGroupItem value="annual" className="gap-2 aria-pressed:bg-foreground aria-pressed:text-background">
          Annual
          <span className="text-small text-lamp group-aria-pressed/toggle:text-[#8a4f00]">{annualNote}</span>
        </ToggleGroupItem>
      </ToggleGroup>

      <div className="grid w-full gap-6 lg:grid-cols-3">
        {plans.map((plan) => {
          const priceUsd = period === "annual" ? plan.annualUsd : plan.monthlyUsd;

          return (
            <article
              key={plan.id}
              className={cn(
                "flex flex-col gap-8 rounded-card border p-8",
                plan.isFeatured
                  ? "border-transparent bg-paper text-ink [--muted-foreground:#5f646c]"
                  : "border-border bg-transparent",
              )}
            >
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-title font-light">{plan.name}</h3>
                  {plan.isFeatured ? (
                    <Badge className="bg-lamp text-ink">Most popular</Badge>
                  ) : null}
                </div>
                <p className="text-body text-muted-foreground">{plan.description}</p>
              </div>

              <p className="flex items-baseline gap-2">
                <span className="text-[3.5rem] leading-none font-light tracking-[-0.06em]">${priceUsd}</span>
                <span className="text-body text-muted-foreground">
                  per month{period === "annual" ? ", billed yearly" : ""}
                </span>
              </p>

              <ButtonLink
                href="#"
                size="md"
                variant={plan.isFeatured ? "default" : "outline"}
                className={cn("w-full", plan.isFeatured && "bg-ink text-paper hover:bg-ink/85")}
              >
                Start free trial
              </ButtonLink>

              <ul className="flex flex-col gap-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-body">
                    <CheckIcon className="mt-0.5 size-4 shrink-0" aria-hidden />
                    {feature}
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </div>
  );
};
