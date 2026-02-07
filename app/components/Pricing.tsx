"use client";

import { useState } from "react";
import ScrollReveal from "./ScrollReveal";

const plans = [
  {
    name: "Free",
    priceMonthly: 0,
    priceYearly: 0,
    description: "Perfect for side projects and trying things out.",
    features: [
      { text: "Up to 1,000 events/mo", included: true },
      { text: "3 dashboards", included: true },
      { text: "7-day data retention", included: true },
      { text: "Community support", included: true },
      { text: "Custom pipelines", included: false },
      { text: "Team collaboration", included: false },
    ],
    cta: "Get Started Free",
    popular: false,
  },
  {
    name: "Pro",
    priceMonthly: 29,
    priceYearly: 24,
    description: "For growing teams who need powerful analytics.",
    features: [
      { text: "Up to 1M events/mo", included: true },
      { text: "Unlimited dashboards", included: true },
      { text: "12-month data retention", included: true },
      { text: "Priority support", included: true },
      { text: "Custom pipelines", included: true },
      { text: "Team collaboration", included: true },
    ],
    cta: "Start Free Trial",
    popular: true,
  },
  {
    name: "Enterprise",
    priceMonthly: null,
    priceYearly: null,
    description: "For large organizations with complex requirements.",
    features: [
      { text: "Unlimited events", included: true },
      { text: "Unlimited everything", included: true },
      { text: "Unlimited data retention", included: true },
      { text: "Dedicated support + SLA", included: true },
      { text: "Custom integrations", included: true },
      { text: "SSO, RBAC, audit logs", included: true },
    ],
    cta: "Contact Sales",
    popular: false,
  },
];

export default function Pricing() {
  const [yearly, setYearly] = useState(false);

  return (
    <section id="pricing" className="py-24 bg-[var(--color-bg-secondary)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-bold tracking-tight text-[var(--color-text-primary)] mb-4">
            Simple, transparent pricing
          </h2>
          <p className="mx-auto max-w-xl text-lg text-[var(--color-text-secondary)]">
            No hidden fees. Cancel anytime. Start free, upgrade when you&apos;re
            ready.
          </p>
        </ScrollReveal>

        {/* Toggle */}
        <ScrollReveal className="flex items-center justify-center gap-3 mb-16" delay={100}>
          <span
            className={`text-sm font-medium ${
              !yearly
                ? "text-[var(--color-text-primary)]"
                : "text-[var(--color-text-secondary)]"
            }`}
          >
            Monthly
          </span>
          <button
            onClick={() => setYearly(!yearly)}
            className={`relative h-6 w-11 rounded-full transition-colors ${
              yearly ? "bg-[var(--color-accent)]" : "bg-[var(--color-text-secondary)]/30"
            }`}
            aria-label="Toggle yearly pricing"
          >
            <span
              className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${
                yearly ? "translate-x-5" : "translate-x-0"
              }`}
            />
          </button>
          <span
            className={`text-sm font-medium ${
              yearly
                ? "text-[var(--color-text-primary)]"
                : "text-[var(--color-text-secondary)]"
            }`}
          >
            Yearly
          </span>
          {yearly && (
            <span className="rounded-full bg-[var(--color-success)]/10 px-2.5 py-0.5 text-xs font-medium text-[var(--color-success)]">
              Save 17%
            </span>
          )}
        </ScrollReveal>

        {/* Plans */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <ScrollReveal key={plan.name} delay={i * 150}>
              <div
                className={`relative rounded-2xl p-8 h-full flex flex-col transition-all duration-200 hover:shadow-xl ${
                  plan.popular
                    ? "gradient-border shadow-lg scale-[1.02] md:scale-105"
                    : "border border-[var(--color-border-default)] bg-white"
                }`}
              >
                {plan.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full gradient-btn px-4 py-1 text-xs font-medium text-white">
                    Most Popular
                  </span>
                )}

                <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-2">
                  {plan.name}
                </h3>

                {/* Price */}
                <div className="mb-4">
                  {plan.priceMonthly !== null ? (
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-extrabold text-[var(--color-text-primary)]">
                        ${yearly ? plan.priceYearly : plan.priceMonthly}
                      </span>
                      <span className="text-[var(--color-text-secondary)] text-sm">
                        /mo
                      </span>
                    </div>
                  ) : (
                    <div className="text-4xl font-extrabold text-[var(--color-text-primary)]">
                      Custom
                    </div>
                  )}
                </div>

                <p className="text-sm text-[var(--color-text-secondary)] mb-6">
                  {plan.description}
                </p>

                {/* Features */}
                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((f) => (
                    <li key={f.text} className="flex items-center gap-2.5">
                      {f.included ? (
                        <svg
                          className="h-4 w-4 shrink-0 text-[var(--color-success)]"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2.5}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      ) : (
                        <svg
                          className="h-4 w-4 shrink-0 text-[var(--color-text-secondary)]/30"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M6 18L18 6M6 6l12 12"
                          />
                        </svg>
                      )}
                      <span
                        className={`text-sm ${
                          f.included
                            ? "text-[var(--color-text-primary)]"
                            : "text-[var(--color-text-secondary)]/50"
                        }`}
                      >
                        {f.text}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <a
                  href="#cta"
                  className={`block w-full rounded-lg py-3 text-center text-[15px] font-medium transition-all active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[var(--color-accent)] ${
                    plan.popular
                      ? "gradient-btn text-white"
                      : "border border-[var(--color-border-default)] text-[var(--color-text-primary)] hover:bg-[var(--color-bg-secondary)]"
                  }`}
                >
                  {plan.cta}
                </a>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
