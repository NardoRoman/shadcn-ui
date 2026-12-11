"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

const OPTIONS = [
  { id: "r1", value: "default", label: "Default" },
  { id: "r2", value: "comfortable", label: "Comfortable" },
  { id: "r3", value: "compact", label: "Compact" },
]

export function RadioGroupDemo() {
  const [selected, setSelected] = useState("comfortable")

  function cycleOption() {
    const currentIndex = OPTIONS.findIndex((o) => o.value === selected)
    const nextOption = OPTIONS[(currentIndex + 1) % OPTIONS.length]
    setSelected(nextOption.value)
  }

  return (
    <div className="flex w-full flex-col items-start gap-3">
      <Button variant="outline" onClick={cycleOption}>
        Next Density ({selected})
      </Button>

      <RadioGroup
        value={selected}
        onValueChange={(value) => setSelected(String(value))}
      >
        {OPTIONS.map((option) => (
          <div key={option.id} className="flex items-center gap-2">
            <RadioGroupItem value={option.value} id={option.id} />
            <label
              htmlFor={option.id}
              className="cursor-pointer text-sm font-medium select-none"
            >
              {option.label}
            </label>
          </div>
        ))}
      </RadioGroup>
    </div>
  )
}
