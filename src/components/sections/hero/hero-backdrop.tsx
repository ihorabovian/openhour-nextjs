import Image from "next/image";

import { HERO } from "@/content/home";

import { HeroParallax } from "./hero-parallax";

type DustMote = {
  leftPct: number;
  topPct: number;
  sizePx: number;
  durationS: number;
  delayS: number;
  driftPx: number;
};

const createDust = (): DustMote[] => {
  const motes: DustMote[] = [];
  let seed = 11;
  const random = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };

  for (let index = 0; index < 28; index++) {
    motes.push({
      leftPct: 52 + random() * 40,
      topPct: 25 + random() * 55,
      sizePx: 1 + random() * 2.5,
      durationS: 10 + random() * 12,
      delayS: -random() * 20,
      driftPx: -30 + random() * 70,
    });
  }

  return motes;
};

const DUST = createDust();

export const HeroBackdrop = () => (
  <div aria-hidden className="absolute inset-0 overflow-hidden">
    <HeroParallax>
      <Image
        src={HERO.image}
        alt=""
        fill
        preload
        placeholder="blur"
        sizes="100vw"
        className="object-cover object-[72%_center] md:object-center"
      />
      <div className="absolute top-[18%] left-[74%] size-[38vmax] -translate-x-1/2 -translate-y-1/2 animate-glow rounded-full bg-[radial-gradient(circle,rgb(255_170_80/0.35)_0%,rgb(255_120_40/0.1)_35%,transparent_70%)] md:left-[83%] md:top-[29%] md:size-[30vmax]" />
    </HeroParallax>

    {DUST.map((mote, index) => (
      <span
        key={index}
        className="absolute animate-drift rounded-full bg-[#ffd9a0] shadow-[0_0_6px_rgb(255_200_120/0.8)] motion-reduce:hidden"
        style={
          {
            left: `${mote.leftPct}%`,
            top: `${mote.topPct}%`,
            width: mote.sizePx,
            height: mote.sizePx,
            "--drift-duration": `${mote.durationS}s`,
            "--drift-delay": `${mote.delayS}s`,
            "--drift-x": `${mote.driftPx}px`,
          } as React.CSSProperties
        }
      />
    ))}

    <div className="absolute inset-0 bg-[radial-gradient(60%_45%_at_50%_42%,rgb(0_0_0/0.55)_0%,transparent_100%)]" />
    <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/70 to-transparent" />
    <div className="absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-black via-black/70 to-transparent" />
  </div>
);
