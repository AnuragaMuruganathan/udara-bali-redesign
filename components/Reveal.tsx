"use client";

import { ReactNode, useEffect, useRef } from "react";

type RevealProps = {
  id: string;
  className: string;
  children: ReactNode;
};

export default function Reveal({ id, className, children }: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = ref.current;
    if (!section || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const items = Array.from(section.querySelectorAll<HTMLElement>("[data-reveal]"));
    items.forEach((item) => item.setAttribute("data-motion", "pending"));
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        items.forEach((item) => item.setAttribute("data-motion", "visible"));
        observer.disconnect();
      },
      { threshold: 0.12 },
    );
    observer.observe(section);
    return () => {
      observer.disconnect();
      items.forEach((item) => item.removeAttribute("data-motion"));
    };
  }, []);

  return (
    <section ref={ref} id={id} className={className} tabIndex={-1}>
      {children}
    </section>
  );
}
