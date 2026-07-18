"use client";

import { motion } from "framer-motion";
import {
  Building2,
  Target,
  AlertTriangle,
  Brain,
  TrendingUp,
  Clock,
  FileText,
  BookOpen,
  BarChart3,
  ArrowRight,
  CheckCircle2,
  Zap,
} from "lucide-react";

const companyOverview = [
  "Premium boutique reformer Pilates franchise",
  "Rapid franchise expansion across the United States",
  "Community-focused customer experience with premium instructors",
  "Operational consistency is critical to brand integrity",
];

const observations = [
  "Rapid expansion increases operational complexity",
  "Franchise operations require standardized workflows",
  "Knowledge must be accessible across every location",
  "Leadership investment indicates operational scalability is a priority",
];

const opportunities = [
  {
    title: "AI Knowledge Assistant",
    impact: "Instant answers to routine operational questions",
    icon: Brain,
  },
  {
    title: "Franchise Onboarding Automation",
    impact: "Streamlined new owner onboarding experience",
    icon: FileText,
  },
  {
    title: "Operational Insights Dashboard",
    impact: "Data-driven visibility into operational patterns",
    icon: BarChart3,
  },
];

const kpiCards = [
  {
    icon: Clock,
    label: "Lower Response Times",
    value: "< 10s",
    description: "From 24 hours to instant",
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    icon: TrendingUp,
    label: "Reduced Repetitive Work",
    value: "60%",
    description: "Fewer support requests",
    color: "text-green-600",
    bg: "bg-green-50",
  },
  {
    icon: BookOpen,
    label: "Improved Documentation Access",
    value: "24/7",
    description: "Always available",
    color: "text-purple-600",
    bg: "bg-purple-50",
  },
  {
    icon: CheckCircle2,
    label: "Higher Operational Consistency",
    value: "100%",
    description: "Same answer every time",
    color: "text-indigo-600",
    bg: "bg-indigo-50",
  },
  {
    icon: Zap,
    label: "Better Scalability",
    value: "∞",
    description: "Grows with franchise network",
    color: "text-amber-600",
    bg: "bg-amber-50",
  },
];

export default function ExecutiveSummaryPage() {
  return (
    <div className="p-6 md:p-8 max-w-4xl mx-auto space-y-8">
      {/* Title Block */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="text-center pb-6 border-b border-border"
      >
        <h1 className="text-3xl font-bold text-foreground">Executive Summary</h1>
        <div className="mt-4 space-y-1">
          <p className="text-sm text-muted-foreground">
            Prepared for:{" "}
            <span className="font-semibold text-foreground">
              JETSET Pilates
            </span>
          </p>
          <p className="text-sm text-muted-foreground">
            Prepared by:{" "}
            <span className="font-semibold text-foreground">WEAM</span>
          </p>
        </div>
      </motion.div>

      {/* Company Overview */}
      <motion.section
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="rounded-xl border border-border bg-card p-6"
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <Building2 className="h-5 w-5" />
          </div>
          <h2 className="font-semibold text-foreground">Company Overview</h2>
        </div>
        <ul className="space-y-2">
          {companyOverview.map((item, i) => (
            <li key={i} className="flex items-start gap-2.5">
              <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
              <span className="text-sm text-muted-foreground">{item}</span>
            </li>
          ))}
        </ul>
      </motion.section>

      {/* Business Goal */}
      <motion.section
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="rounded-xl border border-border bg-card p-6"
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50 text-green-600">
            <Target className="h-5 w-5" />
          </div>
          <h2 className="font-semibold text-foreground">Business Goal</h2>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Help Jetset continue scaling its franchise network while maintaining
          operational consistency and reducing repetitive administrative work.
        </p>
      </motion.section>

      {/* Evidence-Based Observations */}
      <motion.section
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="rounded-xl border border-border bg-card overflow-hidden"
      >
        <div className="px-6 py-4 border-b border-border bg-muted/30 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
              <AlertTriangle className="h-5 w-5" />
            </div>
            <h2 className="font-semibold text-foreground">
              Evidence-Based Business Observations
            </h2>
          </div>
        </div>
        <div className="px-6 py-4">
          <ul className="space-y-2.5 mb-4">
            {observations.map((item, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <div className="h-1.5 w-1.5 rounded-full bg-primary shrink-0 mt-2" />
                <span className="text-sm text-muted-foreground">{item}</span>
              </li>
            ))}
          </ul>
          <p className="text-xs text-amber-700 bg-amber-50 rounded-lg px-3 py-2 border border-amber-200">
            Clearly labeled as Evidence-Based Observations, NOT verified
            internal operational issues.
          </p>
        </div>
      </motion.section>

      {/* Potential AI Opportunities */}
      <motion.section
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        className="rounded-xl border border-border bg-card p-6"
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
            <Brain className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-semibold text-foreground">
              Potential AI Opportunities
            </h2>
            <p className="text-xs text-muted-foreground">Top 3</p>
          </div>
        </div>
        <div className="space-y-3">
          {opportunities.map((opp) => (
            <div
              key={opp.title}
              className="flex items-center gap-4 rounded-lg border border-border bg-muted/30 px-4 py-3"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <opp.icon className="h-4 w-4" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">
                  {opp.title}
                </p>
                <p className="text-xs text-muted-foreground">{opp.impact}</p>
              </div>
              <span className="text-xs font-medium text-primary">
                Expected Impact
              </span>
            </div>
          ))}
        </div>
      </motion.section>

      {/* Expected Business Outcomes */}
      <motion.section
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="rounded-xl border border-border bg-card p-6"
      >
        <div className="flex items-center gap-3 mb-5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
            <TrendingUp className="h-5 w-5" />
          </div>
          <h2 className="font-semibold text-foreground">
            Expected Business Outcomes
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {kpiCards.map((kpi, i) => (
            <motion.div
              key={kpi.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 + i * 0.05 }}
              className="rounded-lg border border-border bg-muted/30 p-4"
            >
              <div className="flex items-center gap-2 mb-2">
                <div
                  className={`flex h-7 w-7 items-center justify-center rounded-lg ${kpi.bg} ${kpi.color}`}
                >
                  <kpi.icon className="h-3.5 w-3.5" />
                </div>
                <span className="text-xs text-muted-foreground">
                  {kpi.label}
                </span>
              </div>
              <p className="text-xl font-bold text-foreground">{kpi.value}</p>
              <p className="text-xs text-muted-foreground mt-0.5">
                {kpi.description}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Recommended Next Step */}
      <motion.section
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="rounded-xl border border-border bg-card p-6"
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <ArrowRight className="h-5 w-5" />
          </div>
          <h2 className="font-semibold text-foreground">
            Recommended Next Step
          </h2>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed mb-4">
          Conduct a 60-minute Discovery Workshop with Franchise Operations
          leadership to validate workflow assumptions, identify operational
          bottlenecks, and prioritize a pilot AI implementation.
        </p>
        <div className="rounded-xl bg-gradient-to-br from-primary to-primary/80 p-6 text-center">
          <p className="text-primary-foreground/90 text-sm max-w-lg mx-auto">
            <span className="font-semibold text-primary-foreground">
              &ldquo;Start with one high-impact workflow, measure the results,
              then scale AI based on proven business value.&rdquo;
            </span>
          </p>
        </div>
      </motion.section>
    </div>
  );
}
