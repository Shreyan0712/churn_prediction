"use client"

import { Activity, User, Users, FileText, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { useState } from "react"

const navItems = [
  { id: "single", label: "Single Predict", icon: User },
  { id: "batch", label: "Batch Predict", icon: Users },
  { id: "reports", label: "Reports", icon: FileText },
]

interface MobileHeaderProps {
  activeTab: string
  onTabChange: (tab: string) => void
}

export function MobileHeader({ activeTab, onTabChange }: MobileHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="flex flex-col border-b border-border bg-card md:hidden">
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))]">
            <Activity className="h-4 w-4" />
          </div>
          <span className="text-sm font-semibold text-foreground">
            Churn Predictor
          </span>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </div>

      {menuOpen && (
        <nav className="flex flex-col gap-1 border-t border-border p-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onTabChange(item.id)
                setMenuOpen(false)
              }}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                activeTab === item.id
                  ? "bg-secondary text-[hsl(var(--primary))]"
                  : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
              )}
            >
              <item.icon className="h-4 w-4" />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
      )}
    </header>
  )
}
