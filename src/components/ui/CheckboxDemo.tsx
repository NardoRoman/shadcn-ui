"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"

export function CheckboxDemo() {
  const [checked, setChecked] = useState(false)

  return (
    <div className="flex items-center gap-3">
      <Button
        variant="outline"
        onClick={() => setChecked((prev) => !prev)}
      >
        Toggle Checkbox
      </Button>
      <div className="flex items-center gap-2">
        <Checkbox
          id="terms"
          checked={checked}
          onCheckedChange={setChecked}
        />
        <label
          htmlFor="terms"
          className="cursor-pointer text-xs font-medium select-none"
        >
          {checked ? "Terms accepted" : "Accept terms and conditions"}
        </label>
      </div>
    </div>
  )
}
