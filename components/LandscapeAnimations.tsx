"use client";

import { useEffect, useState } from "react";

type Star = {
  id: number;
  left: string;
  top: string;
  size: string;
  duration: string;
  delay: string;
  hasGlow: boolean;
};

const SHOOTING_STARS = [
  { top: "8%", left: "8%", duration: "9s", delay: "0s" },
  { top: "15%", left: "22%", duration: "11s", delay: "4s" },
  { top: "5%", left: "15%", duration: "14s", delay: "8s" },
] as const;

export function LandscapeAnimations() {
  const [stars, setStars] = useState<Star[]>([]);

  useEffect(() => {
    const generated: Star[] = Array.from({ length: 100 }, (_, i) => {
      const sizeRoll = Math.random();
      const size =
        sizeRoll < 0.5
          ? "2px"
          : sizeRoll < 0.8
            ? "3px"
            : sizeRoll < 0.95
              ? "4px"
              : "5px";

      return {
        id: i,
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 28}%`,
        size,
        duration: `${1.2 + Math.random() * 1.8}s`,
        delay: `${Math.random() * 4}s`,
        hasGlow: Math.random() < 0.25,
      };
    });
    setStars(generated);
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {stars.map((star) => (
        <span
          key={star.id}
          className="animate-landscape-twinkle absolute rounded-full bg-white will-change-[opacity]"
          style={{
            left: star.left,
            top: star.top,
            width: star.size,
            height: star.size,
            animationDuration: star.duration,
            animationDelay: star.delay,
            boxShadow: star.hasGlow
              ? "0 0 4px rgba(255, 255, 255, 0.8)"
              : undefined,
          }}
        />
      ))}

      {SHOOTING_STARS.map((shootingStar, index) => (
        <span
          key={`shooting-${index}`}
          className="animate-landscape-shooting-star absolute will-change-transform"
          style={{
            left: shootingStar.left,
            top: shootingStar.top,
            width: "80px",
            height: "2px",
            opacity: 0,
            background:
              "linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.9) 60%, rgba(255, 255, 255, 1) 100%)",
            boxShadow: "0 0 8px rgba(255, 255, 255, 0.6)",
            animationDuration: shootingStar.duration,
            animationDelay: shootingStar.delay,
            animationFillMode: "backwards",
          }}
        />
      ))}
    </div>
  );
}
