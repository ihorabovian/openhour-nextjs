import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { AiBuilder } from "@/components/sections/ai-builder/ai-builder";
import { Features } from "@/components/sections/features/features";
import { FinalCta } from "@/components/sections/final-cta/final-cta";
import { Hero } from "@/components/sections/hero/hero";
import { InfoAccordion } from "@/components/sections/info-accordion";
import { Platform } from "@/components/sections/platform";
import { Pricing } from "@/components/sections/pricing/pricing";
import { Stats } from "@/components/sections/stats";
import { Trusted } from "@/components/sections/trusted";
import { PRICING } from "@/content/home";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: SITE_NAME,
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web, iOS, Android",
  offers: PRICING.plans.map((plan) => ({
    "@type": "Offer",
    name: plan.name,
    price: plan.monthlyUsd,
    priceCurrency: "USD",
  })),
};

const Home = () => (
  <>
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD).replace(/</g, "\\u003c") }}
    />
    <SiteHeader />
    <main id="content">
      <Hero />
      <Stats />
      <Features />
      <Platform />
      <AiBuilder />
      <Pricing />
      <Trusted />
      <InfoAccordion />
      <FinalCta />
    </main>
    <SiteFooter />
  </>
);

export default Home;
