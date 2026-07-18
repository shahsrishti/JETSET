"use client";

import { motion } from "framer-motion";
import {
  User,
  MessageSquare,
  Search,
  CheckCircle2,
  XCircle,
  ArrowDown,
  ArrowRight,
  Users,
  BookOpen,
  BarChart3,
} from "lucide-react";

const workflowSteps = [
  {
    icon: User,
    title: "Franchise Owner",
    description: "Has an operational question about running their studio.",
    color: "text-blue-600",
    bg: "bg-blue-50",
    border: "border-blue-200",
  },
  {
    icon: MessageSquare,
    title: "Ask Question",
    description: "Submits question through the Operations AI Assistant.",
    color: "text-indigo-600",
    bg: "bg-indigo-50",
    border: "border-indigo-200",
  },
  {
    icon: Search,
    title: "AI Knowledge Search",
    description: "Searches across 28+ SOPs using semantic matching.",
    color: "text-purple-600",
    bg: "bg-purple-50",
    border: "border-purple-200",
  },
];

const yesPath = [
  {
    icon: CheckCircle2,
    title: "Answer Found",
    description: "Confidence score above threshold (35%+).",
    color: "text-green-600",
    bg: "bg-green-50",
    border: "border-green-200",
  },
  {
    icon: MessageSquare,
    title: "Return Answer",
    description: "Instant response with source, confidence, and response time.",
    color: "text-green-600",
    bg: "bg-green-50",
    border: "border-green-200",
  },
  {
    icon: BookOpen,
    title: "Log Interaction",
    description: "Query, answer, and confidence logged for analytics.",
    color: "text-green-600",
    bg: "bg-green-50",
    border: "border-green-200",
  },
  {
    icon: BarChart3,
    title: "Analytics Updated",
    description: "Metrics updated in real-time dashboard.",
    color: "text-green-600",
    bg: "bg-green-50",
    border: "border-green-200",
  },
];

const noPath = [
  {
    icon: XCircle,
    title: "No Answer",
    description: "Confidence below threshold or no match found.",
    color: "text-amber-600",
    bg: "bg-amber-50",
    border: "border-amber-200",
  },
  {
    icon: ArrowRight,
    title: "Escalate",
    description: "Automatic ticket creation for Operations team.",
    color: "text-amber-600",
    bg: "bg-amber-50",
    border: "border-amber-200",
  },
  {
    icon: Users,
    title: "Operations Team",
    description: "Team receives ticket and provides expert answer.",
    color: "text-amber-600",
    bg: "bg-amber-50",
    border: "border-amber-200",
  },
  {
    icon: BookOpen,
    title: "Knowledge Base Updated",
    description: "Answer added to knowledge base for future questions.",
    color: "text-green-600",
    bg: "bg-green-50",
    border: "border-green-200",
  },
];

function StepCard({
  step,
  delay,
}: {
  step: (typeof workflowSteps)[0];
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className={`rounded-xl border ${step.border} ${step.bg} p-4 text-center relative`}
    >
      <div
        className={`flex h-10 w-10 items-center justify-center rounded-xl ${step.bg} ${step.color} mx-auto mb-2`}
      >
        <step.icon className="h-5 w-5" />
      </div>
      <h3 className="font-semibold text-foreground text-sm">{step.title}</h3>
      <p className="text-xs text-muted-foreground mt-1">{step.description}</p>
    </motion.div>
  );
}

function Arrow({ direction = "down", delay }: { direction?: "down" | "right"; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay }}
      className="flex items-center justify-center py-2"
    >
      {direction === "down" ? (
        <ArrowDown className="h-5 w-5 text-muted-foreground" />
      ) : (
        <ArrowRight className="h-5 w-5 text-muted-foreground" />
      )}
    </motion.div>
  );
}

export default function WorkflowPage() {
  return (
    <div className="p-6 md:p-8 max-w-5xl mx-auto space-y-8">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h1 className="text-2xl font-bold text-foreground">Workflow</h1>
        <p className="text-sm text-muted-foreground mt-1">
          How the Operations AI Assistant processes franchise questions
        </p>
      </motion.div>

      {/* Main Flow */}
      <div className="space-y-1">
        {workflowSteps.map((step, i) => (
          <div key={step.title}>
            <StepCard step={step} delay={0.1 + i * 0.1} />
            {i < workflowSteps.length - 1 && (
              <Arrow delay={0.15 + i * 0.1} />
            )}
          </div>
        ))}
      </div>

      {/* Decision Point */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4 }}
        className="relative"
      >
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-px bg-border z-0" />
        <div className="relative z-10 flex justify-center">
          <div className="bg-card border border-border rounded-xl px-6 py-3 shadow-sm">
            <p className="text-sm font-semibold text-foreground text-center">
              Answer Found?
            </p>
          </div>
        </div>
      </motion.div>

      {/* Two Paths */}
      <div className="grid md:grid-cols-2 gap-8">
        {/* YES Path */}
        <div className="space-y-1">
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="flex items-center gap-2 mb-3"
          >
            <div className="h-6 w-6 rounded-full bg-green-100 flex items-center justify-center">
              <CheckCircle2 className="h-3.5 w-3.5 text-green-600" />
            </div>
            <span className="text-sm font-semibold text-green-700">
              YES — Answer Found
            </span>
          </motion.div>
          {yesPath.map((step, i) => (
            <div key={step.title}>
              <StepCard step={step} delay={0.55 + i * 0.08} />
              {i < yesPath.length - 1 && (
                <Arrow delay={0.6 + i * 0.08} />
              )}
            </div>
          ))}
        </div>

        {/* NO Path */}
        <div className="space-y-1">
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="flex items-center gap-2 mb-3"
          >
            <div className="h-6 w-6 rounded-full bg-amber-100 flex items-center justify-center">
              <XCircle className="h-3.5 w-3.5 text-amber-600" />
            </div>
            <span className="text-sm font-semibold text-amber-700">
              NO — Escalate
            </span>
          </motion.div>
          {noPath.map((step, i) => (
            <div key={step.title}>
              <StepCard step={step} delay={0.55 + i * 0.08} />
              {i < noPath.length - 1 && (
                <Arrow delay={0.6 + i * 0.08} />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Explanation */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="rounded-xl border border-border bg-card p-6 space-y-4"
      >
        <h2 className="font-semibold text-foreground">How It Works</h2>
        <div className="grid md:grid-cols-2 gap-6 text-sm text-muted-foreground">
          <div className="space-y-3">
            <div>
              <h3 className="font-medium text-foreground mb-1">
                1. Knowledge Search
              </h3>
              <p>
                The AI searches across all indexed SOPs using semantic keyword
                matching. It evaluates title relevance, tag matches, category
                alignment, and content similarity.
              </p>
            </div>
            <div>
              <h3 className="font-medium text-foreground mb-1">
                2. Confidence Scoring
              </h3>
              <p>
                Each result receives a confidence score based on match quality.
                Only results above the 35% threshold are returned to the user.
              </p>
            </div>
          </div>
          <div className="space-y-3">
            <div>
              <h3 className="font-medium text-foreground mb-1">
                3. Escalation Loop
              </h3>
              <p>
                When the AI can&apos;t answer confidently, it creates a ticket
                for the Operations team. Their answer gets added back to the
                knowledge base.
              </p>
            </div>
            <div>
              <h3 className="font-medium text-foreground mb-1">
                4. Continuous Improvement
              </h3>
              <p>
                Every interaction improves future responses. The knowledge base
                grows with each escalation, creating a self-improving system.
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
