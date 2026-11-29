"use client";

import { useEffect, useRef } from "react";

const PARTICLE_COUNT = 1400;
const HOUR_TICKS = 12;
const TICK_PARTICLES = 26;
const HAND_PARTICLES = 90;
const RING_ROTATION_PER_MS = 0.000025;
const HAND_ROTATION_PER_MS = 0.00018;
const LAMP_RGB = "245, 178, 61";

type Particle = {
  angle: number;
  radius: number;
  size: number;
  phase: number;
  speed: number;
};

const createRandom = (seed: number) => {
  let state = seed;
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
};

const createParticles = (): Particle[] => {
  const random = createRandom(7);
  const particles: Particle[] = [];

  for (let index = 0; index < PARTICLE_COUNT; index++) {
    const spread = (random() + random() + random()) / 3 - 0.5;
    particles.push({
      angle: random() * Math.PI * 2,
      radius: 1 + spread * 0.22,
      size: 0.6 + random() * 1.2,
      phase: random() * Math.PI * 2,
      speed: 0.0006 + random() * 0.0016,
    });
  }

  for (let tick = 0; tick < HOUR_TICKS; tick++) {
    const tickAngle = (tick / HOUR_TICKS) * Math.PI * 2;
    for (let index = 0; index < TICK_PARTICLES; index++) {
      particles.push({
        angle: tickAngle + (random() - 0.5) * 0.02,
        radius: 0.72 + random() * 0.12,
        size: 0.8 + random() * 1,
        phase: random() * Math.PI * 2,
        speed: 0.001 + random() * 0.001,
      });
    }
  }

  return particles;
};

const PARTICLES = createParticles();

export const ClockRing = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");

    if (!canvas || !context) return;

    const shouldReduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frameId = 0;
    let isVisible = false;
    let widthPx = 0;
    let heightPx = 0;

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      widthPx = canvas.clientWidth;
      heightPx = canvas.clientHeight;
      canvas.width = widthPx * ratio;
      canvas.height = heightPx * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const draw = (timeMs: number) => {
      context.clearRect(0, 0, widthPx, heightPx);

      const centerX = widthPx / 2;
      const centerY = heightPx / 2;
      const baseRadius = Math.min(widthPx, heightPx) * 0.42;
      const ringRotation = timeMs * RING_ROTATION_PER_MS;

      for (const particle of PARTICLES) {
        const angle = particle.angle + ringRotation;
        const wobble = Math.sin(timeMs * particle.speed + particle.phase);
        const radius = baseRadius * (particle.radius + wobble * 0.006);
        const alpha = 0.35 + (wobble + 1) * 0.3;

        context.fillStyle = `rgba(255, 255, 255, ${alpha})`;
        context.beginPath();
        context.arc(centerX + Math.cos(angle) * radius, centerY + Math.sin(angle) * radius, particle.size, 0, Math.PI * 2);
        context.fill();
      }

      const handAngle = -Math.PI / 2 + timeMs * HAND_ROTATION_PER_MS;
      for (let index = 0; index < HAND_PARTICLES; index++) {
        const progress = index / HAND_PARTICLES;
        const radius = baseRadius * 0.62 * progress;
        const jitter = Math.sin(index * 12.9898) * 2;
        const isTip = progress > 0.85;

        context.fillStyle = isTip ? `rgba(${LAMP_RGB}, 0.95)` : `rgba(255, 255, 255, ${0.15 + progress * 0.5})`;
        context.beginPath();
        context.arc(
          centerX + Math.cos(handAngle) * radius + jitter,
          centerY + Math.sin(handAngle) * radius + jitter,
          isTip ? 1.8 : 1,
          0,
          Math.PI * 2,
        );
        context.fill();
      }
    };

    const loop = (timeMs: number) => {
      draw(timeMs);
      if (isVisible) frameId = window.requestAnimationFrame(loop);
    };

    resize();
    draw(0);

    const resizeObserver = new ResizeObserver(() => {
      resize();
      draw(performance.now());
    });
    resizeObserver.observe(canvas);

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting && !shouldReduceMotion;
      window.cancelAnimationFrame(frameId);
      if (isVisible) frameId = window.requestAnimationFrame(loop);
    });
    intersectionObserver.observe(canvas);

    return () => {
      window.cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden className="absolute inset-0 size-full" />;
};
