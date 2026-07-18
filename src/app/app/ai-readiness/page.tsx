"use client";

import { motion } from "framer-motion";
import { AlertTriangle, Target, ArrowRight } from "lucide-react";

const assessmentCards = [
  {
    title: "Knowledge Documentation",
    score: 82,
    description:
      "Operational documentation appears structured enough to support an AI knowledge assistant.",
    color: "text-blue-600",
    bg: "bg-blue-50",
    type: "score" as const,
  },
  {
    title: "Process Standardization",
    score: 76,
    description:
      "Rapid franchise growth increases the need for standardized workflows.",
    color: "text-indigo-600",
    bg: "bg-indigo-50",
    type: "score" as const,
  },
  {
    title: "Manual Repetitive Tasks",
    label: "High Opportunity",
    description:
      "Franchise onboarding, SOP retrieval and operational support are likely repetitive.",
    color: "text-amber-600",
    bg: "bg-amber-50",
    type: "label" as const,
  },
  {
    title: "Data Readiness",
    label: "Good",
    description:
      "Existing documentation appears sufficient for a pilot implementation.",
    color: "text-green-600",
    bg: "bg-green-50",
    type: "label" as const,
  },
];

const topOpportunities = [
  "SOP Search",
  "Franchise Onboarding",
  "Operational FAQ",
  "Knowledge Management",
];

function CircularProgress({ percentage }: { percentage: number }) {
  const circumference = 2 * Math.PI * 45;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className="relative h-32 w-32">
      <svg className="h-full w-full -rotate-90" viewBox="0 0 100 100">
        <circle
          cx="50"
          cy="50"
          r="45"
          fill="none"
          stroke="currentColor"
          strokeWidth="8"
          className="text-muted"
        />
        <motion.circle
          cx="50"
          cy="50"
          r="45"
          fill="none"
          stroke="currentColor"
          strokeWidth="8"
          strokeLinecap="round"
          className="text-primary"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-2xl font-bold text-foreground">{percentage}%</span>
        <span className="text-xs text-muted-foreground">Readiness</span>
      </div>
    </div>
  );
}

export default function AIReadinessPage() {
  return (
    <div className="p-6 md:p-8 max-w-5xl mx-auto space-y-8">
      {/* Disclaimer */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="rounded-xl border border-amber-200 bg-amber-50 p-4 flex items-start gap-3"
      >
        <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-medium text-amber-800">Disclaimer</p>
          <p className="text-xs text-amber-700 mt-0.5 leading-relaxed">
            This assessment is an evidence-based demonstration created from
            publicly available information. It illustrates how WEAM conducts an
            AI discovery engagement and should not be interpreted as verified
            operational data.
          </p>
        </div>
      </motion.div>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
      >
        <h1 className="text-2xl font-bold text-foreground">
          AI Readiness Assessment
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Evaluating Jetset&apos;s operational workflows for AI implementation
          suitability
        </p>
      </motion.div>

      {/* Assessment Cards */}
      <div className="grid md:grid-cols-2 gap-4">
        {assessmentCards.map((card, i) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 + i * 0.08 }}
            className="rounded-xl border border-border bg-card p-5"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <h3 className="font-semibold text-foreground text-sm mb-1">
                  {card.title}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {card.description}
                </p>
              </div>
              {card.type === "score" && (
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${card.bg} ${card.color}`}
                >
                  <span className="text-lg font-bold">{card.score}%</span>
                </div>
              )}
              {card.type === "label" && (
                <div
                  className={`flex h-12 shrink-0 items-center justify-center rounded-xl ${card.bg} ${card.color} px-3`}
                >
                  <span className="text-sm font-semibold">{card.label}</span>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Overall Readiness */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="rounded-xl border border-border bg-card p-6"
      >
        <div className="flex flex-col sm:flex-row items-center gap-8">
          <CircularProgress percentage={78} />
          <div className="flex-1 text-center sm:text-left">
            <h2 className="text-lg font-bold text-foreground mb-2">
              Overall Readiness
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              <span className="font-medium text-foreground">Recommendation:</span>{" "}
              Ready for a Pilot AI Implementation focused on Franchise
              Operations. The existing documentation structure and operational
              patterns indicate strong potential for an AI knowledge assistant.
            </p>
            <div className="inline-flex items-center gap-2 text-xs text-primary font-medium">
              <Target className="h-3.5 w-3.5" />
              Evidence-Based Inference
            </div>
          </div>
        </div>
      </motion.div>

      {/* Top Opportunities */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="rounded-xl border border-border bg-card p-6"
      >
        <h2 className="font-semibold text-foreground text-sm mb-4">
          Top Opportunities
        </h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {topOpportunities.map((opp, i) => (
            <div
              key={opp}
              className="flex items-center gap-3 rounded-lg border border-border bg-muted/30 px-4 py-3"
            >
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary text-xs font-bold">
                {i + 1}
              </div>
              <span className="text-sm text-foreground font-medium">{opp}</span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Next Step */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="rounded-xl border border-border bg-muted/30 p-5 flex items-center justify-between"
      >
        <div>
          <p className="text-sm font-medium text-foreground">
            Next step in the engagement
          </p>
          <p className="text-xs text-muted-foreground mt-0.5">
            Conduct Discovery Workshop with Operations leadership
          </p>
        </div>
        <ArrowRight className="h-5 w-5 text-primary shrink-0" />
      </motion.div>
    </div>
  );
}
