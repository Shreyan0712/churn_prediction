"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Download, Loader2, AlertTriangle, FileDown, CheckCircle2 } from "lucide-react"

export function Reports() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  const handleDownload = async () => {
    setLoading(true)
    setError(null)
    setSuccess(false)

    try {
      const res = await fetch("http://127.0.0.1:8000/report", {
        method: "GET",
      })

      if (!res.ok) {
        throw new Error(`Server error: ${res.status} ${res.statusText}`)
      }

      const blob = await res.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = "churn_report.csv"
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      a.remove()
      setSuccess(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : "An unexpected error occurred")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight text-foreground">
          Reports
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Download comprehensive churn reports in CSV format for further analysis.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Churn Report</CardTitle>
            <CardDescription>
              Download a complete churn analysis report from the prediction server.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div className="flex flex-col items-center gap-4 rounded-lg bg-secondary/30 p-8">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-secondary">
                <FileDown className="h-8 w-8 text-[hsl(var(--primary))]" />
              </div>
              <div className="text-center">
                <p className="text-sm font-medium text-foreground">
                  Churn Analysis Report
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  CSV format with detailed prediction data
                </p>
              </div>
            </div>

            <Button
              onClick={handleDownload}
              disabled={loading}
              className="w-full gap-2"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Download className="h-4 w-4" />
              )}
              {loading ? "Generating Report..." : "Download Report"}
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Report Info</CardTitle>
            <CardDescription>
              What is included in the churn report.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="flex flex-col gap-3">
              {[
                "Customer churn predictions and probabilities",
                "Risk level classification for each customer",
                "Actionable recommendations per customer",
                "Aggregated statistics and summary",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[hsl(var(--success))]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      {error && (
        <Card className="border-[hsl(var(--destructive))]/30 bg-[hsl(var(--destructive))]/5">
          <CardContent className="flex items-center gap-3 p-4">
            <AlertTriangle className="h-5 w-5 shrink-0 text-[hsl(var(--destructive))]" />
            <p className="text-sm text-[hsl(var(--destructive))]">{error}</p>
          </CardContent>
        </Card>
      )}

      {success && (
        <Card className="border-[hsl(var(--success))]/30 bg-[hsl(var(--success))]/5">
          <CardContent className="flex items-center gap-3 p-4">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-[hsl(var(--success))]" />
            <p className="text-sm text-[hsl(var(--success))]">
              Report downloaded successfully!
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
