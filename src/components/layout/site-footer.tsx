import Link from "next/link";
import { ChevronDownIcon, GlobeIcon } from "lucide-react";

import { Container } from "@/components/shared/container";
import { LogoMark } from "@/components/shared/logo";
import { FOOTER } from "@/content/home";

const CURRENT_YEAR = 2026;

export const SiteFooter = () => (
  <footer className="dark bg-background text-foreground">
    <Container className="flex flex-col gap-16 border-t border-border pt-16 pb-10">
      <div className="grid gap-12 lg:grid-cols-[1fr_2fr]">
        <div className="flex flex-col gap-6">
          <LogoMark className="size-8" />
          <p className="text-title font-light tracking-[-0.03em]">{FOOTER.tagline}</p>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-4">
          {FOOTER.columns.map((column) => (
            <div key={column.title} className="flex flex-col gap-4">
              <h2 className="text-body font-medium">{column.title}</h2>
              <ul className="flex flex-col gap-3">
                {column.links.map((link) => (
                  <li key={link}>
                    <Link href="#" className="text-body text-muted-foreground transition-colors hover:text-foreground">
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className="flex flex-col gap-6 border-t border-border pt-8">
        <p className="text-small text-muted-foreground">{FOOTER.disclaimer}</p>
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-6 text-body">
            <span className="inline-flex items-center gap-2">
              <GlobeIcon className="size-4" aria-hidden />
              English (US)
              <ChevronDownIcon className="size-3.5" aria-hidden />
            </span>
            <span className="inline-flex items-center gap-1">
              $ USD
              <ChevronDownIcon className="size-3.5" aria-hidden />
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-body">
            {FOOTER.legal.map((item) => (
              <Link key={item} href="#" className="text-muted-foreground hover:text-foreground">
                {item}
              </Link>
            ))}
            <span>© {CURRENT_YEAR} Openhour</span>
            <span>{FOOTER.credit}</span>
          </div>
        </div>
      </div>
    </Container>
  </footer>
);
