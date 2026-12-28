"use client"

import { useState } from "react"
import {
  ChevronsUpDownIcon,
  HelpCircleIcon,
  InfoIcon,
  MoreHorizontalIcon,
  PlusIcon,
  RefreshCwIcon,
  SettingsIcon,
  StarIcon,
  Trash2Icon,
} from "lucide-react"

import { useTheme } from "@/components/theme-provider"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@/components/ui/context-menu"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card"
import { Input } from "@/components/ui/input"
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"
import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@/components/ui/progress"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Skeleton } from "@/components/ui/skeleton"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "@/components/ui/toast"
import { Toggle } from "@/components/ui/toggle"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

type Priority = "low" | "medium" | "high"

type Task = {
  id: string
  title: string
  notes: string
  priority: Priority
  done: boolean
  starred: boolean
}

const PRIORITY_ITEMS = [
  { label: "Low", value: "low" },
  { label: "Medium", value: "medium" },
  { label: "High", value: "high" },
]

const NOTE_CATEGORIES = [
  { label: "Architecture", value: "architecture" },
  { label: "Design", value: "design" },
  { label: "Release", value: "release" },
]

const INITIAL_TASKS: Task[] = [
  {
    id: "1",
    title: "Configurar tema claro y oscuro",
    notes: "Verificar contraste de colores en tarjetas, modales y menús.",
    priority: "high",
    done: true,
    starred: true,
  },
  {
    id: "2",
    title: "Diseñar sistema de notificaciones",
    notes: "Usar toast apilables con soporte para tipos de estado.",
    priority: "medium",
    done: true,
    starred: false,
  },
  {
    id: "3",
    title: "Crear formulario de nueva tarea",
    notes: "Combinar Dialog, Input, Select y Textarea con validación.",
    priority: "high",
    done: false,
    starred: true,
  },
  {
    id: "4",
    title: "Agregar menú contextual en tareas",
    notes: "Permitir clic derecho para completar, priorizar o eliminar.",
    priority: "medium",
    done: false,
    starred: false,
  },
  {
    id: "5",
    title: "Preparar panel lateral de ajustes",
    notes: "Incluir Switch, Slider y RadioGroup dentro de un Sheet.",
    priority: "low",
    done: false,
    starred: false,
  },
]

const PAGE_SIZE = 4

function priorityBadgeVariant(priority: Priority) {
  if (priority === "high") return "destructive" as const
  if (priority === "medium") return "secondary" as const
  return "outline" as const
}

export function WorkspaceShowcase() {
  const { theme, setTheme } = useTheme()

  // Tasks state
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS)
  const [search, setSearch] = useState("")
  const [filter, setFilter] = useState("all")
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(false)
  const [showTipAlert, setShowTipAlert] = useState(true)

  // New task dialog state
  const [newTaskOpen, setNewTaskOpen] = useState(false)
  const [newTitle, setNewTitle] = useState("")
  const [newNotes, setNewNotes] = useState("")
  const [newPriority, setNewPriority] = useState<string | null>("medium")

  // Clear completed alert dialog state
  const [clearDialogOpen, setClearDialogOpen] = useState(false)

  // Settings sheet state
  const [emailAlerts, setEmailAlerts] = useState(true)
  const [defaultPriority, setDefaultPriority] = useState<Priority>("medium")
  const [weeklyGoal, setWeeklyGoal] = useState(8)

  // Quick note tab state
  const [noteTitle, setNoteTitle] = useState("")
  const [noteCategory, setNoteCategory] = useState<string | null>("design")
  const [noteBody, setNoteBody] = useState("")

  // Collapsible components list state
  const [componentsOpen, setComponentsOpen] = useState(false)

  // Derived metrics
  const completedCount = tasks.filter((t) => t.done).length
  const progressPercent =
    tasks.length === 0 ? 0 : Math.round((completedCount / tasks.length) * 100)

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch =
      task.title.toLowerCase().includes(search.toLowerCase()) ||
      task.notes.toLowerCase().includes(search.toLowerCase())
    if (!matchesSearch) return false
    if (filter === "pending") return !task.done
    if (filter === "done") return task.done
    return true
  })

  const totalPages = Math.max(1, Math.ceil(filteredTasks.length / PAGE_SIZE))
  const safePage = Math.min(page, totalPages)
  const paginatedTasks = filteredTasks.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  )

  function toggleTask(id: string) {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    )
  }

  function toggleStar(id: string) {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, starred: !t.starred } : t))
    )
  }

  function setTaskPriority(id: string, priority: Priority) {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, priority } : t))
    )
    toast.add({
      title: "Prioridad actualizada",
      description: `La tarea ahora tiene prioridad ${priority}.`,
      type: "info",
    })
  }

  function deleteTask(id: string) {
    setTasks((prev) => prev.filter((t) => t.id !== id))
    toast.add({
      title: "Tarea eliminada",
      type: "warning",
    })
  }

  function handleCreateTask(e: React.FormEvent) {
    e.preventDefault()
    if (!newTitle.trim()) {
      toast.add({
        title: "Título requerido",
        description: "Escribe un título para crear la tarea.",
        type: "warning",
      })
      return
    }
    const created: Task = {
      id: String(Date.now()),
      title: newTitle.trim(),
      notes: newNotes.trim() || "Sin notas adicionales.",
      priority: (newPriority as Priority) || defaultPriority,
      done: false,
      starred: false,
    }
    setTasks((prev) => [created, ...prev])
    setNewTitle("")
    setNewNotes("")
    setNewPriority(defaultPriority)
    setNewTaskOpen(false)
    setPage(1)
    toast.add({
      title: "Tarea creada",
      description: created.title,
      type: "success",
    })
  }

  function handleClearCompleted() {
    const removed = tasks.filter((t) => t.done).length
    setTasks((prev) => prev.filter((t) => !t.done))
    setClearDialogOpen(false)
    toast.add({
      title: "Tareas completadas eliminadas",
      description: `Se eliminaron ${removed} tareas.`,
      type: "info",
    })
  }

  function handleRefresh() {
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      toast.add({
        title: "Lista sincronizada",
        type: "success",
      })
    }, 650)
  }

  function handleSaveNote(e: React.FormEvent) {
    e.preventDefault()
    if (!noteTitle.trim() || !noteBody.trim()) {
      toast.add({
        title: "Campos incompletos",
        description: "Agrega un título y contenido para guardar la nota.",
        type: "warning",
      })
      return
    }
    toast.add({
      title: "Nota guardada",
      description: `${noteTitle.trim()} (${noteCategory ?? "general"})`,
      type: "success",
    })
    setNoteTitle("")
    setNoteBody("")
  }

  return (
    <section className="flex w-full max-w-4xl flex-col gap-6 border-t pt-10">
      {/* Header bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="#workspace" onClick={(e) => e.preventDefault()}>
                  Workspace
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink href="#projects" onClick={(e) => e.preventDefault()}>
                  Projects
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>shadcn-ui Hub</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <h2 className="text-xl font-semibold tracking-tight">
            Panel de Proyecto Integrado
          </h2>
          <p className="text-sm text-muted-foreground">
            Ejemplo práctico combinando todos los componentes instalados en una
            misma interfaz.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <HoverCard>
            <HoverCardTrigger
              render={
                <button
                  type="button"
                  className="cursor-pointer rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
              }
            >
              <Avatar>
                <AvatarImage src="https://github.com/shadcn.png" alt="@nardo" />
                <AvatarFallback>BR</AvatarFallback>
                <AvatarBadge className="bg-green-500" />
              </Avatar>
            </HoverCardTrigger>
            <HoverCardContent className="w-64">
              <div className="flex flex-col gap-1">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold">Workspace Owner</span>
                  <Badge variant="secondary">Online</Badge>
                </div>
                <p className="text-xs text-muted-foreground">
                  Probando componentes de shadcn-ui con Base UI y Tailwind CSS v4.
                </p>
              </div>
            </HoverCardContent>
          </HoverCard>

          <Tooltip>
            <TooltipTrigger
              render={
                <Button
                  variant="outline"
                  size="icon"
                  onClick={handleRefresh}
                  aria-label="Sincronizar tareas"
                />
              }
            >
              <RefreshCwIcon className={loading ? "animate-spin" : ""} />
            </TooltipTrigger>
            <TooltipContent>Sincronizar (ver Skeleton)</TooltipContent>
          </Tooltip>

          {/* Settings Sheet */}
          <Sheet>
            <SheetTrigger
              render={
                <Button variant="outline" size="icon" aria-label="Ajustes" />
              }
            >
              <SettingsIcon />
            </SheetTrigger>
            <SheetContent side="right">
              <SheetHeader>
                <SheetTitle>Ajustes del Workspace</SheetTitle>
                <SheetDescription>
                  Personaliza el comportamiento del panel en tiempo real.
                </SheetDescription>
              </SheetHeader>

              <div className="flex flex-col gap-5 px-4 py-2">
                <div className="flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-sm font-medium">Modo oscuro</span>
                    <span className="text-xs text-muted-foreground">
                      Alternar apariencia del tema
                    </span>
                  </div>
                  <Switch
                    checked={theme === "dark"}
                    onCheckedChange={(checked) =>
                      setTheme(checked ? "dark" : "light")
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-sm font-medium">
                      Alertas por correo
                    </span>
                    <span className="text-xs text-muted-foreground">
                      Recibir resumen diario de avances
                    </span>
                  </div>
                  <Switch
                    checked={emailAlerts}
                    onCheckedChange={setEmailAlerts}
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium">Meta semanal</span>
                    <span className="text-muted-foreground tabular-nums">
                      {weeklyGoal} tareas
                    </span>
                  </div>
                  <Slider
                    value={[weeklyGoal]}
                    onValueChange={(v) =>
                      setWeeklyGoal(Array.isArray(v) ? v[0] : v)
                    }
                    min={2}
                    max={20}
                    step={1}
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <span className="text-sm font-medium">
                    Prioridad por defecto
                  </span>
                  <RadioGroup
                    value={defaultPriority}
                    onValueChange={(v) => setDefaultPriority(v as Priority)}
                  >
                    {PRIORITY_ITEMS.map((item) => (
                      <div key={item.value} className="flex items-center gap-2">
                        <RadioGroupItem
                          value={item.value}
                          id={`pref-${item.value}`}
                        />
                        <label
                          htmlFor={`pref-${item.value}`}
                          className="cursor-pointer text-sm select-none"
                        >
                          {item.label}
                        </label>
                      </div>
                    ))}
                  </RadioGroup>
                </div>
              </div>

              <SheetFooter>
                <SheetClose
                  render={
                    <Button
                      onClick={() =>
                        toast.add({
                          title: "Preferencias guardadas",
                          description: `Meta semanal: ${weeklyGoal} tareas.`,
                          type: "success",
                        })
                      }
                    />
                  }
                >
                  Guardar cambios
                </SheetClose>
              </SheetFooter>
            </SheetContent>
          </Sheet>

          {/* Quick Actions Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button
                  variant="outline"
                  size="icon"
                  aria-label="Más acciones"
                />
              }
            >
              <MoreHorizontalIcon />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuGroup>
                <DropdownMenuLabel>Acciones rápidas</DropdownMenuLabel>
                <DropdownMenuItem onClick={() => setNewTaskOpen(true)}>
                  <PlusIcon />
                  Nueva tarea
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleRefresh}>
                  <RefreshCwIcon />
                  Refrescar lista
                </DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={() => {
                  setTasks(INITIAL_TASKS)
                  setSearch("")
                  setFilter("all")
                  setPage(1)
                  toast.add({
                    title: "Demo reiniciada",
                    type: "info",
                  })
                }}
              >
                Restaurar tareas iniciales
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Main Card with Tabs */}
      <Card>
        <CardHeader className="border-b">
          <CardTitle>Gestor de Tareas y Notas</CardTitle>
          <CardDescription>
            {completedCount} de {tasks.length} tareas completadas · Meta semanal:{" "}
            {weeklyGoal}
          </CardDescription>
          <CardAction>
            <Badge variant={progressPercent === 100 ? "default" : "secondary"}>
              {progressPercent}% completado
            </Badge>
          </CardAction>
        </CardHeader>

        <CardContent className="flex flex-col gap-4">
          <Progress value={progressPercent} className="w-full">
            <ProgressLabel>Progreso del sprint</ProgressLabel>
            <ProgressValue />
          </Progress>

          <Tabs defaultValue="tasks" className="w-full">
            <TabsList>
              <TabsTrigger value="tasks">Tareas ({tasks.length})</TabsTrigger>
              <TabsTrigger value="notes">Nota rápida</TabsTrigger>
              <TabsTrigger value="guide">Guía</TabsTrigger>
            </TabsList>

            {/* TAB 1: TASKS */}
            <TabsContent value="tasks" className="flex flex-col gap-4 pt-2">
              {showTipAlert && (
                <Alert>
                  <InfoIcon />
                  <AlertTitle>Tip interactivo</AlertTitle>
                  <AlertDescription>
                    Haz clic derecho sobre cualquier tarea para abrir el menú
                    contextual con acciones rápidas.
                  </AlertDescription>
                  <AlertAction>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setShowTipAlert(false)}
                    >
                      Entendido
                    </Button>
                  </AlertAction>
                </Alert>
              )}

              {/* Toolbar */}
              <div className="flex flex-wrap items-center gap-2">
                <Input
                  placeholder="Buscar tareas..."
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value)
                    setPage(1)
                  }}
                  className="max-w-xs flex-1"
                />

                <ToggleGroup
                  variant="outline"
                  spacing={0}
                  value={[filter]}
                  onValueChange={(next) => {
                    if (next.length > 0) {
                      setFilter(next[0])
                      setPage(1)
                    }
                  }}
                >
                  <ToggleGroupItem value="all">Todas</ToggleGroupItem>
                  <ToggleGroupItem value="pending">Pendientes</ToggleGroupItem>
                  <ToggleGroupItem value="done">Hechas</ToggleGroupItem>
                </ToggleGroup>

                <div className="ml-auto flex items-center gap-2">
                  {/* New Task Dialog */}
                  <Dialog open={newTaskOpen} onOpenChange={setNewTaskOpen}>
                    <DialogTrigger render={<Button size="sm" />}>
                      <PlusIcon />
                      Nueva tarea
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Crear nueva tarea</DialogTitle>
                        <DialogDescription>
                          Completa los detalles para añadir una tarea al panel.
                        </DialogDescription>
                      </DialogHeader>

                      <form
                        id="new-task-form"
                        onSubmit={handleCreateTask}
                        className="flex flex-col gap-3"
                      >
                        <Input
                          placeholder="Título de la tarea"
                          value={newTitle}
                          onChange={(e) => setNewTitle(e.target.value)}
                        />

                        <Select
                          items={PRIORITY_ITEMS}
                          value={newPriority}
                          onValueChange={setNewPriority}
                        >
                          <SelectTrigger className="w-full">
                            <SelectValue placeholder="Selecciona prioridad" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectGroup>
                              <SelectLabel>Prioridad</SelectLabel>
                              {PRIORITY_ITEMS.map((item) => (
                                <SelectItem key={item.value} value={item.value}>
                                  {item.label}
                                </SelectItem>
                              ))}
                            </SelectGroup>
                          </SelectContent>
                        </Select>

                        <Textarea
                          placeholder="Notas o detalles..."
                          value={newNotes}
                          onChange={(e) => setNewNotes(e.target.value)}
                        />
                      </form>

                      <DialogFooter showCloseButton>
                        <Button type="submit" form="new-task-form">
                          Guardar tarea
                        </Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>

                  {/* Clear Completed AlertDialog */}
                  <AlertDialog
                    open={clearDialogOpen}
                    onOpenChange={setClearDialogOpen}
                  >
                    <AlertDialogTrigger
                      render={
                        <Button
                          variant="outline"
                          size="sm"
                          disabled={completedCount === 0}
                        />
                      }
                    >
                      <Trash2Icon />
                      Limpiar hechas
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>
                          ¿Eliminar tareas completadas?
                        </AlertDialogTitle>
                        <AlertDialogDescription>
                          Se eliminarán {completedCount} tareas marcadas como
                          completadas. Esta acción no se puede deshacer.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancelar</AlertDialogCancel>
                        <AlertDialogAction
                          variant="destructive"
                          onClick={handleClearCompleted}
                        >
                          Eliminar
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              </div>

              {/* Scrollable Task List */}
              <ScrollArea className="h-64 w-full rounded-lg border">
                <div className="flex flex-col divide-y">
                  {loading ? (
                    Array.from({ length: 3 }, (_, i) => (
                      <div key={i} className="flex items-center gap-3 p-3">
                        <Skeleton className="size-4 rounded" />
                        <div className="flex flex-1 flex-col gap-2">
                          <Skeleton className="h-4 w-2/3" />
                          <Skeleton className="h-3 w-1/2" />
                        </div>
                        <Skeleton className="h-5 w-14 rounded-full" />
                      </div>
                    ))
                  ) : paginatedTasks.length === 0 ? (
                    <div className="flex h-56 items-center justify-center text-sm text-muted-foreground">
                      No hay tareas que coincidan con el filtro actual.
                    </div>
                  ) : (
                    paginatedTasks.map((task) => (
                      <ContextMenu key={task.id}>
                        <ContextMenuTrigger className="flex items-start gap-3 p-3 transition-colors hover:bg-muted/40">
                          <Checkbox
                            id={`task-${task.id}`}
                            checked={task.done}
                            onCheckedChange={() => toggleTask(task.id)}
                            className="mt-0.5"
                          />
                          <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                            <label
                              htmlFor={`task-${task.id}`}
                              className={`cursor-pointer text-sm font-medium ${
                                task.done
                                  ? "text-muted-foreground line-through"
                                  : ""
                              }`}
                            >
                              {task.title}
                            </label>
                            <p className="truncate text-xs text-muted-foreground">
                              {task.notes}
                            </p>
                          </div>

                          <div className="flex items-center gap-2">
                            <Badge variant={priorityBadgeVariant(task.priority)}>
                              {task.priority}
                            </Badge>
                            <Toggle
                              size="sm"
                              pressed={task.starred}
                              onPressedChange={() => toggleStar(task.id)}
                              aria-label="Destacar tarea"
                            >
                              <StarIcon
                                className={
                                  task.starred
                                    ? "fill-amber-400 text-amber-400"
                                    : ""
                                }
                              />
                            </Toggle>
                          </div>
                        </ContextMenuTrigger>

                        <ContextMenuContent className="w-48">
                          <ContextMenuGroup>
                            <ContextMenuLabel>Opciones</ContextMenuLabel>
                            <ContextMenuItem
                              onClick={() => toggleTask(task.id)}
                            >
                              {task.done
                                ? "Marcar como pendiente"
                                : "Marcar como hecha"}
                            </ContextMenuItem>
                            <ContextMenuItem
                              onClick={() => setTaskPriority(task.id, "high")}
                            >
                              Prioridad alta
                            </ContextMenuItem>
                            <ContextMenuItem
                              onClick={() => setTaskPriority(task.id, "low")}
                            >
                              Prioridad baja
                            </ContextMenuItem>
                          </ContextMenuGroup>
                          <ContextMenuSeparator />
                          <ContextMenuItem
                            variant="destructive"
                            onClick={() => deleteTask(task.id)}
                          >
                            Eliminar tarea
                          </ContextMenuItem>
                        </ContextMenuContent>
                      </ContextMenu>
                    ))
                  )}
                </div>
              </ScrollArea>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">
                    Página {safePage} de {totalPages}
                  </span>
                  <Pagination className="mx-0 w-auto justify-end">
                    <PaginationContent>
                      <PaginationItem>
                        <PaginationPrevious
                          href="#"
                          onClick={(e) => {
                            e.preventDefault()
                            if (safePage > 1) setPage(safePage - 1)
                          }}
                          className={
                            safePage === 1
                              ? "pointer-events-none opacity-50"
                              : ""
                          }
                        />
                      </PaginationItem>
                      {Array.from({ length: totalPages }, (_, i) => {
                        const pageNum = i + 1
                        return (
                          <PaginationItem key={pageNum}>
                            <PaginationLink
                              href="#"
                              isActive={safePage === pageNum}
                              onClick={(e) => {
                                e.preventDefault()
                                setPage(pageNum)
                              }}
                            >
                              {pageNum}
                            </PaginationLink>
                          </PaginationItem>
                        )
                      })}
                      <PaginationItem>
                        <PaginationNext
                          href="#"
                          onClick={(e) => {
                            e.preventDefault()
                            if (safePage < totalPages) setPage(safePage + 1)
                          }}
                          className={
                            safePage === totalPages
                              ? "pointer-events-none opacity-50"
                              : ""
                          }
                        />
                      </PaginationItem>
                    </PaginationContent>
                  </Pagination>
                </div>
              )}
            </TabsContent>

            {/* TAB 2: QUICK NOTE */}
            <TabsContent value="notes" className="pt-2">
              <form
                onSubmit={handleSaveNote}
                className="flex flex-col gap-3 rounded-lg border p-4"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">
                    Registrar nota del proyecto
                  </span>
                  <Popover>
                    <PopoverTrigger
                      render={
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon-sm"
                          aria-label="Ayuda sobre notas"
                        />
                      }
                    >
                      <HelpCircleIcon />
                    </PopoverTrigger>
                    <PopoverContent align="end">
                      <PopoverHeader>
                        <PopoverTitle>Notas rápidas</PopoverTitle>
                        <PopoverDescription>
                          Las notas se confirman mediante el sistema global de
                          Toast configurado en main.tsx.
                        </PopoverDescription>
                      </PopoverHeader>
                    </PopoverContent>
                  </Popover>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <Input
                    placeholder="Título de la nota"
                    value={noteTitle}
                    onChange={(e) => setNoteTitle(e.target.value)}
                  />
                  <Select
                    items={NOTE_CATEGORIES}
                    value={noteCategory}
                    onValueChange={setNoteCategory}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Categoría" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectLabel>Categoría</SelectLabel>
                        {NOTE_CATEGORIES.map((item) => (
                          <SelectItem key={item.value} value={item.value}>
                            {item.label}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </div>

                <Textarea
                  placeholder="Escribe tus apuntes o decisiones técnicas..."
                  value={noteBody}
                  onChange={(e) => setNoteBody(e.target.value)}
                />

                <div className="flex justify-end">
                  <Button type="submit">Guardar nota</Button>
                </div>
              </form>
            </TabsContent>

            {/* TAB 3: GUIDE */}
            <TabsContent value="guide" className="flex flex-col gap-4 pt-2">
              <Accordion multiple className="w-full rounded-lg border px-3">
                <AccordionItem value="g1">
                  <AccordionTrigger>
                    ¿Cómo se combinan los componentes aquí?
                  </AccordionTrigger>
                  <AccordionContent>
                    Todos comparten los mismos tokens de color, radios y estilos
                    de foco definidos en Tailwind CSS, logrando una interfaz
                    coherente sin CSS personalizado extra.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="g2">
                  <AccordionTrigger>
                    ¿Cómo interactúan los portales y providers?
                  </AccordionTrigger>
                  <AccordionContent>
                    Toaster y TooltipProvider están montados en main.tsx, por lo
                    que cualquier diálogo, menú o formulario puede disparar
                    notificaciones y tooltips desde cualquier nivel.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>

              <Collapsible
                open={componentsOpen}
                onOpenChange={setComponentsOpen}
                className="flex w-full flex-col gap-2 rounded-lg border p-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">
                    Componentes integrados en este panel
                  </span>
                  <CollapsibleTrigger
                    render={<Button variant="ghost" size="icon-sm" />}
                  >
                    <ChevronsUpDownIcon className="size-4" />
                    <span className="sr-only">Mostrar lista</span>
                  </CollapsibleTrigger>
                </div>
                <CollapsibleContent className="flex flex-wrap gap-1.5 pt-1">
                  {[
                    "Card",
                    "Breadcrumb",
                    "Avatar",
                    "HoverCard",
                    "Tooltip",
                    "Sheet",
                    "DropdownMenu",
                    "Tabs",
                    "Progress",
                    "Alert",
                    "Input",
                    "ToggleGroup",
                    "Dialog",
                    "Select",
                    "Textarea",
                    "AlertDialog",
                    "ScrollArea",
                    "Skeleton",
                    "ContextMenu",
                    "Checkbox",
                    "Badge",
                    "Toggle",
                    "Pagination",
                    "Popover",
                    "Accordion",
                    "Collapsible",
                    "Switch",
                    "Slider",
                    "RadioGroup",
                    "Toast",
                  ].map((name) => (
                    <Badge key={name} variant="outline">
                      {name}
                    </Badge>
                  ))}
                </CollapsibleContent>
              </Collapsible>
            </TabsContent>
          </Tabs>
        </CardContent>

        <CardFooter className="justify-between text-xs text-muted-foreground">
          <span>Atajo de teclado: presiona D para alternar modo oscuro</span>
          <Dialog>
            <DialogTrigger render={<Button variant="link" size="sm" />}>
              Acerca de este demo
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>shadcn-ui Showcase</DialogTitle>
                <DialogDescription>
                  Este panel une los 30 componentes que has ido instalando en el
                  proyecto en un flujo real de gestión de tareas.
                </DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <DialogClose render={<Button />}>Cerrar</DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </CardFooter>
      </Card>
    </section>
  )
}
