"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import {
  LayoutDashboard,
  MessageSquare,
  GitBranch,
  BookOpen,
  BarChart3,
  Info,
  Sparkles,
  Menu,
  ClipboardCheck,
  Search,
  Target,
  Route,
  FileText,
  Zap,
} from "lucide-react";

const navItems = [
  { title: "Dashboard", href: "/app/dashboard", icon: LayoutDashboard },
  { title: "Operations Assistant", href: "/app/assistant", icon: MessageSquare },
  { title: "Workflow", href: "/app/workflow", icon: GitBranch },
  { title: "Knowledge Base", href: "/app/knowledge", icon: BookOpen },
  { title: "Analytics", href: "/app/analytics", icon: BarChart3 },
];

const consultingItems = [
  { title: "AI Readiness Assessment", href: "/app/ai-readiness", icon: ClipboardCheck },
  { title: "Discovery Workshop", href: "/app/discovery", icon: Search },
  { title: "Opportunity Matrix", href: "/app/opportunity-matrix", icon: Target },
  { title: "Implementation Roadmap", href: "/app/roadmap", icon: Route },
  { title: "Executive Summary", href: "/app/executive-summary", icon: FileText },
];

const bottomItems = [
  { title: "About Solution", href: "/app/about", icon: Info },
  { title: "Why WEAM", href: "/app/why-weam", icon: Zap },
];

export function MobileHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(href + "/");

  return (
    <div className="md:hidden flex items-center justify-between border-b border-border bg-card px-4 py-3">
      <div className="flex items-center gap-2">
        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <Sparkles className="h-3.5 w-3.5" />
        </div>
        <span className="text-sm font-semibold">Jetset Operations AI</span>
      </div>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger
          render={<button className="p-2 rounded-lg hover:bg-muted" />}
        >
          <Menu className="h-5 w-5" />
        </SheetTrigger>
        <SheetContent side="left" className="w-64 p-0">
          <div className="flex items-center gap-2 px-6 py-5 border-b border-border">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Sparkles className="h-4 w-4" />
            </div>
            <div>
              <p className="text-sm font-semibold leading-none">Jetset</p>
              <p className="text-xs text-muted-foreground">Operations AI</p>
            </div>
          </div>
          <nav className="px-3 py-4 space-y-1 overflow-y-auto">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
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

            <p className="px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
              Consulting Engagement
            </p>
            {consultingItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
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

            {bottomItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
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
        </SheetContent>
      </Sheet>
    </div>
  );
}
