"use client"

import { useState } from "react"
import { Toggle } from "@/components/ui/toggle"
import { BookmarkIcon } from "lucide-react"

export function ToggleDemo() {
  const [pressed, setPressed] = useState(false)

  return (
    <div className="flex items-center gap-3">
      <Toggle
        variant="outline"
        pressed={pressed}
        onPressedChange={setPressed}
        aria-label="Toggle bookmark"
      >
        <BookmarkIcon className={pressed ? "fill-current" : ""} />
        {pressed ? "Bookmarked" : "Bookmark"}
      </Toggle>
    </div>
  )
}
