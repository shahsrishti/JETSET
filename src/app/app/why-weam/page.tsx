"use client";

import { motion } from "framer-motion";
import {
  XCircle,
  CheckCircle2,
  ArrowRight,
  Target,
  Lightbulb,
  TrendingUp,
  Brain,
} from "lucide-react";

const traditionalSteps = [
  { label: "Buy an AI tool", status: "negative" as const },
  { label: "Find use cases later", status: "negative" as const },
  { label: "Low adoption", status: "negative" as const },
  { label: "Poor ROI", status: "negative" as const },
  { label: "Employee resistance", status: "negative" as const },
];

const weamSteps = [
  { label: "Understand business", status: "positive" as const },
  { label: "Map workflows", status: "positive" as const },
  { label: "Identify repetitive work", status: "positive" as const },
  { label: "Prioritize opportunities", status: "positive" as const },
  { label: "Implement AI", status: "positive" as const },
  { label: "Measure ROI", status: "positive" as const },
  { label: "Continuously improve", status: "positive" as const },
];

const principles = [
  {
    icon: Lightbulb,
    title: "Business problems before AI",
    description:
      "We start by understanding the business, not the technology.",
  },
  {
    icon: Target,
    title: "Workflow optimization before automation",
    description:
      "Fix the process first, then apply AI where it adds value.",
  },
  {
    icon: TrendingUp,
    title: "Pilot before full rollout",
    description:
      "Prove value with a focused pilot before scaling across the organization.",
  },
  {
    icon: Brain,
    title: "Measure business outcomes continuously",
    description:
      "Track real business metrics, not just technical performance.",
  },
];

export default function WhyWeamPage() {
  return (
    <div className="p-6 md:p-8 max-w-5xl mx-auto space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h1 className="text-2xl font-bold text-foreground">
          Why WEAM&apos;s Approach Works
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Comparing traditional AI adoption with WEAM&apos;s consulting-driven
          approach
        </p>
      </motion.div>

      {/* Side by Side Comparison */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Traditional */}
        <motion.div
          initial={{ opacity: 0, x: -15 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-xl border border-border bg-card overflow-hidden"
        >
          <div className="px-5 py-4 border-b border-border bg-red-50/50">
            <div className="flex items-center gap-2">
              <XCircle className="h-5 w-5 text-red-600" />
              <h2 className="font-semibold text-foreground text-sm">
                Traditional AI Adoption
              </h2>
            </div>
          </div>
          <div className="px-5 py-4 space-y-3">
            {traditionalSteps.map((step, i) => (
              <div key={i}>
                <div className="flex items-center gap-3 rounded-lg border border-red-100 bg-red-50/30 px-4 py-2.5">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-red-100">
                    <XCircle className="h-3.5 w-3.5 text-red-600" />
                  </div>
                  <span className="text-sm text-foreground">{step.label}</span>
                </div>
                {i < traditionalSteps.length - 1 && (
                  <div className="flex justify-center py-1">
                    <ArrowRight className="h-4 w-4 text-red-300 rotate-90" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* WEAM Approach */}
        <motion.div
          initial={{ opacity: 0, x: 15 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-xl border border-border bg-card overflow-hidden"
        >
          <div className="px-5 py-4 border-b border-border bg-green-50/50">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-green-600" />
              <h2 className="font-semibold text-foreground text-sm">
                WEAM&apos;s Consulting Approach
              </h2>
            </div>
          </div>
          <div className="px-5 py-4 space-y-3">
            {weamSteps.map((step, i) => (
              <div key={i}>
                <div className="flex items-center gap-3 rounded-lg border border-green-100 bg-green-50/30 px-4 py-2.5">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-green-100">
                    <CheckCircle2 className="h-3.5 w-3.5 text-green-600" />
                  </div>
                  <span className="text-sm text-foreground">{step.label}</span>
                </div>
                {i < weamSteps.length - 1 && (
                  <div className="flex justify-center py-1">
                    <ArrowRight className="h-4 w-4 text-green-300 rotate-90" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Core Principles */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="rounded-xl border border-border bg-card"
      >
        <div className="px-5 py-4 border-b border-border">
          <h2 className="font-semibold text-foreground text-sm">
            Core Principles
          </h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            The foundation of every WEAM engagement
          </p>
        </div>
        <div className="grid sm:grid-cols-2 gap-0">
          {principles.map((principle, i) => (
            <div
              key={principle.title}
              className={`px-5 py-5 ${
                i < principles.length - (principles.length % 2 === 0 ? 2 : 1)
                  ? "border-b"
                  : ""
              } ${i % 2 === 0 ? "sm:border-r" : ""} border-border`}
            >
              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <principle.icon className="h-4.5 w-4.5" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground text-sm mb-0.5">
                    {principle.title}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {principle.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Key Insight */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="rounded-xl bg-gradient-to-br from-primary to-primary/80 p-6 text-center"
      >
        <p className="text-primary-foreground/90 text-sm max-w-xl mx-auto">
          <span className="font-semibold text-primary-foreground">
            The difference:
          </span>{" "}
          Traditional AI adoption starts with technology and searches for
          problems. WEAM starts with business problems and applies technology
          only where it creates measurable value.
        </p>
      </motion.div>
    </div>
  );
}
