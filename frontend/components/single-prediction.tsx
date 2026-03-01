"use client"

import React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Loader2, AlertTriangle, CheckCircle2, ShieldAlert, Send } from "lucide-react"

const formFields = [
  { name: "call_failures", label: "Call Failures", placeholder: "e.g. 8" },
  { name: "complaints", label: "Complaints", placeholder: "e.g. 0" },
  { name: "subscription_length", label: "Subscription Length", placeholder: "e.g. 38" },
  { name: "charge_amount", label: "Charge Amount", placeholder: "e.g. 0" },
  { name: "seconds_of_use", label: "Seconds of Use", placeholder: "e.g. 4370" },
  { name: "frequency_of_use", label: "Frequency of Use", placeholder: "e.g. 71" },
  { name: "frequency_of_sms", label: "Frequency of SMS", placeholder: "e.g. 5" },
  { name: "distinct_called_numbers", label: "Distinct Called Numbers", placeholder: "e.g. 17" },
  { name: "age_group", label: "Age Group", placeholder: "e.g. 3" },
  { name: "tariff_plan", label: "Tariff Plan", placeholder: "e.g. 1" },
  { name: "status", label: "Status", placeholder: "e.g. 1" },
  { name: "age", label: "Age", placeholder: "e.g. 35" },
  { name: "customer_value", label: "Customer Value", placeholder: "e.g. 197.64" },
]

interface PredictionResult {
  churn: number | string
  probability: number
  risk: string
  recommendation: string
}

export function SinglePrediction() {
  const [formData, setFormData] = useState<Record<string, string>>(
    Object.fromEntries(formFields.map((f) => [f.name, ""]))
  )
  const [result, setResult] = useState<PredictionResult | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setResult(null)

    try {
      const numericData: Record<string, number> = {}
      for (const [key, value] of Object.entries(formData)) {
        if (value === "") {
          throw new Error(`Please fill in the "${formFields.find((f) => f.name === key)?.label}" field`)
        }
        numericData[key] = Number.parseFloat(value)
        if (Number.isNaN(numericData[key])) {
          throw new Error(`Invalid number for "${formFields.find((f) => f.name === key)?.label}"`)
        }
      }

      const res = await fetch("http://127.0.0.1:8000/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(numericData),
      })

      if (!res.ok) {
        throw new Error(`Server error: ${res.status} ${res.statusText}`)
      }

      const data = await res.json()
      setResult(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : "An unexpected error occurred")
    } finally {
      setLoading(false)
    }
  }

  const getRiskColor = (risk: string) => {
    const r = risk?.toLowerCase()
    if (r === "high") return "bg-[hsl(var(--destructive))] text-[hsl(var(--destructive-foreground))]"
    if (r === "medium") return "bg-[hsl(var(--warning))] text-[hsl(var(--warning-foreground))]"
    return "bg-[hsl(var(--success))] text-[hsl(var(--success-foreground))]"
  }

  const getRiskIcon = (risk: string) => {
    const r = risk?.toLowerCase()
    if (r === "high") return <ShieldAlert className="h-5 w-5" />
    if (r === "medium") return <AlertTriangle className="h-5 w-5" />
    return <CheckCircle2 className="h-5 w-5" />
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight text-foreground">
          Single Customer Prediction
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Enter customer data to predict their likelihood of churning.
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Customer Features</CardTitle>
            <CardDescription>
              Fill in all 13 numeric features for the ML model.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {formFields.map((field) => (
                <div key={field.name} className="flex flex-col gap-1.5">
                  <Label htmlFor={field.name} className="text-xs font-medium text-muted-foreground">
                    {field.label}
                  </Label>
                  <Input
                    id={field.name}
                    type="number"
                    step="any"
                    placeholder={field.placeholder}
                    value={formData[field.name]}
                    onChange={(e) => handleChange(field.name, e.target.value)}
                    className="bg-secondary/50"
                  />
                </div>
              ))}
            </div>

            <div className="mt-6 flex items-center gap-3">
              <Button type="submit" disabled={loading} className="gap-2">
                {loading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Send className="h-4 w-4" />
                )}
                {loading ? "Predicting..." : "Predict Churn"}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setFormData(Object.fromEntries(formFields.map((f) => [f.name, ""])))
                  setResult(null)
                  setError(null)
                }}
              >
                Clear
              </Button>
            </div>
          </CardContent>
        </Card>
      </form>

      {error && (
        <Card className="border-[hsl(var(--destructive))]/30 bg-[hsl(var(--destructive))]/5">
          <CardContent className="flex items-center gap-3 p-4">
            <AlertTriangle className="h-5 w-5 shrink-0 text-[hsl(var(--destructive))]" />
            <p className="text-sm text-[hsl(var(--destructive))]">{error}</p>
          </CardContent>
        </Card>
      )}

      {result && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardContent className="flex flex-col items-center gap-2 p-6">
              <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Churn Prediction
              </span>
              <span className="text-3xl font-bold text-foreground">
                {result.churn === 1 || result.churn === "Yes" ? "Yes" : "No"}
              </span>
              <Badge
                className={
                  result.churn === 1 || result.churn === "Yes"
                    ? "bg-[hsl(var(--destructive))] text-[hsl(var(--destructive-foreground))]"
                    : "bg-[hsl(var(--success))] text-[hsl(var(--success-foreground))]"
                }
              >
                {result.churn === 1 || result.churn === "Yes" ? "Will Churn" : "Will Stay"}
              </Badge>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex flex-col items-center gap-2 p-6">
              <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Probability
              </span>
              <span className="text-3xl font-bold text-foreground">
                {typeof result.probability === "number"
                  ? `${(result.probability * 100).toFixed(1)}%`
                  : result.probability}
              </span>
              <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                <div
                  className="h-full rounded-full bg-[hsl(var(--primary))] transition-all"
                  style={{
                    width: `${typeof result.probability === "number" ? result.probability * 100 : 0}%`,
                  }}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex flex-col items-center gap-3 p-6">
              <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Risk Level
              </span>
              <div className={`flex h-12 w-12 items-center justify-center rounded-full ${getRiskColor(result.risk)}`}>
                {getRiskIcon(result.risk)}
              </div>
              <Badge className={getRiskColor(result.risk)}>
                {result.risk}
              </Badge>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex flex-col gap-2 p-6">
              <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Recommendation
              </span>
              <p className="text-sm leading-relaxed text-foreground">
                {result.recommendation}
              </p>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
