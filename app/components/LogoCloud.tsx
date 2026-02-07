import ScrollReveal from "./ScrollReveal";

const logos = [
  { name: "Acme Corp", initials: "AC" },
  { name: "Globex", initials: "GX" },
  { name: "Initech", initials: "IT" },
  { name: "Hooli", initials: "HL" },
  { name: "Pied Piper", initials: "PP" },
  { name: "Aviato", initials: "AV" },
];

export default function LogoCloud() {
  return (
    <section className="bg-[var(--color-bg-secondary)] py-16 border-y border-[var(--color-border-default)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <p className="text-center text-sm font-medium uppercase tracking-wider text-[var(--color-text-secondary)] mb-8">
            Trusted by teams at
          </p>
        </ScrollReveal>
        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
          {logos.map((logo, i) => (
            <ScrollReveal key={logo.name} delay={i * 100}>
              <div className="flex items-center gap-2 group cursor-default">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--color-text-secondary)]/10 transition-colors group-hover:bg-[var(--color-accent)]/10">
                  <span className="text-sm font-bold text-[var(--color-text-secondary)]/50 transition-colors group-hover:text-[var(--color-accent)]">
                    {logo.initials}
                  </span>
                </div>
                <span className="text-sm font-semibold text-[var(--color-text-secondary)]/40 transition-colors group-hover:text-[var(--color-text-secondary)]">
                  {logo.name}
                </span>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
