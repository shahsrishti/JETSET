"use client";

import { motion } from "framer-motion";
import {
  MessageSquare,
  FileText,
  TrendingUp,
  Lightbulb,
} from "lucide-react";

const questionCategories = [
  {
    icon: MessageSquare,
    title: "Franchise Operations",
    color: "text-blue-600",
    bg: "bg-blue-50",
    questions: [
      "Which operational questions are repeated most often?",
      "Which operational tasks consume the most team time?",
      "How long does onboarding take?",
      "Which approvals are still manual?",
    ],
  },
  {
    icon: FileText,
    title: "Knowledge Management",
    color: "text-purple-600",
    bg: "bg-purple-50",
    questions: [
      "Where are SOPs stored?",
      "How are documents updated?",
      "Which documents become outdated?",
      "Which knowledge is difficult to find?",
    ],
  },
  {
    icon: TrendingUp,
    title: "Growth & Expansion",
    color: "text-green-600",
    bg: "bg-green-50",
    questions: [
      "What slows down new studio openings?",
      "Which workflows become harder as more locations open?",
      "Where do franchisees need the most support?",
    ],
  },
];

const deliverables = [
  {
    icon: FileText,
    title: "Workflow Assessment",
    description: "Documentation of current processes and identified inefficiencies.",
  },
  {
    icon: TrendingUp,
    title: "Knowledge Gap Report",
    description: "Analysis of where documentation is missing or outdated.",
  },
  {
    icon: Lightbulb,
    title: "AI Opportunity Map",
    description: "Prioritized list of AI implementation opportunities ranked by impact.",
  },
  {
    icon: MessageSquare,
    title: "Implementation Roadmap",
    description: "Phased plan for deploying AI solutions with timeline and milestones.",
  },
];

export default function DiscoveryPage() {
  return (
    <div className="p-6 md:p-8 max-w-5xl mx-auto space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h1 className="text-2xl font-bold text-foreground">
          Discovery Workshop
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Discovery Questions WEAM Would Ask
        </p>
        <p className="text-xs text-muted-foreground mt-0.5">
          WEAM begins every engagement by understanding the client&apos;s
          workflows before recommending AI.
        </p>
      </motion.div>

      {/* Question Categories */}
      <div className="grid md:grid-cols-3 gap-4">
        {questionCategories.map((category, i) => (
          <motion.div
            key={category.title}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.08 }}
            className="rounded-xl border border-border bg-card overflow-hidden"
          >
            <div className="px-5 py-4 border-b border-border flex items-center gap-3">
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-lg ${category.bg} ${category.color}`}
              >
                <category.icon className="h-4 w-4" />
              </div>
              <h2 className="font-semibold text-foreground text-sm">
                {category.title}
              </h2>
            </div>
            <div className="divide-y divide-border">
              {category.questions.map((question, j) => (
                <div key={j} className="px-5 py-3">
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {question}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Expected Deliverables */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="rounded-xl border border-border bg-card"
      >
        <div className="px-5 py-4 border-b border-border">
          <h2 className="font-semibold text-foreground text-sm">
            Expected Deliverables
          </h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            Outputs from a 60-minute Discovery Workshop
          </p>
        </div>
        <div className="grid sm:grid-cols-2 gap-0">
          {deliverables.map((item, i) => (
            <div
              key={item.title}
              className={`px-5 py-4 ${
                i < deliverables.length - (deliverables.length % 2 === 0 ? 2 : 1)
                  ? "border-b"
                  : ""
              } ${i % 2 === 0 ? "sm:border-r" : ""} border-border`}
            >
              <div className="flex items-start gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <item.icon className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground text-sm">
                    {item.title}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Evidence Label */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="text-center"
      >
        <p className="text-xs text-muted-foreground">
          <span className="font-medium text-foreground">
            Evidence-Based Inference
          </span>{" "}
          — Questions are based on typical franchise operations patterns and
          publicly available information about Jetset Pilates.
        </p>
      </motion.div>
    </div>
  );
}
