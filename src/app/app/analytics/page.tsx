"use client";

import { motion } from "framer-motion";
import {
  MessageSquare,
  CheckCircle2,
  ArrowUpRight,
  Clock,
  TrendingUp,
  BarChart3,
} from "lucide-react";

const statsCards = [
  {
    label: "Questions Today",
    value: "24",
    change: "+8 from yesterday",
    icon: MessageSquare,
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    label: "Questions This Week",
    value: "142",
    change: "+12% from last week",
    icon: TrendingUp,
    color: "text-indigo-600",
    bg: "bg-indigo-50",
  },
  {
    label: "Answered by AI",
    value: "118",
    change: "83% resolution rate",
    icon: CheckCircle2,
    color: "text-green-600",
    bg: "bg-green-50",
  },
  {
    label: "Escalated",
    value: "24",
    change: "17% of questions",
    icon: ArrowUpRight,
    color: "text-amber-600",
    bg: "bg-amber-50",
  },
  {
    label: "Resolution Rate",
    value: "83%",
    change: "Target: 85%",
    icon: BarChart3,
    color: "text-purple-600",
    bg: "bg-purple-50",
  },
  {
    label: "Avg Response Time",
    value: "1.2s",
    change: "Under 2s target",
    icon: Clock,
    color: "text-cyan-600",
    bg: "bg-cyan-50",
  },
];

const weeklyData = [
  { day: "Mon", questions: 28, answered: 24, escalated: 4 },
  { day: "Tue", questions: 32, answered: 27, escalated: 5 },
  { day: "Wed", questions: 25, answered: 21, escalated: 4 },
  { day: "Thu", questions: 30, answered: 25, escalated: 5 },
  { day: "Fri", questions: 27, answered: 21, escalated: 6 },
];

const categoryBreakdown = [
  { category: "Operations", count: 42, percentage: 30 },
  { category: "Equipment", count: 28, percentage: 20 },
  { category: "Instructor Training", count: 25, percentage: 18 },
  { category: "Franchise Support", count: 21, percentage: 15 },
  { category: "Studio Opening", count: 14, percentage: 10 },
  { category: "Marketing", count: 8, percentage: 5 },
  { category: "Other", count: 4, percentage: 2 },
];

const mostCommonQuestions = [
  { question: "How do I order equipment?", count: 18 },
  { question: "What is the instructor certification process?", count: 15 },
  { question: "How do I prepare for studio opening?", count: 12 },
  { question: "What cleaning standards do we follow?", count: 10 },
  { question: "How do I handle member complaints?", count: 8 },
];

const recentEscalations = [
  {
    ticket: "OPS-1024",
    question: "Can we extend class hours during holidays?",
    priority: "Medium",
    status: "Open",
    age: "2 hours",
  },
  {
    ticket: "OPS-1023",
    question: "How do we handle a studio flood emergency?",
    priority: "High",
    status: "In Progress",
    age: "5 hours",
  },
  {
    ticket: "OPS-1022",
    question: "Can instructors teach at multiple studios?",
    priority: "Low",
    status: "Resolved",
    age: "1 day",
  },
  {
    ticket: "OPS-1021",
    question: "How do we update our POS system?",
    priority: "Medium",
    status: "Open",
    age: "1 day",
  },
];

const maxQuestions = Math.max(...weeklyData.map((d) => d.questions));

export default function AnalyticsPage() {
  return (
    <div className="p-6 md:p-8 max-w-6xl mx-auto space-y-8">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h1 className="text-2xl font-bold text-foreground">Analytics</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Real-time metrics from the Operations AI Assistant
        </p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {statsCards.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 + i * 0.05 }}
            className="rounded-xl border border-border bg-card p-4"
          >
            <div className="flex items-center gap-2 mb-2">
              <div
                className={`flex h-7 w-7 items-center justify-center rounded-lg ${stat.bg} ${stat.color}`}
              >
                <stat.icon className="h-3.5 w-3.5" />
              </div>
              <span className="text-xs text-muted-foreground">{stat.label}</span>
            </div>
            <p className="text-2xl font-bold text-foreground">{stat.value}</p>
            <p className="text-xs text-muted-foreground mt-0.5">{stat.change}</p>
          </motion.div>
        ))}
      </div>

      {/* Weekly Trend + Category Breakdown */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Weekly Trend */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="rounded-xl border border-border bg-card p-5"
        >
          <h2 className="font-semibold text-foreground text-sm mb-4">
            Weekly Activity
          </h2>
          <div className="space-y-3">
            {weeklyData.map((day) => (
              <div key={day.day} className="flex items-center gap-3">
                <span className="text-xs text-muted-foreground w-8">
                  {day.day}
                </span>
                <div className="flex-1 flex items-center gap-1">
                  <div
                    className="h-5 rounded bg-primary/80 transition-all"
                    style={{
                      width: `${(day.questions / maxQuestions) * 100}%`,
                    }}
                  />
                </div>
                <span className="text-xs font-medium text-foreground w-8 text-right">
                  {day.questions}
                </span>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-4 mt-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <div className="h-2.5 w-2.5 rounded bg-primary/80" />
              Total Questions
            </div>
          </div>
        </motion.div>

        {/* Category Breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="rounded-xl border border-border bg-card p-5"
        >
          <h2 className="font-semibold text-foreground text-sm mb-4">
            By Category
          </h2>
          <div className="space-y-3">
            {categoryBreakdown.map((cat, i) => {
              const colors = [
                "bg-blue-500",
                "bg-indigo-500",
                "bg-purple-500",
                "bg-cyan-500",
                "bg-green-500",
                "bg-amber-500",
                "bg-gray-400",
              ];
              return (
                <div key={cat.category}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-foreground">
                      {cat.category}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {cat.count} ({cat.percentage}%)
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-muted overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${cat.percentage}%` }}
                      transition={{ delay: 0.5 + i * 0.05, duration: 0.5 }}
                      className={`h-full rounded-full ${colors[i]}`}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* Most Common Questions + Escalations */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Most Common Questions */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="rounded-xl border border-border bg-card"
        >
          <div className="px-5 py-4 border-b border-border">
            <h2 className="font-semibold text-foreground text-sm">
              Most Common Questions
            </h2>
          </div>
          <div className="divide-y divide-border">
            {mostCommonQuestions.map((q, i) => (
              <div key={i} className="flex items-center justify-between px-5 py-3">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="text-xs font-mono text-muted-foreground w-5">
                    {i + 1}.
                  </span>
                  <span className="text-sm text-foreground truncate">
                    {q.question}
                  </span>
                </div>
                <span className="text-xs font-medium text-primary shrink-0 ml-3">
                  {q.count}x
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Recently Escalated */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="rounded-xl border border-border bg-card"
        >
          <div className="px-5 py-4 border-b border-border">
            <h2 className="font-semibold text-foreground text-sm">
              Recently Escalated
            </h2>
          </div>
          <div className="divide-y divide-border">
            {recentEscalations.map((ticket) => (
              <div key={ticket.ticket} className="px-5 py-3">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-mono text-muted-foreground">
                    {ticket.ticket}
                  </span>
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                      ticket.status === "Open"
                        ? "bg-amber-50 text-amber-700"
                        : ticket.status === "In Progress"
                        ? "bg-blue-50 text-blue-700"
                        : "bg-green-50 text-green-700"
                    }`}
                  >
                    {ticket.status}
                  </span>
                </div>
                <p className="text-sm text-foreground mb-1">{ticket.question}</p>
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span>Priority: {ticket.priority}</span>
                  <span>•</span>
                  <span>Age: {ticket.age}</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
