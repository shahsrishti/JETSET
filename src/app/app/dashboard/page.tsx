"use client";

import { motion } from "framer-motion";
import {
  AlertTriangle,
  Lightbulb,
  TrendingUp,
  Clock,
  MessageSquare,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";
import Link from "next/link";

const cards = [
  {
    icon: AlertTriangle,
    title: "Operational Challenge",
    description:
      "Rapid franchise expansion creates increasing operational complexity. Every new studio multiplies repetitive work for the Operations team.",
    color: "text-amber-600",
    bg: "bg-amber-50",
  },
  {
    icon: Lightbulb,
    title: "Current Solution",
    description:
      "Franchise owners and studio managers email, call, or message the Operations team for answers to questions that already exist in documentation.",
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    icon: TrendingUp,
    title: "Expected Benefits",
    description:
      "AI-powered knowledge search instantly answers routine questions, reduces support tickets by 60%, and frees the team for strategic work.",
    color: "text-green-600",
    bg: "bg-green-50",
  },
  {
    icon: Clock,
    title: "Estimated Time Saved",
    description:
      "Operations team saves an estimated 15-20 hours per week on repetitive questions, allowing focus on franchise growth and quality.",
    color: "text-purple-600",
    bg: "bg-purple-50",
  },
];

const recentActivity = [
  {
    question: "How do I order new reformer equipment?",
    time: "2 minutes ago",
    status: "answered",
  },
  {
    question: "What is the instructor certification process?",
    time: "15 minutes ago",
    status: "answered",
  },
  {
    question: "Can we change our class schedule mid-month?",
    time: "1 hour ago",
    status: "escalated",
  },
  {
    question: "How do I access the marketing launch kit?",
    time: "2 hours ago",
    status: "answered",
  },
  {
    question: "What insurance coverage do we need?",
    time: "3 hours ago",
    status: "answered",
  },
];

export default function DashboardPage() {
  return (
    <div className="p-6 md:p-8 max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-4"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to website
        </Link>
        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Overview of the Jetset Operations AI Assistant prototype
        </p>
      </motion.div>

      {/* Cards */}
      <div className="grid md:grid-cols-2 gap-4">
        {cards.map((card, i) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.08 }}
            className="rounded-xl border border-border bg-card p-5 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start gap-3">
              <div
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${card.bg} ${card.color}`}
              >
                <card.icon className="h-4 w-4" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground text-sm">
                  {card.title}
                </h3>
                <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                  {card.description}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Recent Activity */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="rounded-xl border border-border bg-card"
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <div className="flex items-center gap-2">
            <MessageSquare className="h-4 w-4 text-muted-foreground" />
            <h2 className="font-semibold text-foreground text-sm">
              Recent Activity
            </h2>
          </div>
          <Link
            href="/app/assistant"
            className="text-xs text-primary hover:underline flex items-center gap-1"
          >
            Try it <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
        <div className="divide-y divide-border">
          {recentActivity.map((item, i) => (
            <div
              key={i}
              className="flex items-center justify-between px-5 py-3"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className={`h-2 w-2 rounded-full shrink-0 ${
                    item.status === "answered"
                      ? "bg-green-500"
                      : "bg-amber-500"
                  }`}
                />
                <span className="text-sm text-foreground truncate">
                  {item.question}
                </span>
              </div>
              <div className="flex items-center gap-3 shrink-0 ml-3">
                <span
                  className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                    item.status === "answered"
                      ? "bg-green-50 text-green-700"
                      : "bg-amber-50 text-amber-700"
                  }`}
                >
                  {item.status === "answered" ? "AI Answered" : "Escalated"}
                </span>
                <span className="text-xs text-muted-foreground whitespace-nowrap">
                  {item.time}
                </span>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Explanation */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="rounded-xl border border-border bg-muted/30 p-5"
      >
        <p className="text-sm text-muted-foreground leading-relaxed">
          <span className="font-medium text-foreground">About this prototype:</span>{" "}
          This prototype demonstrates how repetitive operational workflows can be
          streamlined using AI while keeping the Operations Team focused on
          strategic work. The assistant searches internal knowledge, provides
          instant answers with confidence scores, and escalates questions that
          require human expertise.
        </p>
      </motion.div>
    </div>
  );
}
