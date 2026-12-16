"use client";

import { useEffect, useRef } from "react";
import { animate, stagger } from "animejs";

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
}

export function ScrollReveal({ children, className = "" }: ScrollRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) return;

    const targets = el.querySelectorAll<HTMLElement>("[data-reveal-item]");
    if (targets.length === 0) return;

    targets.forEach((node) => {
      node.style.opacity = "0";
      node.style.transform = "translateY(20px)";
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animate(targets, {
              opacity: [0, 1],
              translateY: [20, 0],
              duration: 720,
              delay: stagger(80),
              ease: "outExpo",
            });
            observer.disconnect();
          }
        });
      },
      { threshold: 0.12 },
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}
