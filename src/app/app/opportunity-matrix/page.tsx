"use client";

import { motion } from "framer-motion";
import { Target, ArrowRight, AlertTriangle } from "lucide-react";

const opportunities = [
  {
    workflow: "Franchise Onboarding",
    impact: "High",
    complexity: "Medium",
    priority: 5,
    timeSaved: "12 Hours",
  },
  {
    workflow: "Operational FAQ",
    impact: "High",
    complexity: "Low",
    priority: 5,
    timeSaved: "10 Hours",
  },
  {
    workflow: "SOP Search",
    impact: "High",
    complexity: "Low",
    priority: 5,
    timeSaved: "8 Hours",
  },
  {
    workflow: "Studio Launch Checklist",
    impact: "Medium",
    complexity: "Medium",
    priority: 4,
    timeSaved: "5 Hours",
  },
  {
    workflow: "Equipment Requests",
    impact: "Medium",
    complexity: "Low",
    priority: 3,
    timeSaved: "3 Hours",
  },
  {
    workflow: "Instructor Documentation",
    impact: "Medium",
    complexity: "Medium",
    priority: 3,
    timeSaved: "4 Hours",
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <span
          key={i}
          className={`text-sm ${
            i < count ? "text-primary" : "text-muted-foreground/30"
          }`}
        >
          ★
        </span>
      ))}
    </div>
  );
}

function ImpactBadge({ impact }: { impact: string }) {
  const colors: Record<string, string> = {
    High: "bg-green-50 text-green-700",
    Medium: "bg-amber-50 text-amber-700",
    Low: "bg-gray-50 text-gray-700",
  };
  return (
    <span
      className={`text-xs px-2 py-0.5 rounded-full font-medium ${
        colors[impact] || colors.Low
      }`}
    >
      {impact}
    </span>
  );
}

export default function OpportunityMatrixPage() {
  return (
    <div className="p-6 md:p-8 max-w-5xl mx-auto space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h1 className="text-2xl font-bold text-foreground">
          AI Opportunity Priority Matrix
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Prioritized AI opportunities ranked by business impact and
          implementation complexity
        </p>
      </motion.div>

      {/* Disclaimer */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="rounded-xl border border-amber-200 bg-amber-50 p-3 flex items-start gap-2"
      >
        <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
        <p className="text-xs text-amber-700 leading-relaxed">
          All assessments below are Evidence-Based Inferences, not verified
          internal operational data. Estimates are based on industry benchmarks
          for similar franchise operations.
        </p>
      </motion.div>

      {/* Table */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="rounded-xl border border-border bg-card overflow-hidden"
      >
        {/* Desktop Table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-muted/30">
                <th className="text-left px-5 py-3 text-xs font-semibold text-foreground">
                  Workflow
                </th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-foreground">
                  Business Impact
                </th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-foreground">
                  Implementation Complexity
                </th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-foreground">
                  Priority
                </th>
                <th className="text-right px-5 py-3 text-xs font-semibold text-foreground">
                  Est. Weekly Time Saved
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {opportunities.map((opp, i) => (
                <motion.tr
                  key={opp.workflow}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + i * 0.05 }}
                  className="hover:bg-muted/30 transition-colors"
                >
                  <td className="px-5 py-3.5">
                    <span className="text-sm font-medium text-foreground">
                      {opp.workflow}
                    </span>
                  </td>
                  <td className="px-5 py-3.5">
                    <ImpactBadge impact={opp.impact} />
                  </td>
                  <td className="px-5 py-3.5">
                    <ImpactBadge impact={opp.complexity} />
                  </td>
                  <td className="px-5 py-3.5">
                    <Stars count={opp.priority} />
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <span className="text-sm font-medium text-primary">
                      {opp.timeSaved}
                    </span>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="md:hidden divide-y divide-border">
          {opportunities.map((opp, i) => (
            <motion.div
              key={opp.workflow}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.05 }}
              className="p-4 space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-foreground">
                  {opp.workflow}
                </span>
                <span className="text-sm font-medium text-primary">
                  {opp.timeSaved}/wk
                </span>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                <ImpactBadge impact={opp.impact} />
                <ImpactBadge impact={opp.complexity} />
                <Stars count={opp.priority} />
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Recommended Pilot */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="rounded-xl border border-primary/20 bg-primary/5 p-6"
      >
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Target className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-semibold text-foreground mb-1">
              Recommended Pilot
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Deploy an AI Knowledge Assistant for Franchise Operations before
              expanding AI into additional workflows. This pilot addresses the
              top 3 highest-impact, lowest-complexity opportunities
              simultaneously.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Next Step */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="rounded-xl border border-border bg-muted/30 p-5 flex items-center justify-between"
      >
        <div>
          <p className="text-sm font-medium text-foreground">
            Next step in the engagement
          </p>
          <p className="text-xs text-muted-foreground mt-0.5">
            Define Implementation Roadmap and begin Phase 1
          </p>
        </div>
        <ArrowRight className="h-5 w-5 text-primary shrink-0" />
      </motion.div>
    </div>
  );
}
