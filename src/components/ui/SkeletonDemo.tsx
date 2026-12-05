"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"

export function SkeletonDemo() {
  const [loading, setLoading] = useState(true)

  return (
    <div className="flex w-full flex-col items-start gap-3">
      <Button
        variant="outline"
        onClick={() => setLoading((prev) => !prev)}
      >
        {loading ? "Show Content" : "Show Skeleton"}
      </Button>

      {loading ? (
        <div className="flex w-full items-center gap-3 rounded-lg border p-3">
          <Skeleton className="size-10 shrink-0 rounded-full" />
          <div className="flex flex-1 flex-col gap-2">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-3 w-1/2" />
          </div>
        </div>
      ) : (
        <div className="flex w-full items-center gap-3 rounded-lg border p-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-medium text-primary-foreground">
            UI
          </div>
          <div className="flex min-w-0 flex-1 flex-col">
            <span className="text-sm font-medium leading-tight">shadcn-ui</span>
            <span className="text-xs text-muted-foreground">
              Content loaded successfully
            </span>
          </div>
        </div>
      )}
    </div>
  )
}
