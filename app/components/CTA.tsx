"use client";

import { useState, FormEvent } from "react";
import ScrollReveal from "./ScrollReveal";

export default function CTA() {
  const [email, setEmail] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // Handle form submission
    console.log("Submitted email:", email);
    setEmail("");
  }

  return (
    <section id="cta" className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[var(--color-bg-dark)]" />
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background:
            "radial-gradient(ellipse at 30% 50%, #7c3aed 0%, transparent 50%), radial-gradient(ellipse at 70% 50%, #06b6d4 0%, transparent 50%)",
        }}
      />
      {/* Floating orbs */}
      <div className="absolute top-10 left-10 w-64 h-64 rounded-full bg-[var(--color-gradient-start)]/10 blur-3xl animate-pulse-glow" />
      <div
        className="absolute bottom-10 right-10 w-80 h-80 rounded-full bg-[var(--color-accent-secondary)]/10 blur-3xl animate-pulse-glow"
        style={{ animationDelay: "2s" }}
      />

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <ScrollReveal>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-6 tracking-tight">
            Ready to get started?
          </h2>
          <p className="mx-auto max-w-xl text-lg text-[var(--color-text-on-dark)]/60 mb-10">
            Join 10,000+ teams already using Pulse to make smarter, faster
            decisions. Free forever for small teams.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-[var(--color-border-dark)] bg-[var(--color-bg-dark-surface)] px-4 py-3.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] transition-all"
            />
            <button type="submit" className="w-full sm:w-auto gradient-btn rounded-lg px-8 py-3.5 text-[15px] font-medium text-white whitespace-nowrap transition-all active:scale-[0.98]">
              Get Started
            </button>
          </form>
          <p className="mt-4 text-xs text-white/30">
            No credit card required. Free 14-day trial on Pro.
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
