"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@/components/ui/progress"

export function ProgressDemo() {
  const [progress, setProgress] = useState(25)

  function handleAdvance() {
    setProgress((prev) => (prev >= 100 ? 0 : prev + 25))
  }

  return (
    <div className="flex w-full flex-col items-start gap-3">
      <Button variant="outline" onClick={handleAdvance}>
        {progress >= 100 ? "Reset Progress" : "Advance Progress"}
      </Button>
      <Progress value={progress} className="w-full">
        <ProgressLabel>Upload progress</ProgressLabel>
        <ProgressValue />
      </Progress>
    </div>
  )
}
