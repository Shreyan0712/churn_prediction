"use client"

import React from "react"

import { useState, useRef } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Upload, Loader2, AlertTriangle, FileSpreadsheet, CheckCircle2 } from "lucide-react"

interface BatchResult {
  total_records: number
  results: Array<Record<string, unknown>>
}

export function BatchPrediction() {
  const [file, setFile] = useState<File | null>(null)
  const [result, setResult] = useState<BatchResult | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0]
    if (selected) {
      if (!selected.name.endsWith(".csv")) {
        setError("Please select a CSV file")
        return
      }
      setFile(selected)
      setError(null)
    }
  }

  const handleUpload = async () => {
    if (!file) {
      setError("Please select a CSV file first")
      return
    }

    setLoading(true)
    setError(null)
    setResult(null)

    try {
      const formData = new FormData()
      formData.append("file", file)

      const res = await fetch("http://127.0.0.1:8000/batch-predict", {
        method: "POST",
        body: formData,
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

  const resultColumns = result?.results?.[0]
    ? Object.keys(result.results[0])
    : []

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight text-foreground">
          Batch Prediction
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Upload a CSV file with customer data to predict churn for multiple customers at once.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Upload CSV</CardTitle>
          <CardDescription>
            Your CSV should contain columns matching the customer features (call_failures, complaints, etc.)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div
            className="flex cursor-pointer flex-col items-center gap-4 rounded-lg border-2 border-dashed border-border p-8 transition-colors hover:border-[hsl(var(--primary))]/50 hover:bg-secondary/30"
            onClick={() => inputRef.current?.click()}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") inputRef.current?.click()
            }}
            role="button"
            tabIndex={0}
            aria-label="Upload CSV file"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-secondary">
              <FileSpreadsheet className="h-6 w-6 text-[hsl(var(--primary))]" />
            </div>
            <div className="text-center">
              <p className="text-sm font-medium text-foreground">
                {file ? file.name : "Click to select a CSV file"}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                {file
                  ? `${(file.size / 1024).toFixed(1)} KB`
                  : "Supports .csv files"}
              </p>
            </div>
            <input
              ref={inputRef}
              type="file"
              accept=".csv"
              onChange={handleFileChange}
              className="hidden"
            />
          </div>

          <div className="mt-4 flex items-center gap-3">
            <Button onClick={handleUpload} disabled={loading || !file} className="gap-2">
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Upload className="h-4 w-4" />
              )}
              {loading ? "Processing..." : "Upload & Predict"}
            </Button>
            {file && (
              <Button
                variant="outline"
                onClick={() => {
                  setFile(null)
                  setResult(null)
                  setError(null)
                  if (inputRef.current) inputRef.current.value = ""
                }}
              >
                Clear
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {error && (
        <Card className="border-[hsl(var(--destructive))]/30 bg-[hsl(var(--destructive))]/5">
          <CardContent className="flex items-center gap-3 p-4">
            <AlertTriangle className="h-5 w-5 shrink-0 text-[hsl(var(--destructive))]" />
            <p className="text-sm text-[hsl(var(--destructive))]">{error}</p>
          </CardContent>
        </Card>
      )}

      {result && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-lg">Batch Results</CardTitle>
                <CardDescription>
                  Predictions for your uploaded dataset
                </CardDescription>
              </div>
              <Badge className="gap-1.5 bg-[hsl(var(--success))] text-[hsl(var(--success-foreground))]">
                <CheckCircle2 className="h-3 w-3" />
                {result.total_records} Records
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="rounded-lg border border-border">
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="w-12 text-center">#</TableHead>
                    {resultColumns.map((col) => (
                      <TableHead key={col} className="capitalize">
                        {col.replace(/_/g, " ")}
                      </TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {result.results.map((row, idx) => (
                    <TableRow key={`row-${idx}`}>
                      <TableCell className="text-center text-muted-foreground">
                        {idx + 1}
                      </TableCell>
                      {resultColumns.map((col) => (
                        <TableCell key={`${idx}-${col}`}>
                          {col === "churn" ? (
                            <Badge
                              className={
                                row[col] === 1 || row[col] === "Yes"
                                  ? "bg-[hsl(var(--destructive))] text-[hsl(var(--destructive-foreground))]"
                                  : "bg-[hsl(var(--success))] text-[hsl(var(--success-foreground))]"
                              }
                            >
                              {row[col] === 1 || row[col] === "Yes" ? "Yes" : "No"}
                            </Badge>
                          ) : col === "risk" ? (
                            <Badge
                              className={
                                String(row[col]).toLowerCase() === "high"
                                  ? "bg-[hsl(var(--destructive))] text-[hsl(var(--destructive-foreground))]"
                                  : String(row[col]).toLowerCase() === "medium"
                                    ? "bg-[hsl(var(--warning))] text-[hsl(var(--warning-foreground))]"
                                    : "bg-[hsl(var(--success))] text-[hsl(var(--success-foreground))]"
                              }
                            >
                              {String(row[col])}
                            </Badge>
                          ) : typeof row[col] === "number" ? (
                            Number(row[col]).toFixed(
                              Number(row[col]) % 1 === 0 ? 0 : 3
                            )
                          ) : (
                            String(row[col])
                          )}
                        </TableCell>
                      ))}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
