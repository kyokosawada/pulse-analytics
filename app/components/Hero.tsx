"use client";

import Image from "next/image";

const logos = ["Acme", "Globex", "Initech", "Hooli", "Pied Piper", "Aviato"];

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[var(--color-bg-dark)] pt-16">
      {/* Background effects */}
      <div className="absolute inset-0">
        {/* Mesh gradient */}
        <div
          className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full opacity-20 blur-[120px]"
          style={{
            background:
              "radial-gradient(circle, #7c3aed 0%, #4f46e5 40%, #06b6d4 80%, transparent 100%)",
          }}
        />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "radial-gradient(circle, #ffffff 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
        {/* Floating orbs */}
        <div className="absolute top-20 left-20 w-3 h-3 rounded-full bg-[var(--color-accent)] opacity-40 animate-float" />
        <div
          className="absolute top-40 right-32 w-2 h-2 rounded-full bg-[var(--color-accent-secondary)] opacity-30 animate-float"
          style={{ animationDelay: "2s" }}
        />
        <div
          className="absolute bottom-40 left-1/4 w-2 h-2 rounded-full bg-[var(--color-gradient-start)] opacity-30 animate-float"
          style={{ animationDelay: "4s" }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-20 sm:pt-28 lg:pt-32 pb-20">
        {/* Badge */}
        <div className="flex justify-center mb-8 animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full bg-[var(--color-accent)]/10 px-4 py-1.5 text-[13px] font-medium uppercase tracking-wider text-[var(--color-accent)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-success)] animate-pulse" />
            Now in Public Beta
          </span>
        </div>

        {/* Headline */}
        <h1
          className="text-center text-4xl sm:text-5xl lg:text-[64px] font-extrabold leading-[1.1] tracking-tight mb-6 animate-fade-up"
          style={{ animationDelay: "150ms" }}
        >
          <span className="gradient-text">Analytics That</span>
          <br />
          <span className="text-white">Move You Forward</span>
        </h1>

        {/* Subtitle */}
        <p
          className="mx-auto max-w-2xl text-center text-lg text-[var(--color-text-on-dark)]/60 leading-relaxed mb-10 animate-fade-up"
          style={{ animationDelay: "300ms" }}
        >
          The modern analytics platform for teams who ship fast. Real-time
          dashboards, powerful integrations, and insights that actually matter.
        </p>

        {/* CTAs */}
        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-fade-up"
          style={{ animationDelay: "450ms" }}
        >
          <a
            href="#cta"
            className="gradient-btn rounded-lg px-8 py-3.5 text-[15px] font-medium text-white transition-all active:scale-[0.98] w-full sm:w-auto text-center focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[var(--color-accent)]"
          >
            Start Free Trial
          </a>
          <a
            href="#product"
            className="flex items-center justify-center gap-2 rounded-lg border border-white/20 px-8 py-3.5 text-[15px] font-medium text-white transition-all hover:bg-white/5 active:scale-[0.98] w-full sm:w-auto focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[var(--color-accent)]"
          >
            <svg
              className="h-5 w-5"
              fill="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
            Watch Demo
          </a>
        </div>

        {/* Social proof */}
        <div
          className="text-center mb-12 animate-fade-up"
          style={{ animationDelay: "600ms" }}
        >
          <p className="text-sm text-[var(--color-text-on-dark)]/40 mb-6">
            Trusted by 10,000+ teams worldwide
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12">
            {logos.map((logo, i) => (
              <span
                key={logo}
                className="text-sm font-semibold tracking-wider text-white/20 uppercase transition-colors hover:text-white/40"
                style={{ animationDelay: `${700 + i * 100}ms` }}
              >
                {logo}
              </span>
            ))}
          </div>
        </div>

        {/* Hero image */}
        <div
          className="relative mx-auto max-w-4xl animate-fade-up"
          style={{ animationDelay: "750ms" }}
        >
          {/* Glow behind image */}
          <div className="absolute -inset-4 rounded-2xl bg-[var(--color-accent)]/20 blur-3xl" />
          <div className="relative rounded-xl border border-[var(--color-border-dark)] bg-[var(--color-bg-dark-surface)] p-2 shadow-2xl">
            {/* Browser chrome */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-[var(--color-border-dark)]">
              <div className="flex gap-1.5">
                <div className="h-3 w-3 rounded-full bg-red-500/60" />
                <div className="h-3 w-3 rounded-full bg-yellow-500/60" />
                <div className="h-3 w-3 rounded-full bg-green-500/60" />
              </div>
              <div className="flex-1 mx-4">
                <div className="h-6 rounded-md bg-[var(--color-bg-dark)] flex items-center px-3">
                  <span className="text-xs text-white/30">
                    app.pulse.io/dashboard
                  </span>
                </div>
              </div>
            </div>
            {/* Screenshot placeholder */}
            <div className="relative aspect-[16/9] overflow-hidden rounded-b-lg">
              <Image
                src="https://picsum.photos/seed/dashboard/1200/675"
                alt="Pulse Analytics Dashboard"
                fill
                className="object-cover"
                priority
              />
              {/* Overlay to make it look like a dashboard */}
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-bg-dark-surface)]/30 to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
