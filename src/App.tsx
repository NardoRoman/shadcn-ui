import { Button } from "@/components/ui/button"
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

export function App() {
  return (
    <div className="flex min-h-svh flex-col gap-10 p-6">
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

      <WorkspaceShowcase />
    </div>
  )
}

export default App
