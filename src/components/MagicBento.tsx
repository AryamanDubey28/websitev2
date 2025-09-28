"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";

type ClassValue = string | false | null | undefined;

const cx = (...classes: ClassValue[]) => classes.filter(Boolean).join(" ");

export interface MagicBentoProps {
  children: React.ReactNode;
  className?: string;
  textAutoHide?: boolean;
  enableStars?: boolean;
  enableSpotlight?: boolean;
  enableBorderGlow?: boolean;
  enableTilt?: boolean;
  enableMagnetism?: boolean;
  clickEffect?: boolean;
  spotlightRadius?: number;
  particleCount?: number;
  glowColor?: string; // rgb string e.g. "132, 0, 255"
}

interface Ripple {
  id: number;
  x: number;
  y: number;
}

interface Star {
  id: number;
  top: number;
  left: number;
  size: number;
  delay: number;
  duration: number;
  opacity: number;
}

// Simple seeded random function for consistent SSR/client values
const seededRandom = (seed: number): number => {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
};

const createStars = (count: number): Star[] =>
  Array.from({ length: count }).map((_, idx) => ({
    id: idx,
    top: seededRandom(idx * 4 + 1) * 100,
    left: seededRandom(idx * 4 + 2) * 100,
    size: seededRandom(idx * 4 + 3) * 2 + 1,
    delay: seededRandom(idx * 4 + 4) * 6,
    duration: seededRandom(idx * 4 + 5) * 6 + 6,
    opacity: seededRandom(idx * 4 + 6) * 0.5 + 0.35,
  }));

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia
    ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
    : false;

const MagicBento: React.FC<MagicBentoProps> = ({
  children,
  className,
  textAutoHide = false,
  enableStars = false,
  enableSpotlight = false,
  enableBorderGlow = false,
  enableTilt = false,
  enableMagnetism = false,
  clickEffect = false,
  spotlightRadius = 240,
  particleCount = 10,
  glowColor = "132, 0, 255",
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const frameRef = useRef<number | undefined>(undefined);
  const reducedMotionRef = useRef(prefersReducedMotion());
  const [isHovering, setIsHovering] = useState(false);
  const [ripples, setRipples] = useState<Ripple[]>([]);

  useEffect(() => {
    const handler = () => {
      reducedMotionRef.current = prefersReducedMotion();
    };
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);

  const [stars, setStars] = useState<Star[]>([]);

  useEffect(() => {
    if (!enableStars) {
      setStars([]);
      return;
    }
    setStars(createStars(particleCount));
  }, [enableStars, particleCount]);

  const resetTransforms = useCallback(() => {
    if (!containerRef.current) return;
    containerRef.current.style.setProperty("--magic-spotlight-x", "50%");
    containerRef.current.style.setProperty("--magic-spotlight-y", "50%");
    containerRef.current.style.transform = "perspective(1100px) rotateX(0deg) rotateY(0deg) translate3d(0,0,0)";
  }, []);

  useEffect(() => {
    resetTransforms();
  }, [resetTransforms]);

  const scheduleFrame = useCallback((fn: () => void) => {
    cancelAnimationFrame(frameRef.current ?? 0);
    frameRef.current = requestAnimationFrame(() => {
      frameRef.current = undefined;
      fn();
    });
  }, []);

  const handlePointerMove = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;

      scheduleFrame(() => {
        if (!containerRef.current) return;
        const clampedX = Math.max(0, Math.min(1, x));
        const clampedY = Math.max(0, Math.min(1, y));
        containerRef.current!.style.setProperty(
          "--magic-spotlight-x",
          `${(clampedX * 100).toFixed(2)}%`
        );
        containerRef.current!.style.setProperty(
          "--magic-spotlight-y",
          `${(clampedY * 100).toFixed(2)}%`
        );

        if (!reducedMotionRef.current && (enableTilt || enableMagnetism)) {
          const tiltX = enableTilt ? (0.5 - clampedY) * 16 : 0;
          const tiltY = enableTilt ? (clampedX - 0.5) * 18 : 0;
          const translateX = enableMagnetism ? (clampedX - 0.5) * 12 : 0;
          const translateY = enableMagnetism ? (clampedY - 0.5) * 12 : 0;
          containerRef.current!.style.transform = `perspective(1100px) rotateX(${tiltX.toFixed(
            2
          )}deg) rotateY(${tiltY.toFixed(2)}deg) translate3d(${translateX.toFixed(
            2
          )}px, ${translateY.toFixed(2)}px, 0)`;
        }
      });
    },
    [enableMagnetism, enableTilt, scheduleFrame]
  );

  const handlePointerLeave = useCallback(() => {
    setIsHovering(false);
    scheduleFrame(() => resetTransforms());
  }, [resetTransforms, scheduleFrame]);

  const handlePointerEnter = useCallback(() => {
    setIsHovering(true);
  }, []);

  const handlePointerDown = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      if (!clickEffect || !containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const y = ((event.clientY - rect.top) / rect.height) * 100;
      const id = Date.now() + x + y; // Use position for uniqueness instead of random
      const ripple = { id, x, y };
      setRipples((prev) => [...prev, ripple]);
      window.setTimeout(() => {
        setRipples((prev) => prev.filter((item) => item.id !== id));
      }, 700);
    },
    [clickEffect]
  );

  return (
    <div
      ref={containerRef}
      className={
        "group relative overflow-hidden rounded-3xl border border-white/10 bg-[radial-gradient(circle_at_top,rgba(120,75,255,0.48),rgba(10,12,34,0.9))] p-[1px] shadow-[0_26px_80px_rgba(11,9,35,0.55)] transition-transform duration-500 ease-out will-change-transform"
      }
      style={{
        boxShadow: isHovering
          ? `0 24px 80px rgba(${glowColor}, 0.32)`
          : "0 18px 45px rgba(8, 7, 25, 0.55)",
      }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerEnter={handlePointerEnter}
      onPointerDown={handlePointerDown}
    >
      {enableBorderGlow && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-px rounded-[inherit]"
          style={{
            background:
              "linear-gradient(120deg, rgba(20, 184, 166, 0.35), rgba(132, 0, 255, 0.45), rgba(148, 163, 255, 0.35))",
            opacity: isHovering ? 0.65 : 0.2,
            transition: "opacity 400ms ease, filter 400ms ease",
            filter: isHovering ? "brightness(1.1)" : "brightness(0.85)",
          }}
        />
      )}

      <div
        className={cx(
          "relative z-10 h-full w-full rounded-[inherit] bg-[rgba(8,11,28,0.82)] backdrop-blur-xl transition-opacity duration-500 ease-out",
          textAutoHide && isHovering ? "opacity-20" : "opacity-100",
          className
        )}
      >
        {enableSpotlight && (
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 transition-opacity duration-500"
            style={{
              background: `radial-gradient(circle at var(--magic-spotlight-x, 50%) var(--magic-spotlight-y, 50%), rgba(${glowColor}, 0.35) 0%, rgba(${glowColor}, 0.08) 30%, rgba(${glowColor}, 0) ${spotlightRadius}px)`
            }}
          />
        )}

        {enableStars && (
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            {stars.map((star) => (
              <span
                key={star.id}
                style={{
                  top: `${star.top}%`,
                  left: `${star.left}%`,
                  width: `${star.size}px`,
                  height: `${star.size}px`,
                  opacity: star.opacity,
                  animationDelay: `${star.delay}s`,
                  animationDuration: `${star.duration}s`,
                  background: `radial-gradient(circle, rgba(255,255,255,0.85) 0%, rgba(255,255,255,0) 70%)`,
                }}
                className="absolute origin-center animate-magic-twinkle rounded-full"
              />
            ))}
          </div>
        )}

        <div className="relative z-10 h-full w-full rounded-[inherit] border border-white/10 bg-[linear-gradient(135deg,rgba(129,80,255,0.25),rgba(22,78,217,0.18)_45%,rgba(9,13,38,0.65))] p-6 md:p-8">
          {children}
        </div>
      </div>

      {clickEffect && (
        <div className="pointer-events-none absolute inset-0">
          {ripples.map((ripple) => (
            <span
              key={ripple.id}
              style={{
                left: `${ripple.x}%`,
                top: `${ripple.y}%`,
                background: `radial-gradient(circle, rgba(${glowColor}, 0.45) 0%, rgba(${glowColor}, 0) 70%)`,
              }}
              className="absolute h-0 w-0 -translate-x-1/2 -translate-y-1/2 animate-magic-ripple rounded-full"
            />
          ))}
        </div>
      )}

      <style jsx>{`
        .animate-magic-twinkle {
          animation-name: magic-twinkle;
          animation-timing-function: ease-in-out;
          animation-iteration-count: infinite;
        }
        @keyframes magic-twinkle {
          0%, 100% {
            transform: scale(0.9);
            opacity: 0.4;
          }
          50% {
            transform: scale(1.4);
            opacity: 1;
          }
        }
        .animate-magic-ripple {
          animation: magic-ripple 0.7s ease-out forwards;
        }
        @keyframes magic-ripple {
          0% {
            width: 0;
            height: 0;
            opacity: 0.6;
          }
          60% {
            opacity: 0.4;
          }
          100% {
            width: 220%;
            height: 220%;
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
};

export default MagicBento;
