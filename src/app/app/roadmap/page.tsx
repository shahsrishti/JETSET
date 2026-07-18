"use client";

import { motion } from "framer-motion";
import {
  Search,
  GitBranch,
  BookOpen,
  Rocket,
  Settings,
  TrendingUp,
  CheckCircle2,
  Clock,
  ArrowRight,
} from "lucide-react";

const phases = [
  {
    number: 1,
    title: "Business Discovery",
    icon: Search,
    duration: "1 Week",
    color: "text-blue-600",
    bg: "bg-blue-50",
    border: "border-blue-200",
    tasks: [
      "Interview stakeholders",
      "Understand workflows",
      "Identify repetitive work",
    ],
  },
  {
    number: 2,
    title: "Workflow Mapping",
    icon: GitBranch,
    duration: "1 Week",
    color: "text-indigo-600",
    bg: "bg-indigo-50",
    border: "border-indigo-200",
    tasks: [
      "Document current processes",
      "Identify bottlenecks",
      "Select AI opportunities",
    ],
  },
  {
    number: 3,
    title: "Knowledge Preparation",
    icon: BookOpen,
    duration: "1 Week",
    color: "text-purple-600",
    bg: "bg-purple-50",
    border: "border-purple-200",
    tasks: [
      "Organize SOPs",
      "Standardize documentation",
      "Build searchable knowledge",
    ],
  },
  {
    number: 4,
    title: "Pilot Deployment",
    icon: Rocket,
    duration: "2 Weeks",
    color: "text-green-600",
    bg: "bg-green-50",
    border: "border-green-200",
    tasks: [
      "Deploy AI Operations Assistant",
      "Monitor usage",
      "Collect user feedback",
      "Measure adoption",
    ],
  },
  {
    number: 5,
    title: "Optimization",
    icon: Settings,
    duration: "Continuous Improvement",
    color: "text-amber-600",
    bg: "bg-amber-50",
    border: "border-amber-200",
    tasks: [
      "Expand knowledge base",
      "Reduce escalations",
      "Improve prompts",
      "Measure ROI",
    ],
  },
];

const outcomes = [
  "Reduce repetitive operational work",
  "Improve response consistency",
  "Accelerate onboarding",
  "Increase operational efficiency",
  "Support scalable franchise growth",
];

export default function RoadmapPage() {
  return (
    <div className="p-6 md:p-8 max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h1 className="text-2xl font-bold text-foreground">
          Implementation Roadmap
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Phased approach to deploying AI for Jetset Franchise Operations
        </p>
      </motion.div>

      {/* Timeline */}
      <div className="relative">
        {/* Vertical Line */}
        <div className="absolute left-6 top-0 bottom-0 w-px bg-border hidden md:block" />

        <div className="space-y-6">
          {phases.map((phase, i) => (
            <motion.div
              key={phase.number}
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 + i * 0.1 }}
              className="relative flex gap-6"
            >
              {/* Phase Number */}
              <div className="relative z-10 hidden md:flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border-2 border-border bg-card">
                <span className="text-sm font-bold text-foreground">
                  {phase.number}
                </span>
              </div>

              {/* Phase Content */}
              <div
                className={`flex-1 rounded-xl border ${phase.border} ${phase.bg} overflow-hidden`}
              >
                <div className="px-5 py-4 border-b border-border/50 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-8 w-8 items-center justify-center rounded-lg ${phase.bg} ${phase.color}`}
                    >
                      <phase.icon className="h-4 w-4" />
                    </div>
                    <h2 className="font-semibold text-foreground text-sm">
                      Phase {phase.number}: {phase.title}
                    </h2>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    {phase.duration}
                  </div>
                </div>
                <div className="px-5 py-3">
                  <div className="grid sm:grid-cols-2 gap-2">
                    {phase.tasks.map((task, j) => (
                      <div key={j} className="flex items-center gap-2">
                        <CheckCircle2 className="h-3.5 w-3.5 text-primary shrink-0" />
                        <span className="text-sm text-foreground">{task}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Business Outcomes */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="rounded-xl border border-border bg-card p-6"
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <TrendingUp className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-semibold text-foreground text-sm">
              Business Outcomes
            </h2>
            <p className="text-xs text-muted-foreground">
              Expected results from completing this roadmap
            </p>
          </div>
        </div>
        <div className="grid sm:grid-cols-2 gap-3">
          {outcomes.map((outcome, i) => (
            <div key={i} className="flex items-center gap-2.5">
              <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
              <span className="text-sm text-foreground">{outcome}</span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Total Timeline */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="rounded-xl border border-border bg-muted/30 p-5"
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-foreground">
              Total Estimated Timeline
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">
              From discovery to pilot deployment
            </p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-primary">6 Weeks</p>
            <p className="text-xs text-muted-foreground">
              + Continuous optimization
            </p>
          </div>
        </div>
      </motion.div>

      {/* Next Step */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="rounded-xl border border-border bg-card p-5 flex items-center justify-between"
      >
        <div>
          <p className="text-sm font-medium text-foreground">
            Next step in the engagement
          </p>
          <p className="text-xs text-muted-foreground mt-0.5">
            Present Executive Summary to Jetset leadership
          </p>
        </div>
        <ArrowRight className="h-5 w-5 text-primary shrink-0" />
      </motion.div>
    </div>
  );
}
