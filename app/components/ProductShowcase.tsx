import Image from "next/image";
import ScrollReveal from "./ScrollReveal";

const showcases = [
  {
    badge: "Analytics",
    title: "Understand your users like never before",
    description:
      "Dive deep into user behavior with powerful funnels, cohort analysis, and real-time event tracking. See exactly where users drop off and optimize every step of their journey.",
    bullets: [
      "Funnel analysis with automatic drop-off detection",
      "Cohort retention tracking over custom time windows",
      "Real-time event streaming and debugging",
    ],
    image: "https://picsum.photos/seed/analytics/800/500",
    imageAlt: "Analytics Dashboard",
  },
  {
    badge: "Dashboards",
    title: "Beautiful dashboards that tell a story",
    description:
      "Create stunning, shareable dashboards in minutes with our drag-and-drop builder. Choose from 50+ visualization types and customize every detail to match your brand.",
    bullets: [
      "50+ chart types from bar charts to sankey diagrams",
      "Real-time auto-refresh with configurable intervals",
      "Share via link or embed in your own products",
    ],
    image: "https://picsum.photos/seed/dashboards/800/500",
    imageAlt: "Dashboard Builder",
  },
  {
    badge: "Automation",
    title: "Automate reporting, focus on building",
    description:
      "Set up automated reports, alerts, and data pipelines that keep your team informed without lifting a finger. Spend less time reporting and more time shipping.",
    bullets: [
      "Scheduled email and Slack reports",
      "Anomaly detection with smart alerts",
      "Custom webhook integrations for any workflow",
    ],
    image: "https://picsum.photos/seed/automation/800/500",
    imageAlt: "Automation Workflows",
  },
];

export default function ProductShowcase() {
  return (
    <section
      id="product"
      className="py-24 bg-[var(--color-bg-secondary)]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-24">
        {showcases.map((item, i) => (
          <div
            key={item.badge}
            className={`flex flex-col gap-12 items-center ${
              i % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
            }`}
          >
            {/* Text */}
            <ScrollReveal
              className="flex-1"
              direction={i % 2 === 0 ? "left" : "right"}
            >
              <span className="inline-block rounded-full bg-[var(--color-accent)]/10 px-3 py-1 text-[13px] font-medium uppercase tracking-wider text-[var(--color-accent)] mb-4">
                {item.badge}
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--color-text-primary)] mb-4 leading-tight">
                {item.title}
              </h3>
              <p className="text-[var(--color-text-secondary)] leading-relaxed mb-6">
                {item.description}
              </p>
              <ul className="space-y-3">
                {item.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-3 text-[15px] text-[var(--color-text-secondary)]"
                  >
                    <svg
                      className="h-5 w-5 mt-0.5 shrink-0 text-[var(--color-success)]"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    {bullet}
                  </li>
                ))}
              </ul>
            </ScrollReveal>

            {/* Image */}
            <ScrollReveal
              className="flex-1 w-full"
              direction={i % 2 === 0 ? "right" : "left"}
              delay={200}
            >
              <div className="relative rounded-xl border border-[var(--color-border-default)] bg-white p-2 shadow-xl">
                <div className="relative aspect-[16/10] overflow-hidden rounded-lg">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </ScrollReveal>
          </div>
        ))}
      </div>
    </section>
  );
}
