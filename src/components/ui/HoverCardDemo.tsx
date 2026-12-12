"use client"

import { Button } from "@/components/ui/button"
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card"
import { CalendarIcon } from "lucide-react"

export function HoverCardDemo() {
  return (
    <HoverCard>
      <HoverCardTrigger render={<Button variant="outline" />}>
        @shadcn
      </HoverCardTrigger>
      <HoverCardContent className="w-72">
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-semibold">@shadcn</h4>
            <span className="text-xs text-muted-foreground">UI Library</span>
          </div>
          <p className="text-xs text-muted-foreground">
            Beautifully designed, accessible components built with Base UI and
            Tailwind CSS.
          </p>
          <div className="flex items-center gap-1.5 pt-1 text-xs text-muted-foreground">
            <CalendarIcon className="size-3.5" />
            <span>Joined December 2021</span>
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
  )
}
