"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar"

const SIZES = ["sm", "default", "lg"] as const
type AvatarSize = (typeof SIZES)[number]

export function AvatarDemo() {
  const [size, setSize] = useState<AvatarSize>("default")

  function cycleSize() {
    const nextIndex = (SIZES.indexOf(size) + 1) % SIZES.length
    setSize(SIZES[nextIndex])
  }

  return (
    <div className="flex items-center gap-3">
      <Button variant="outline" onClick={cycleSize}>
        Avatar Size ({size})
      </Button>
      <Avatar size={size}>
        <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
        <AvatarFallback>CN</AvatarFallback>
        <AvatarBadge className="bg-green-500" />
      </Avatar>
    </div>
  )
}
