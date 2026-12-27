"use client"

import { useState } from "react"
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"

const TOTAL_PAGES = 3

export function PaginationDemo() {
  const [page, setPage] = useState(1)

  function goToPage(e: React.MouseEvent, nextPage: number) {
    e.preventDefault()
    if (nextPage >= 1 && nextPage <= TOTAL_PAGES) {
      setPage(nextPage)
    }
  }

  return (
    <div className="flex w-full flex-col items-start gap-2">
      <span className="text-xs text-muted-foreground">
        Page {page} of {TOTAL_PAGES}
      </span>

      <Pagination className="justify-start">
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious
              href="#"
              onClick={(e) => goToPage(e, page - 1)}
              className={page === 1 ? "pointer-events-none opacity-50" : ""}
            />
          </PaginationItem>

          {Array.from({ length: TOTAL_PAGES }, (_, index) => {
            const pageNumber = index + 1
            return (
              <PaginationItem key={pageNumber}>
                <PaginationLink
                  href="#"
                  isActive={page === pageNumber}
                  onClick={(e) => goToPage(e, pageNumber)}
                >
                  {pageNumber}
                </PaginationLink>
              </PaginationItem>
            )
          })}

          <PaginationItem>
            <PaginationNext
              href="#"
              onClick={(e) => goToPage(e, page + 1)}
              className={
                page === TOTAL_PAGES ? "pointer-events-none opacity-50" : ""
              }
            />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  )
}
