import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import { ToastDemo } from "@/components/ui/ToastDemo"
import { AlertDemo } from "@/components/ui/AlertDemo"
import { DialogDemo } from "@/components/ui/DialogDemo"
import { PopoverDemo } from "@/components/ui/PopoverDemo"
import { BadgeDemo } from "@/components/ui/BadgeDemo"
import { SwitchDemo } from "@/components/ui/SwitchDemo"
import { TooltipDemo } from "@/components/ui/TooltipDemo"
import { SheetDemo } from "@/components/ui/SheetDemo"
import { CollapsibleDemo } from "@/components/ui/CollapsibleDemo"
import { DropdownMenuDemo } from "@/components/ui/DropdownMenuDemo"
import { AlertDialogDemo } from "@/components/ui/AlertDialogDemo"
import { ProgressDemo } from "@/components/ui/ProgressDemo"
import { SkeletonDemo } from "@/components/ui/SkeletonDemo"
import { TabsDemo } from "@/components/ui/TabsDemo"
import { AccordionDemo } from "@/components/ui/AccordionDemo"
import { SliderDemo } from "@/components/ui/SliderDemo"
import { CheckboxDemo } from "@/components/ui/CheckboxDemo"
import { SelectDemo } from "@/components/ui/SelectDemo"
import { RadioGroupDemo } from "@/components/ui/RadioGroupDemo"
import { HoverCardDemo } from "@/components/ui/HoverCardDemo"
import { ToggleDemo } from "@/components/ui/ToggleDemo"
import { AvatarDemo } from "@/components/ui/AvatarDemo"
import { InputDemo } from "@/components/ui/InputDemo"
import { TextareaDemo } from "@/components/ui/TextareaDemo"
import { ToggleGroupDemo } from "@/components/ui/ToggleGroupDemo"
import { ContextMenuDemo } from "@/components/ui/ContextMenuDemo"
import { ScrollAreaDemo } from "@/components/ui/ScrollAreaDemo"
import { BreadcrumbDemo } from "@/components/ui/BreadcrumbDemo"
import { PaginationDemo } from "@/components/ui/PaginationDemo"
import { WorkspaceShowcase } from "@/components/WorkspaceShowcase"
import { MyPlayground } from "@/components/MyPlayground"

const PAGES = [
  { number: 1, title: "Componentes individuales" },
  { number: 2, title: "Panel integrado" },
  { number: 3, title: "Tu espacio" },
] as const

export function App() {
  const [currentPage, setCurrentPage] = useState(1)

  function goToPage(e: React.MouseEvent, nextPage: number) {
    e.preventDefault()
    if (nextPage >= 1 && nextPage <= PAGES.length) {
      setCurrentPage(nextPage)
      window.scrollTo({ top: 0, behavior: "smooth" })
    }
  }

  const activePage = PAGES[currentPage - 1]

  return (
    <div className="flex min-h-svh flex-col gap-6 p-6">
      <header className="mx-auto flex w-full max-w-4xl flex-wrap items-center justify-between gap-4 border-b pb-4">
        <div className="flex items-center gap-2">
          <Badge variant="secondary">
            Página {activePage.number} de {PAGES.length}
          </Badge>
          <h1 className="text-sm font-medium text-muted-foreground">
            {activePage.title}
          </h1>
        </div>

        <Pagination className="mx-0 w-auto justify-end">
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious
                href="#"
                text="Anterior"
                onClick={(e) => goToPage(e, currentPage - 1)}
                className={
                  currentPage === 1 ? "pointer-events-none opacity-50" : ""
                }
              />
            </PaginationItem>

            {PAGES.map((page) => (
              <PaginationItem key={page.number}>
                <PaginationLink
                  href="#"
                  isActive={currentPage === page.number}
                  onClick={(e) => goToPage(e, page.number)}
                >
                  {page.number}
                </PaginationLink>
              </PaginationItem>
            ))}

            <PaginationItem>
              <PaginationNext
                href="#"
                text="Siguiente"
                onClick={(e) => goToPage(e, currentPage + 1)}
                className={
                  currentPage === PAGES.length
                    ? "pointer-events-none opacity-50"
                    : ""
                }
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </header>

      <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col items-start">
        {currentPage === 1 && (
          <div className="flex w-full max-w-md min-w-0 flex-col items-start gap-4 text-sm leading-loose">
            <Button>Click me</Button>
            <ToastDemo />
            <AlertDemo />
            <DialogDemo />
            <PopoverDemo />
            <BadgeDemo />
            <SwitchDemo />
            <TooltipDemo />
            <SheetDemo />
            <CollapsibleDemo />
            <DropdownMenuDemo />
            <AlertDialogDemo />
            <ProgressDemo />
            <SkeletonDemo />
            <TabsDemo />
            <AccordionDemo />
            <SliderDemo />
            <CheckboxDemo />
            <SelectDemo />
            <RadioGroupDemo />
            <HoverCardDemo />
            <ToggleDemo />
            <AvatarDemo />
            <InputDemo />
            <TextareaDemo />
            <ToggleGroupDemo />
            <ContextMenuDemo />
            <ScrollAreaDemo />
            <BreadcrumbDemo />
            <PaginationDemo />
          </div>
        )}

        {currentPage === 2 && <WorkspaceShowcase />}

        {currentPage === 3 && <MyPlayground />}
      </main>
    </div>
  )
}

export default App
