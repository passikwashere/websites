"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function Reveal({ children, className = "", delay }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useScrollReveal<HTMLDivElement>(delay);
  return (
    <div ref={ref} className={`reveal ${className}`}>
      {children}
    </div>
  );
}
