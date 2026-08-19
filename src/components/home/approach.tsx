"use client";

import { useState, useEffect, useRef } from "react";
import { Container } from "@/components/ui/container";

const steps = [
  {
    phase: "01",
    label: "Understand the operation",
    subtitle: "Discovery & Operational Mechanics",
    description:
      "We learn how your business actually works before proposing solutions. We map the physical realities, human workflows, and business bottlenecks.",
    density: "SPARSE // DISCOVERY",
    matrixPattern: "opacity-30 [background-size:16px_16px]",
  },
  {
    phase: "02",
    label: "Design the system",
    subtitle: "Architecture & Structural Schemas",
    description:
      "Architecture, data models, interfaces, and state machines shaped directly around operational constraints — not generic templates.",
    density: "STRUCTURE // EMERGENCE",
    matrixPattern: "opacity-50 [background-size:10px_10px]",
  },
  {
    phase: "03",
    label: "Build the product",
    subtitle: "High-Craft Engineering",
    description:
      "Engineering that prioritizes durability, type-safety, resilience under offline or high-load conditions, and craft down to the millisecond.",
    density: "DENSE // PRODUCTION",
    matrixPattern: "opacity-75 [background-size:6px_6px]",
  },
  {
    phase: "04",
    label: "Stay for the hard parts",
    subtitle: "Operational Partnership",
    description:
      "We don't hand off a codebase and disappear. We monitor, optimize, and iterate alongside your daily production team as you scale.",
    density: "STABLE // CONTINUOUS",
    matrixPattern: "opacity-100 [background-size:4px_4px]",
  },
];

export function Approach() {
  const [activeStep, setActiveStep] = useState(0);
  const stepRefs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    stepRefs.current.forEach((el, index) => {
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveStep(index);
          }
        },
        { threshold: 0.6 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  return (
    <section className="py-[var(--space-section)] relative overflow-hidden">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column — Title & Evolving Density State */}
          <div className="lg:col-span-4 flex flex-col justify-between">
            <div>
              <p className="font-mono text-[var(--text-xs)] uppercase tracking-[0.1em] text-[var(--muted)] mb-4">
                Our approach
              </p>
              <h2 className="text-[var(--text-3xl)] font-medium tracking-[-0.025em] leading-[1.1]">
                Software built around your operation, not the other way around.
              </h2>
            </div>

            {/* Evolving Generative Density Indicator */}
            <div className="mt-12 hidden lg:block p-6 rounded-sm bg-[var(--surface)] border border-[var(--border)] transition-all duration-300 ease-[var(--ease-out)]">
              <div className="flex items-center justify-between font-mono text-[10px] text-[var(--muted)] mb-3">
                <span>PHASE // {steps[activeStep].phase}</span>
                <span className="font-medium text-[var(--foreground)]">{steps[activeStep].density}</span>
              </div>
              
              {/* Density Matrix Visualizer */}
              <div className="relative h-16 w-full rounded-sm bg-[var(--background)] border border-[var(--border-subtle)] overflow-hidden flex items-center justify-center">
                <div
                  className={`absolute inset-0 bg-[radial-gradient(var(--foreground)_1px,transparent_1px)] transition-all duration-400 ease-[var(--ease-out)] ${steps[activeStep].matrixPattern}`}
                />
                <span className="relative z-10 font-mono text-[11px] font-medium tracking-[0.05em]">
                  {steps[activeStep].subtitle}
                </span>
              </div>

              {/* Progress Bar Segments */}
              <div className="grid grid-cols-4 gap-1.5 mt-3">
                {steps.map((_, i) => (
                  <div
                    key={i}
                    className={`h-1 rounded-full transition-colors duration-200 ${
                      i <= activeStep ? "bg-[var(--foreground)]" : "bg-[var(--border)]"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right Column — Step List */}
          <div className="lg:col-span-7 lg:col-start-6">
            <ol className="flex flex-col">
              {steps.map((step, i) => {
                const isSelected = activeStep === i;
                return (
                  <li
                    key={step.label}
                    ref={(el) => { stepRefs.current[i] = el; }}
                    onClick={() => setActiveStep(i)}
                    className={`py-8 border-b border-[var(--border)] first:pt-0 last:border-b-0 cursor-pointer transition-opacity duration-200 ease-[var(--ease-out)] ${
                      isSelected ? "opacity-100" : "opacity-60 hover:opacity-90"
                    }`}
                  >
                    <div className="flex gap-6 items-start">
                      <span className={`font-mono text-[var(--text-xs)] mt-1 shrink-0 transition-colors duration-150 ${
                        isSelected ? "text-[var(--foreground)] font-bold" : "text-[var(--muted)]"
                      }`}>
                        {step.phase}
                      </span>
                      <div>
                        <p className="text-[var(--text-xl)] font-medium tracking-[-0.02em]">
                          {step.label}
                        </p>
                        <p className="mt-2 text-[var(--text-sm)] text-[var(--muted)] leading-[1.6]">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </Container>
    </section>
  );
}
