import ScrollReveal from "./ScrollReveal";

const testimonials = [
  {
    quote:
      "Pulse completely transformed how we make decisions. We went from gut feelings to data-driven strategies in a week.",
    author: "Sarah Chen",
    role: "VP of Product",
    company: "TechFlow",
    featured: false,
  },
  {
    quote:
      "The real-time dashboards are incredible. Our engineering team catches issues before users even notice. It's like having a superpower.",
    author: "Marcus Johnson",
    role: "CTO",
    company: "Stackwise",
    featured: true,
  },
  {
    quote:
      "We evaluated 8 analytics platforms. Pulse won on simplicity, speed, and price. Setup took 15 minutes, not 15 days.",
    author: "Emily Rodriguez",
    role: "Head of Growth",
    company: "Launchpad",
    featured: false,
  },
  {
    quote:
      "Finally, an analytics tool that non-technical team members actually use. Our marketing team lives in Pulse now.",
    author: "David Kim",
    role: "CMO",
    company: "BrightPath",
    featured: false,
  },
  {
    quote:
      "The AI insights feature alone saved us $200K by flagging a conversion drop we would have missed. Incredible ROI.",
    author: "Lisa Wang",
    role: "CEO",
    company: "Nexus AI",
    featured: false,
  },
  {
    quote:
      "Best-in-class API documentation and integration support. We had our custom pipeline running in under an hour.",
    author: "James O'Brien",
    role: "Lead Engineer",
    company: "DataSync",
    featured: false,
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-[var(--color-bg-primary)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-bold tracking-tight text-[var(--color-text-primary)] mb-4">
            Loved by developers and teams
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-[var(--color-text-secondary)]">
            Join thousands of teams using Pulse to power their decisions.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <ScrollReveal key={t.author} delay={i * 100}>
              <div
                className={`rounded-xl p-6 h-full flex flex-col transition-all duration-200 hover:shadow-lg hover:-translate-y-1 ${
                  t.featured
                    ? "gradient-border border-0 shadow-md"
                    : "border border-[var(--color-border-default)] bg-white"
                }`}
              >
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <svg
                      key={j}
                      className="h-4 w-4 text-yellow-400"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>

                {/* Quote */}
                <p className="text-[15px] text-[var(--color-text-primary)] leading-relaxed flex-1 mb-6">
                  &ldquo;{t.quote}&rdquo;
                </p>

                {/* Author */}
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[var(--color-gradient-start)] to-[var(--color-accent)] text-white text-sm font-bold">
                    {t.author
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[var(--color-text-primary)]">
                      {t.author}
                    </p>
                    <p className="text-xs text-[var(--color-text-secondary)]">
                      {t.role}, {t.company}
                    </p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
