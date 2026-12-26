"use client"

import { Fragment, useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"

const FULL_PATH = ["Home", "Components", "UI", "Breadcrumb"]

export function BreadcrumbDemo() {
  const [depth, setDepth] = useState(FULL_PATH.length)
  const visibleItems = FULL_PATH.slice(0, depth)

  return (
    <div className="flex w-full flex-col items-start gap-2">
      <Button
        variant="outline"
        onClick={() =>
          setDepth((prev) => (prev >= FULL_PATH.length ? 1 : prev + 1))
        }
      >
        {depth >= FULL_PATH.length ? "Reset Path" : "Go Deeper"}
      </Button>

      <Breadcrumb>
        <BreadcrumbList>
          {visibleItems.map((label, index) => {
            const isLast = index === visibleItems.length - 1
            return (
              <Fragment key={label}>
                <BreadcrumbItem>
                  {isLast ? (
                    <BreadcrumbPage>{label}</BreadcrumbPage>
                  ) : (
                    <BreadcrumbLink
                      render={<button type="button" className="cursor-pointer" />}
                      onClick={() => setDepth(index + 1)}
                    >
                      {label}
                    </BreadcrumbLink>
                  )}
                </BreadcrumbItem>
                {!isLast && <BreadcrumbSeparator />}
              </Fragment>
            )
          })}
        </BreadcrumbList>
      </Breadcrumb>
    </div>
  )
}
