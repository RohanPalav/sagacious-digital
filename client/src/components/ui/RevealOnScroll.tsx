"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

interface RevealOnScrollProps {
  children: ReactNode;
  direction?: "up" | "left" | "right";
  delay?: number;
  className?: string;
}

const INITIAL_DIRECTIONS = {
  up: "translate-y-10",
  left: "-translate-x-12",
  right: "translate-x-12",
};

export default function RevealOnScroll({
  children,
  direction = "up",
  delay = 0,
  className = "",
}: RevealOnScrollProps) {
  const elementRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = elementRef.current;

    if (!element) {
      return;
    }

    // Respect reduced-motion preferences.
    // CSS handles visibility for users who prefer reduced motion.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px",
      },
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={elementRef}
      style={{
        transitionDelay: `${delay}ms`,
      }}
      className={`
        transition-[opacity,transform]
        duration-700
        ease-out
        motion-reduce:transition-none
        motion-reduce:transform-none
        motion-reduce:opacity-100
        ${
          isVisible
            ? "translate-x-0 translate-y-0 opacity-100"
            : `${INITIAL_DIRECTIONS[direction]} opacity-0`
        }
        ${className}
      `}
    >
      {children}
    </div>
  );
}
