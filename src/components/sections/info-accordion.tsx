import { PlusIcon } from "lucide-react";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Container } from "@/components/shared/container";
import { FAQ, HOW_IT_WORKS, SUPPORT } from "@/content/home";

type PanelProps = {
  value: string;
  title: string;
  children: React.ReactNode;
};

const Panel = ({ value, title, children }: PanelProps) => (
  <AccordionItem value={value} id={value} className="border-b border-border">
    <AccordionTrigger className="items-center rounded-none py-8 text-[1.75rem] leading-tight font-light tracking-[-0.04em] hover:no-underline md:py-10 md:text-h2 **:data-[slot=accordion-trigger-icon]:hidden">
      {title}
      <PlusIcon
        className="size-6 shrink-0 stroke-1 transition-transform duration-300 group-aria-expanded/accordion-trigger:rotate-45"
        aria-hidden
      />
    </AccordionTrigger>
    <AccordionContent className="pb-12">{children}</AccordionContent>
  </AccordionItem>
);

export const InfoAccordion = () => (
  <section aria-label="How it works, questions and support" className="dark bg-background pb-24 text-foreground md:pb-section">
    <Container>
      <Accordion multiple className="border-t border-border">
        <Panel value="how-it-works" title={HOW_IT_WORKS.title}>
          <ol className="grid gap-8 md:grid-cols-4">
            {HOW_IT_WORKS.steps.map((step, index) => (
              <li key={step.title} className="flex flex-col gap-3">
                <span className="text-small text-muted-foreground tabular-nums">Step {index + 1}</span>
                <h3 className="text-lead font-medium">{step.title}</h3>
                <p className="text-body text-muted-foreground">{step.body}</p>
              </li>
            ))}
          </ol>
        </Panel>

        <Panel value="faq" title={FAQ.title}>
          <dl className="grid gap-x-16 gap-y-10 md:grid-cols-2">
            {FAQ.items.map((item) => (
              <div key={item.question} className="flex max-w-xl flex-col gap-2">
                <dt className="text-lead font-medium">{item.question}</dt>
                <dd className="text-body text-muted-foreground">{item.answer}</dd>
              </div>
            ))}
          </dl>
        </Panel>

        <Panel value="support" title={SUPPORT.title}>
          <ul className="grid gap-8 md:grid-cols-3">
            {SUPPORT.options.map((option) => (
              <li key={option.title} className="flex flex-col gap-2">
                <h3 className="text-lead font-medium">{option.title}</h3>
                <p className="text-body text-muted-foreground">{option.body}</p>
              </li>
            ))}
          </ul>
        </Panel>
      </Accordion>
    </Container>
  </section>
);
