"use client"

import { cn } from "@/lib/utils"
import { User, Users, FileText, Activity, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

interface DashboardSidebarProps {
  activeTab: string
  onTabChange: (tab: string) => void
  collapsed: boolean
  onCollapsedChange: (collapsed: boolean) => void
}

const navItems = [
  {
    id: "single",
    label: "Single Predict",
    icon: User,
    description: "Predict one customer",
  },
  {
    id: "batch",
    label: "Batch Predict",
    icon: Users,
    description: "Upload CSV file",
  },
  {
    id: "reports",
    label: "Reports",
    icon: FileText,
    description: "Download reports",
  },
]

export function DashboardSidebar({
  activeTab,
  onTabChange,
  collapsed,
  onCollapsedChange,
}: DashboardSidebarProps) {
  return (
    <aside
      className={cn(
        "flex flex-col border-r border-border bg-sidebar-background transition-all duration-300",
        collapsed ? "w-16" : "w-64"
      )}
    >
      <div className="flex items-center gap-3 border-b border-border p-4">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))]">
          <Activity className="h-4 w-4" />
        </div>
        {!collapsed && (
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-sidebar-foreground">
              Churn Predictor
            </span>
            <span className="text-xs text-muted-foreground">ML Dashboard</span>
          </div>
        )}
      </div>

      <nav className="flex flex-1 flex-col gap-1 p-2">
        <span
          className={cn(
            "px-3 py-2 text-xs font-medium uppercase tracking-wider text-muted-foreground",
            collapsed && "sr-only"
          )}
        >
          Navigation
        </span>
        {navItems.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onTabChange(item.id)}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
              activeTab === item.id
                ? "bg-sidebar-accent text-[hsl(var(--primary))]"
                : "text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground"
            )}
          >
            <item.icon className="h-4 w-4 shrink-0" />
            {!collapsed && (
              <div className="flex flex-col items-start">
                <span>{item.label}</span>
                <span className="text-xs font-normal text-muted-foreground">
                  {item.description}
                </span>
              </div>
            )}
          </button>
        ))}
      </nav>

      <div className="border-t border-border p-2">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onCollapsedChange(!collapsed)}
          className="w-full justify-center text-muted-foreground hover:text-foreground"
        >
          {collapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <ChevronLeft className="h-4 w-4" />
          )}
          {!collapsed && <span className="ml-1">Collapse</span>}
        </Button>
      </div>
    </aside>
  )
}
