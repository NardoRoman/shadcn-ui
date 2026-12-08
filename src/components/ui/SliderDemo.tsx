"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"

export function SliderDemo() {
  const [volume, setVolume] = useState(50)

  return (
    <div className="flex w-full flex-col items-start gap-3">
      <Button
        variant="outline"
        onClick={() => setVolume((prev) => (prev === 0 ? 50 : 0))}
      >
        {volume === 0 ? "Restore Volume" : "Mute Volume"}
      </Button>

      <div className="flex w-full flex-col gap-2">
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium">Volume</span>
          <span className="text-muted-foreground tabular-nums">{volume}%</span>
        </div>
        <Slider
          value={[volume]}
          onValueChange={(nextValue) =>
            setVolume(Array.isArray(nextValue) ? nextValue[0] : nextValue)
          }
          max={100}
          step={1}
        />
      </div>
    </div>
  )
}
