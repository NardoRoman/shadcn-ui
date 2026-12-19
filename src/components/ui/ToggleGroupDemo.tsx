"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { BoldIcon, ItalicIcon, UnderlineIcon } from "lucide-react"

export function ToggleGroupDemo() {
  const [formats, setFormats] = useState<string[]>([])

  const isBold = formats.includes("bold")
  const isItalic = formats.includes("italic")
  const isUnderline = formats.includes("underline")

  return (
    <div className="flex w-full flex-col items-start gap-2">
      <div className="flex items-center gap-2">
        <ToggleGroup
          multiple
          variant="outline"
          spacing={0}
          value={formats}
          onValueChange={setFormats}
        >
          <ToggleGroupItem value="bold" aria-label="Toggle bold">
            <BoldIcon />
          </ToggleGroupItem>
          <ToggleGroupItem value="italic" aria-label="Toggle italic">
            <ItalicIcon />
          </ToggleGroupItem>
          <ToggleGroupItem value="underline" aria-label="Toggle underline">
            <UnderlineIcon />
          </ToggleGroupItem>
        </ToggleGroup>

        {formats.length > 0 && (
          <Button variant="outline" size="sm" onClick={() => setFormats([])}>
            Reset
          </Button>
        )}
      </div>

      <p
        className={[
          "text-sm text-muted-foreground",
          isBold && "font-bold text-foreground",
          isItalic && "italic",
          isUnderline && "underline",
        ]
          .filter(Boolean)
          .join(" ")}
      >
        Formatted text preview
      </p>
    </div>
  )
}
