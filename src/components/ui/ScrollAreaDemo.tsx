"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"

const INITIAL_TAGS = Array.from({ length: 12 }, (_, i) => `v1.2.${12 - i}`)

export function ScrollAreaDemo() {
  const [tags, setTags] = useState(INITIAL_TAGS)

  function handleAddTag() {
    setTags((prev) => [`v1.2.${prev.length + 1}`, ...prev])
  }

  return (
    <div className="flex w-full flex-col items-start gap-3">
      <Button variant="outline" onClick={handleAddTag}>
        Add Tag ({tags.length})
      </Button>

      <ScrollArea className="h-44 w-full rounded-lg border">
        <div className="p-3">
          <h4 className="mb-2 text-sm font-medium leading-none">Tags</h4>
          {tags.map((tag) => (
            <div
              key={tag}
              className="border-b py-1.5 text-xs text-muted-foreground last:border-b-0"
            >
              {tag}
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  )
}
