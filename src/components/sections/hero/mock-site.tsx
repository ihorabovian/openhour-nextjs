import Image, { type StaticImageData } from "next/image";

import { cn } from "@/lib/utils";
import type { MockSite as MockSiteData, MockSiteTheme } from "@/content/home";

type ThemeStyle = {
  surface: string;
  text: string;
  muted: string;
  accent: string;
  accentText: string;
  media: string;
  headline: string;
};

const THEME_STYLES: Record<MockSiteTheme, ThemeStyle> = {
  gym: {
    surface: "bg-[#121314]",
    text: "text-[#F4F4F1]",
    muted: "text-[#9A9C9F]",
    accent: "bg-[#D9FF3D]",
    accentText: "text-[#121314]",
    media: "bg-[radial-gradient(120%_90%_at_70%_30%,#4a4d52_0%,#1d1f21_60%)]",
    headline: "font-sans font-extrabold uppercase italic tracking-[-0.04em] text-[7.4cqw] leading-[0.92]",
  },
  salon: {
    surface: "bg-[#E9D6CC]",
    text: "text-[#1A1210]",
    muted: "text-[#5A4A43]",
    accent: "bg-[#1A1210]",
    accentText: "text-[#E9D6CC]",
    media: "bg-[radial-gradient(90%_100%_at_50%_100%,#c79f8b_0%,#e9d6cc_70%)]",
    headline: "font-serif font-light tracking-[-0.03em] text-[22cqw] leading-[0.85]",
  },
  clinic: {
    surface: "bg-[#DFE8E2]",
    text: "text-[#1E3A2E]",
    muted: "text-[#46604F]",
    accent: "bg-[#1E3A2E]",
    accentText: "text-[#DFE8E2]",
    media: "bg-[radial-gradient(100%_100%_at_30%_20%,#a9c3b3_0%,#6f9180_100%)]",
    headline: "font-sans font-medium tracking-[-0.04em] text-[5.6cqw] leading-[1]",
  },
  tutor: {
    surface: "bg-[#2443D6]",
    text: "text-white",
    muted: "text-[#C9D3FF]",
    accent: "bg-[#FFD84D]",
    accentText: "text-[#1B2A80]",
    media: "bg-[radial-gradient(100%_100%_at_70%_30%,#5a74f0_0%,#1b2fa3_100%)]",
    headline: "font-sans font-bold tracking-[-0.05em] text-[6.4cqw] leading-[0.95]",
  },
  cafe: {
    surface: "bg-[#2B1B13]",
    text: "text-[#F3E5D6]",
    muted: "text-[#B89C86]",
    accent: "bg-[#E07A3F]",
    accentText: "text-[#2B1B13]",
    media: "bg-[radial-gradient(100%_100%_at_40%_30%,#8a5a3b_0%,#3b2418_100%)]",
    headline: "font-serif italic tracking-[-0.02em] text-[6cqw] leading-[1]",
  },
};

type BookingCardProps = {
  site: MockSiteData;
  style: ThemeStyle;
  className?: string;
};

const BookingCard = ({ site, style, className }: BookingCardProps) => (
  <div
    className={cn(
      "flex w-[34cqw] flex-col gap-[1.4cqw] rounded-[1.6cqw] bg-white p-[2.2cqw] text-[#111] shadow-[0_2cqw_5cqw_rgb(0_0_0/0.28)]",
      className,
    )}
  >
    <div className="flex items-center justify-between text-[1.5cqw] text-[#6b6f76]">
      <span>{site.slot.service}</span>
      <span className="inline-flex items-center gap-[0.6cqw]">
        <span className="size-[1cqw] rounded-full bg-lamp" />
        Open
      </span>
    </div>
    <div className="text-[2.6cqw] leading-none font-medium tracking-[-0.03em]">
      {site.slot.day}
    </div>
    <div className="grid grid-cols-3 gap-[0.8cqw] text-[1.5cqw]">
      {["9:00 AM", site.slot.time, "2:30 PM"].map((time) => (
        <span
          key={time}
          className={cn(
            "rounded-[0.8cqw] border border-[#e3e5e8] py-[0.8cqw] text-center",
            time === site.slot.time && "border-[#111] bg-[#111] text-white",
          )}
        >
          {time}
        </span>
      ))}
    </div>
    <span className={cn("rounded-[0.8cqw] py-[1cqw] text-center text-[1.6cqw] font-medium", style.accent, style.accentText)}>
      Book {site.slot.time}
    </span>
  </div>
);

type ImageLoading = "eager" | "lazy";

type SiteImageProps = {
  src: StaticImageData;
  loading: ImageLoading;
};

const SiteImage = ({ src, loading }: SiteImageProps) => (
  <Image src={src} alt="" fill loading={loading} sizes="(min-width: 768px) 360px, 45vw" className="object-cover" />
);

type MockSiteProps = {
  site: MockSiteData;
  imageLoading?: ImageLoading;
};

export const MockSite = ({ site, imageLoading = "lazy" }: MockSiteProps) => {
  const style = THEME_STYLES[site.theme];
  const isWordmarkHero = site.theme === "salon";

  return (
    <div aria-hidden data-mockup className={cn("@container relative size-full overflow-hidden", style.surface, style.text)}>
      <div className="flex items-center justify-between px-[3cqw] py-[2.2cqw] text-[1.5cqw]">
        <span className="font-semibold tracking-[-0.02em]">{isWordmarkHero ? site.tagline : site.name}</span>
        <span className="flex items-center gap-[2.4cqw]">
          {site.nav.map((item) => (
            <span key={item} className={style.muted}>
              {item}
            </span>
          ))}
          <span className={cn("rounded-full px-[1.6cqw] py-[0.7cqw] font-medium", style.accent, style.accentText)}>
            Book now
          </span>
        </span>
      </div>

      {isWordmarkHero ? (
        <>
          <div className={cn("px-[2cqw] text-center", style.headline)}>{site.headline}</div>
          <div className={cn("absolute inset-x-[30cqw] bottom-0 h-[30cqw] overflow-hidden rounded-t-full", style.media)}>
            <SiteImage src={site.image} loading={imageLoading} />
          </div>
          <div className={cn("absolute bottom-[3cqw] left-[3cqw] text-[1.5cqw]", style.muted)}>{site.location}</div>
          <BookingCard site={site} style={style} className="absolute right-[3cqw] bottom-[3cqw]" />
        </>
      ) : (
        <div className="grid grid-cols-[1.1fr_1fr] gap-[3cqw] px-[3cqw] pt-[3cqw]">
          <div className="flex flex-col gap-[2cqw]">
            <div className={style.headline}>{site.headline}</div>
            <p className={cn("max-w-[32cqw] text-[1.8cqw] leading-[1.35]", style.muted)}>{site.tagline}</p>
            <span className={cn("text-[1.4cqw]", style.muted)}>{site.location}</span>
          </div>
          <div className={cn("relative h-[36cqw] rounded-[1.6cqw]", style.media)}>
            <div className="absolute inset-0 overflow-hidden rounded-[1.6cqw]">
              <SiteImage src={site.image} loading={imageLoading} />
            </div>
            <BookingCard site={site} style={style} className="absolute bottom-[-4cqw] left-[-8cqw]" />
          </div>
        </div>
      )}
    </div>
  );
};
