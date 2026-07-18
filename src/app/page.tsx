"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Zap,
  Clock,
  TrendingUp,
  CheckCircle2,
  AlertTriangle,
  Brain,
  BarChart3,
} from "lucide-react";

const challenges = [
  {
    icon: AlertTriangle,
    title: "Current Challenge",
    description:
      "Rapid franchise expansion creates increasing operational complexity. Every new studio multiplies repetitive work for the Franchise Operations team.",
  },
  {
    icon: Clock,
    title: "Business Impact",
    description:
      "Operations teams spend hours answering repetitive questions instead of focusing on strategic growth initiatives that drive franchise value.",
  },
  {
    icon: Brain,
    title: "Our Solution",
    description:
      "An AI-powered Operations Knowledge Assistant that instantly answers franchise operational questions and escalates edge cases to the right team.",
  },
  {
    icon: TrendingUp,
    title: "Expected Outcomes",
    description:
      "Reduce repetitive support requests by 60%. Improve response time to under 10 seconds. Maintain operational consistency across all locations.",
  },
];

const benefits = [
  "Reduce repetitive support requests",
  "Improve response time dramatically",
  "Maintain operational consistency",
  "Support franchise growth at scale",
];

const stats = [
  { value: "28+", label: "SOPs Indexed" },
  { value: "7", label: "Categories" },
  { value: "<1s", label: "Response Time" },
  { value: "95%", label: "Accuracy Target" },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Zap className="h-4 w-4" />
            </div>
            <span className="font-semibold text-foreground">
              Jetset <span className="text-primary">Operations AI</span>
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs text-muted-foreground hidden sm:inline">
              Presented by WEAM
            </span>
            <div className="h-4 w-px bg-border hidden sm:block" />
            <Link
              href="/app/dashboard"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              Start Demo
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/5" />
        <div className="max-w-6xl mx-auto px-6 py-20 md:py-28 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary mb-6">
              <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
              Internal Prototype — Franchise Operations
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground tracking-tight leading-tight">
              Jetset Operations
              <br />
              <span className="text-primary">AI Assistant</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-2xl">
              As Jetset Pilates expands through franchising, every new studio
              increases repetitive operational work. This prototype demonstrates
              how AI-powered knowledge management can streamline franchise
              operations while keeping your team focused on strategic growth.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/app/dashboard"
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
              >
                Start Demo
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/app/about"
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-6 py-3 text-sm font-medium text-foreground hover:bg-muted transition-colors"
              >
                Learn More
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-border bg-muted/30">
        <div className="max-w-6xl mx-auto px-6 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl font-bold text-primary">{stat.value}</div>
                <div className="text-sm text-muted-foreground mt-1">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Challenge / Impact / Solution / Outcomes */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-center mb-12"
        >
          <h2 className="text-2xl md:text-3xl font-bold text-foreground">
            Why This Matters
          </h2>
          <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
            Understanding the business problem before implementing the solution
          </p>
        </motion.div>
        <div className="grid md:grid-cols-2 gap-6">
          {challenges.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + i * 0.1 }}
              className="rounded-xl border border-border bg-card p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary mb-4">
                <item.icon className="h-5 w-5" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Benefits */}
      <section className="border-y border-border bg-muted/30">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                Expected Business Outcomes
              </h2>
              <p className="text-muted-foreground mb-6">
                This prototype demonstrates how operational workflows can be
                streamlined using AI, keeping the Operations Team focused on
                strategic work rather than answering repetitive questions.
              </p>
              <div className="space-y-3">
                {benefits.map((benefit) => (
                  <div key={benefit} className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                    <span className="text-sm text-foreground">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-xl border border-border bg-card p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <BarChart3 className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Impact Summary</p>
                  <p className="text-xs text-muted-foreground">
                    Estimated improvements
                  </p>
                </div>
              </div>
              <div className="space-y-4">
                {[
                  { label: "Support Requests", from: "100%", to: "40%", reduction: true },
                  { label: "Response Time", from: "24 hours", to: "< 10 seconds", reduction: true },
                  { label: "Ops Team Capacity", from: "Reactive", to: "Strategic", reduction: false },
                ].map((item) => (
                  <div key={item.label}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-foreground font-medium">
                        {item.label}
                      </span>
                      <span className="text-primary font-medium">
                        {item.from} → {item.to}
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                      <div
                        className="h-full rounded-full bg-primary"
                        style={{ width: item.reduction ? "40%" : "90%" }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
          className="rounded-2xl bg-gradient-to-br from-primary to-primary/80 p-8 md:p-12 text-center"
        >
          <h2 className="text-2xl md:text-3xl font-bold text-primary-foreground mb-3">
            Ready to Explore?
          </h2>
          <p className="text-primary-foreground/80 mb-6 max-w-lg mx-auto">
            See how the Operations AI Assistant handles real franchise
            operational questions and scales knowledge across locations.
          </p>
          <Link
            href="/app/dashboard"
            className="inline-flex items-center gap-2 rounded-lg bg-white text-primary px-6 py-3 text-sm font-medium hover:bg-white/90 transition-colors"
          >
            Start Demo
            <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/30">
        <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded bg-primary/10 text-primary">
              <Zap className="h-3 w-3" />
            </div>
            <span className="text-sm font-medium">
              Jetset Operations AI
            </span>
          </div>
          <p className="text-xs text-muted-foreground">
            Consulting prototype by WEAM — Demonstrating AI-powered operational
            efficiency
          </p>
        </div>
      </footer>
    </div>
  );
}
