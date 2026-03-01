"use client"

import { useState } from "react"
import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { MobileHeader } from "@/components/mobile-header"
import { SinglePrediction } from "@/components/single-prediction"
import { BatchPrediction } from "@/components/batch-prediction"
import { Reports } from "@/components/reports"
import { Activity } from "lucide-react"

export default function Page() {
  const [activeTab, setActiveTab] = useState("single")
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)

  return (
    <div className="flex h-screen flex-col bg-background md:flex-row">
      {/* Mobile header */}
      <MobileHeader activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Desktop sidebar */}
      <div className="hidden md:flex">
        <DashboardSidebar
          activeTab={activeTab}
          onTabChange={setActiveTab}
          collapsed={sidebarCollapsed}
          onCollapsedChange={setSidebarCollapsed}
        />
      </div>

      {/* Main content */}
      <main className="flex flex-1 flex-col overflow-auto">
        <header className="flex items-center gap-3 border-b border-border px-6 py-4">
          <Activity className="h-5 w-5 text-[hsl(var(--primary))]" />
          <div>
            <h1 className="text-lg font-semibold text-foreground">
              Customer Churn Prediction Dashboard
            </h1>
            <p className="text-xs text-muted-foreground">
              ML-powered analytics for customer retention
            </p>
          </div>
        </header>

        <div className="flex-1 p-6">
          {activeTab === "single" && <SinglePrediction />}
          {activeTab === "batch" && <BatchPrediction />}
          {activeTab === "reports" && <Reports />}
        </div>
      </main>
    </div>
  )
}
