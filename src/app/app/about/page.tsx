"use client";

import { motion } from "framer-motion";
import {
  Lightbulb,
  Target,
  Workflow,
  TrendingUp,
  Brain,
  CheckCircle2,
} from "lucide-react";

const sections = [
  {
    icon: Lightbulb,
    title: "The Business Problem",
    color: "text-amber-600",
    bg: "bg-amber-50",
    content: [
      "Jetset Pilates is expanding aggressively through franchising across the United States.",
      "Every new franchise location multiplies the operational work for the Franchise Operations team.",
      "Operations teams are spending increasing hours answering repetitive questions that already exist in documentation.",
      "Common questions include onboarding procedures, equipment ordering, certification requirements, studio opening checklists, and operational SOPs.",
      "As the franchise network grows, this manual support model becomes increasingly unsustainable.",
    ],
  },
  {
    icon: Target,
    title: "Why This Matters",
    color: "text-blue-600",
    bg: "bg-blue-50",
    content: [
      "Repetitive operational questions consume time that the Operations team should spend on strategic growth.",
      "Franchise owners experience delays in getting answers, impacting their ability to run their studios effectively.",
      "Inconsistent answers across different team members create operational risk.",
      "Knowledge is scattered across documents, emails, and tribal knowledge — making it hard to maintain and scale.",
      "Without a systematic approach, the problem compounds with each new franchise location.",
    ],
  },
  {
    icon: Workflow,
    title: "How This Workflow Helps",
    color: "text-purple-600",
    bg: "bg-purple-50",
    content: [
      "An AI-powered Knowledge Assistant indexes all operational SOPs and makes them instantly searchable.",
      "Franchise owners get immediate answers to routine questions — no waiting for email responses.",
      "When the AI can't answer confidently, it automatically creates a ticket for the Operations team.",
      "The Operations team's expert answers get added back to the knowledge base, creating a self-improving system.",
      "Every interaction is logged and analyzed, providing visibility into what franchise owners need most.",
    ],
  },
  {
    icon: TrendingUp,
    title: "Expected Business Outcomes",
    color: "text-green-600",
    bg: "bg-green-50",
    content: [
      "Reduce repetitive support requests by 60%, freeing the Operations team for strategic work.",
      "Improve response time from hours to under 10 seconds for routine operational questions.",
      "Maintain operational consistency by ensuring every franchise owner gets the same accurate information.",
      "Support franchise growth without proportional increases in Operations headcount.",
      "Build a continuously improving knowledge base that gets smarter with every interaction.",
    ],
  },
];

const approach = [
  {
    step: "1",
    title: "Understand the Business",
    description:
      "We start by deeply understanding Jetset's franchise operations, growth strategy, and pain points.",
  },
  {
    step: "2",
    title: "Identify Repetitive Work",
    description:
      "We map the operational workflows and identify which tasks consume the most time and repeat most frequently.",
  },
  {
    step: "3",
    title: "Improve the Workflow",
    description:
      "Before implementing AI, we design the ideal workflow — removing inefficiencies and standardizing processes.",
  },
  {
    step: "4",
    title: "Implement AI",
    description:
      "Only after understanding the business and workflow do we implement AI as an accelerator, not a replacement.",
  },
];

export default function AboutPage() {
  return (
    <div className="p-6 md:p-8 max-w-4xl mx-auto space-y-8">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h1 className="text-2xl font-bold text-foreground">About This Solution</h1>
        <p className="text-sm text-muted-foreground mt-1">
          How WEAM approaches operational challenges with AI
        </p>
      </motion.div>

      {/* WEAM Philosophy */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="rounded-xl border border-border bg-gradient-to-br from-card to-muted/30 p-6"
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <Brain className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-semibold text-foreground">WEAM&apos;s Philosophy</h2>
            <p className="text-xs text-muted-foreground">
              We don&apos;t sell AI. We solve business problems.
            </p>
          </div>
        </div>
        <div className="grid sm:grid-cols-2 gap-3">
          {approach.map((item) => (
            <div key={item.step} className="flex items-start gap-3">
              <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                {item.step}
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">
                  {item.title}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Sections */}
      <div className="space-y-6">
        {sections.map((section, i) => (
          <motion.div
            key={section.title}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + i * 0.1 }}
            className="rounded-xl border border-border bg-card overflow-hidden"
          >
            <div className="px-5 py-4 border-b border-border flex items-center gap-3">
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-lg ${section.bg} ${section.color}`}
              >
                <section.icon className="h-4 w-4" />
              </div>
              <h2 className="font-semibold text-foreground text-sm">
                {section.title}
              </h2>
            </div>
            <div className="px-5 py-4">
              <ul className="space-y-2.5">
                {section.content.map((item, j) => (
                  <li key={j} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                    <span className="text-sm text-muted-foreground leading-relaxed">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Key Insight */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="rounded-xl bg-gradient-to-br from-primary to-primary/80 p-6 text-center"
      >
        <p className="text-primary-foreground/90 text-sm max-w-lg mx-auto">
          <span className="font-semibold text-primary-foreground">
            The key insight:
          </span>{" "}
          This prototype is not about chatbots or conversational AI. It&apos;s about
          identifying repetitive operational work and designing a workflow where
          AI handles the routine while humans focus on the strategic.
        </p>
      </motion.div>
    </div>
  );
}
