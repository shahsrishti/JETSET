"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  MessageSquare,
  GitBranch,
  BookOpen,
  BarChart3,
  Info,
  Sparkles,
  ClipboardCheck,
  Search,
  Target,
  Route,
  FileText,
  Zap,
} from "lucide-react";
import { Separator } from "@/components/ui/separator";

const navItems = [
  {
    title: "Dashboard",
    href: "/app/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Operations Assistant",
    href: "/app/assistant",
    icon: MessageSquare,
  },
  {
    title: "Workflow",
    href: "/app/workflow",
    icon: GitBranch,
  },
  {
    title: "Knowledge Base",
    href: "/app/knowledge",
    icon: BookOpen,
  },
  {
    title: "Analytics",
    href: "/app/analytics",
    icon: BarChart3,
  },
];

const consultingItems = [
  {
    title: "AI Readiness Assessment",
    href: "/app/ai-readiness",
    icon: ClipboardCheck,
  },
  {
    title: "Discovery Workshop",
    href: "/app/discovery",
    icon: Search,
  },
  {
    title: "Opportunity Matrix",
    href: "/app/opportunity-matrix",
    icon: Target,
  },
  {
    title: "Implementation Roadmap",
    href: "/app/roadmap",
    icon: Route,
  },
  {
    title: "Executive Summary",
    href: "/app/executive-summary",
    icon: FileText,
  },
];

const bottomItems = [
  {
    title: "About Solution",
    href: "/app/about",
    icon: Info,
  },
  {
    title: "Why WEAM",
    href: "/app/why-weam",
    icon: Zap,
  },
];

export function Sidebar() {
  const pathname = usePathname();

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(href + "/");

  return (
    <aside className="hidden md:flex w-64 flex-col border-r border-border bg-card">
      <div className="flex items-center gap-2 px-6 py-5 border-b border-border">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <Sparkles className="h-4 w-4" />
        </div>
        <div>
          <p className="text-sm font-semibold leading-none">Jetset</p>
          <p className="text-xs text-muted-foreground">Operations AI</p>
        </div>
      </div>
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {/* Main Navigation */}
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
              isActive(item.href)
                ? "bg-primary/10 text-primary"
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            )}
          >
            <item.icon className="h-4 w-4" />
            {item.title}
          </Link>
        ))}

        <Separator className="my-3" />

        {/* Consulting Engagement */}
        <p className="px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
          Consulting Engagement
        </p>
        {consultingItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
              isActive(item.href)
                ? "bg-primary/10 text-primary"
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            )}
          >
            <item.icon className="h-4 w-4" />
            {item.title}
          </Link>
        ))}

        <Separator className="my-3" />

        {/* Bottom Items */}
        {bottomItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
              isActive(item.href)
                ? "bg-primary/10 text-primary"
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            )}
          >
            <item.icon className="h-4 w-4" />
            {item.title}
          </Link>
        ))}
      </nav>
      <div className="border-t border-border px-6 py-4">
        <p className="text-xs text-muted-foreground">
          Powered by{" "}
          <span className="font-medium text-foreground">WEAM</span>
        </p>
      </div>
    </aside>
  );
}
