"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const ALL_ITEMS = ["item-1", "item-2"]

export function AccordionDemo() {
  const [value, setValue] = useState<string[]>([])
  const allOpen = value.length === ALL_ITEMS.length

  return (
    <div className="flex w-full flex-col items-start gap-3">
      <Button
        variant="outline"
        onClick={() => setValue(allOpen ? [] : ALL_ITEMS)}
      >
        {allOpen ? "Collapse Accordion" : "Expand Accordion"}
      </Button>

      <Accordion
        multiple
        value={value}
        onValueChange={setValue}
        className="w-full rounded-lg border px-3"
      >
        <AccordionItem value="item-1">
          <AccordionTrigger>Is it accessible?</AccordionTrigger>
          <AccordionContent>
            Yes. It adheres to the WAI-ARIA design pattern using Base UI
            primitives.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-2">
          <AccordionTrigger>Is it customizable?</AccordionTrigger>
          <AccordionContent>
            Yes. You own the component code and can style it freely with
            Tailwind CSS.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  )
}
