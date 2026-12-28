# Guía práctica paso a paso de shadcn-ui (Página 3)

Esta guía está diseñada específicamente para **tu proyecto actual** (`React 19 + Vite + Tailwind CSS v4 + Base UI + shadcn-ui estilo base-nova`) y te llevará paso a paso para construir tu propia aplicación en `src/components/MyPlayground.tsx` (la **Página 3** de tu app).

---

## 1. Cómo funciona shadcn-ui en ESTE proyecto (léelo primero)

Antes de escribir código, entender estas **4 reglas clave** te ahorrará el 90% de los errores más comunes:

### Regla 1: Tú eres dueño del código de los componentes
Cuando corres `npx shadcn add <componente>`, no se instala un paquete oculto: el CLI copia el archivo `.tsx` directamente en `src/components/ui/`. Puedes abrir cualquier archivo ahí para ver qué props acepta o modificar sus estilos con Tailwind.

### Regla 2: Este proyecto usa **Base UI** (`render` en lugar de `asChild`)
> **¡Muy importante!** La mayoría de tutoriales viejos de shadcn-ui en internet usan Radix UI con `asChild`. Tu proyecto usa la versión moderna con **Base UI (`@base-ui/react`)**, donde se usa la prop **`render`**.

```tsx
// ❌ NO funciona aquí (sintaxis vieja de Radix):
<DialogTrigger asChild>
  <Button variant="outline">Abrir</Button>
</DialogTrigger>

// ✅ SÍ funciona aquí (sintaxis de Base UI en tu proyecto):
<DialogTrigger render={<Button variant="outline" />}>
  Abrir
</DialogTrigger>
```

Lo mismo aplica para:
* `DialogTrigger`, `DialogClose`
* `SheetTrigger`, `SheetClose`
* `AlertDialogTrigger`
* `PopoverTrigger`
* `TooltipTrigger`
* `HoverCardTrigger`
* `DropdownMenuTrigger`
* `CollapsibleTrigger`
* `BreadcrumbLink`

### Regla 3: Providers globales en `src/main.tsx`
Algunos componentes necesitan un **Provider** en la raíz de la app para funcionar desde cualquier pantalla. En tu `src/main.tsx` ya tienes montados los tres esenciales:
1. `<ThemeProvider>` → controla el modo claro/oscuro (puedes presionar la tecla **`D`** en cualquier momento para cambiar de tema).
2. `<Toaster>` → muestra los toasts disparados con `toast.add(...)`.
3. `<TooltipProvider>` → habilita todos los `<Tooltip>` de la app.

### Regla 4: Tokens de color y Flexbox
* Usa siempre los colores semánticos del tema en vez de colores fijos para que todo funcione automático en modo claro y oscuro:
  * Fondos: `bg-background`, `bg-card`, `bg-muted`, `bg-popover`
  * Textos: `text-foreground`, `text-muted-foreground`, `text-destructive`
  * Bordes: `border`, `border-input`
* Cuando uses `flex flex-col`, agrega `items-start` si **no** quieres que los botones se estiren al 100% del ancho.

---

## 2. Hoja de referencia rápida de tus componentes instalados

Aquí tienes la sintaxis exacta que funciona en tu proyecto para los componentes más usados:

### Botón (`@/components/ui/button`)
```tsx
<Button>Principal</Button>
<Button variant="outline">Con borde</Button>
<Button variant="secondary">Secundario</Button>
<Button variant="ghost">Fantasma</Button>
<Button variant="destructive">Peligro</Button>
<Button size="sm">Pequeño</Button>
<Button size="icon"><PlusIcon /></Button>
```

### Tarjeta (`@/components/ui/card`)
```tsx
<Card>
  <CardHeader>
    <CardTitle>Título</CardTitle>
    <CardDescription>Subtítulo descriptivo</CardDescription>
    <CardAction>
      <Badge>Opcional a la derecha</Badge>
    </CardAction>
  </CardHeader>
  <CardContent>Contenido principal</CardContent>
  <CardFooter>Pie de tarjeta</CardFooter>
</Card>
```

### Notificaciones Toast (`@/components/ui/toast`)
```tsx
import { toast } from "@/components/ui/toast"

// Tipos disponibles: "success" | "info" | "warning" | "error" | "loading"
toast.add({
  title: "Guardado",
  description: "Tu cambio se aplicó correctamente.",
  type: "success",
})
```

### Select (`@/components/ui/select`)
> **Truco de Base UI:** Pasa `items={OPCIONES}` al `<Select>` para que `<SelectValue />` muestre el texto bonito (`label`) y no el `value` crudo. Y pon `<SelectLabel>` siempre dentro de `<SelectGroup>`.

```tsx
const CATEGORIAS = [
  { label: "Comida", value: "comida" },
  { label: "Transporte", value: "transporte" },
]

const [categoria, setCategoria] = useState<string | null>("comida")

<Select items={CATEGORIAS} value={categoria} onValueChange={setCategoria}>
  <SelectTrigger className="w-full">
    <SelectValue placeholder="Elige una categoría" />
  </SelectTrigger>
  <SelectContent>
    <SelectGroup>
      <SelectLabel>Categorías</SelectLabel>
      {CATEGORIAS.map((item) => (
        <SelectItem key={item.value} value={item.value}>
          {item.label}
        </SelectItem>
      ))}
    </SelectGroup>
  </SelectContent>
</Select>
```

### Slider (`@/components/ui/slider`)
> **Truco de Base UI:** Pasa el valor dentro de un arreglo (`value={[numero]}`) para tener un solo deslizador.

```tsx
const [presupuesto, setPresupuesto] = useState(500)

<Slider
  value={[presupuesto]}
  onValueChange={(v) => setPresupuesto(Array.isArray(v) ? v[0] : v)}
  min={100}
  max={2000}
  step={50}
/>
```

### Progress (`@/components/ui/progress`)
```tsx
<Progress value={65} className="w-full">
  <ProgressLabel>Progreso</ProgressLabel>
  <ProgressValue />
</Progress>
```

### Dialog / Modal (`@/components/ui/dialog`)
```tsx
const [open, setOpen] = useState(false)

<Dialog open={open} onOpenChange={setOpen}>
  <DialogTrigger render={<Button />}>Abrir modal</DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Título del modal</DialogTitle>
      <DialogDescription>Explicación breve.</DialogDescription>
    </DialogHeader>
    {/* Contenido o formulario */}
    <DialogFooter showCloseButton>
      <Button onClick={() => setOpen(false)}>Aceptar</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>
```

### AlertDialog / Confirmación (`@/components/ui/alert-dialog`)
> **Nota:** `AlertDialogCancel` cierra solo el modal, pero `AlertDialogAction` es un botón normal: cierra el diálogo llamando a `setOpen(false)` dentro de su `onClick`.

```tsx
const [open, setOpen] = useState(false)

<AlertDialog open={open} onOpenChange={setOpen}>
  <AlertDialogTrigger render={<Button variant="destructive" />}>
    Eliminar todo
  </AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>¿Estás seguro?</AlertDialogTitle>
      <AlertDialogDescription>No se puede deshacer.</AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel>Cancelar</AlertDialogCancel>
      <AlertDialogAction
        variant="destructive"
        onClick={() => {
          // tu lógica aquí
          setOpen(false)
        }}
      >
        Confirmar
      </AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>
```

---

## 3. Proyecto guiado: Control de Gastos Personales

Vas a construir un **Control de Gastos Personales** en `src/components/MyPlayground.tsx`.
Cada paso construye sobre el anterior y puedes probar el resultado en tu navegador al terminar cada uno.

### Lo que vas a construir:
1. Un resumen con tu **presupuesto mensual**, cuánto llevas gastado y una barra de **progreso** (`Card`, `Badge`, `Progress`).
2. Un **modal** para registrar nuevos gastos con nombre, monto y categoría (`Dialog`, `Input`, `Select`, `Button`, `Toast`).
3. Una **lista desplazable** de tus gastos con filtro por categoría (`ScrollArea`, `Tabs`, `Badge`).
4. Una **alerta automática** cuando superas el 80% de tu presupuesto (`Alert`).
5. Un **panel lateral** para ajustar tu presupuesto mensual con un deslizador (`Sheet`, `Slider`).
6. Confirmación antes de **borrar todos los gastos** (`AlertDialog`).

---

### Paso 1: Estructura base y datos iniciales

Abre `src/components/MyPlayground.tsx` y reemplaza su contenido con la estructura base. Aquí definimos el tipo `Expense` (gasto), las categorías y los primeros estados.

```tsx
"use client"

import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@/components/ui/progress"

type Category = "comida" | "transporte" | "entretenimiento" | "otros"

type Expense = {
  id: string
  title: string
  amount: number
  category: Category
}

const CATEGORIES = [
  { label: "Comida", value: "comida" },
  { label: "Transporte", value: "transporte" },
  { label: "Entretenimiento", value: "entretenimiento" },
  { label: "Otros", value: "otros" },
]

const INITIAL_EXPENSES: Expense[] = [
  { id: "1", title: "Café y desayuno", amount: 120, category: "comida" },
  { id: "2", title: "Uber al trabajo", amount: 95, category: "transporte" },
  { id: "3", title: "Suscripción streaming", amount: 199, category: "entretenimiento" },
]

export function MyPlayground() {
  const [expenses, setExpenses] = useState<Expense[]>(INITIAL_EXPENSES)
  const [budget, setBudget] = useState(1000)

  // Cálculos derivados
  const totalSpent = expenses.reduce((sum, item) => sum + item.amount, 0)
  const remaining = budget - totalSpent
  const percentage = Math.min(100, Math.round((totalSpent / budget) * 100))

  return (
    <section className="flex w-full max-w-4xl flex-col gap-6">
      <Card>
        <CardHeader className="border-b">
          <CardTitle>Control de Gastos</CardTitle>
          <CardDescription>
            Presupuesto: ${budget} · Gastado: ${totalSpent} · Disponible: $
            {Math.max(0, remaining)}
          </CardDescription>
          <CardAction>
            <Badge variant={remaining < 0 ? "destructive" : "secondary"}>
              {remaining < 0 ? "Excedido" : `${percentage}% usado`}
            </Badge>
          </CardAction>
        </CardHeader>

        <CardContent className="flex flex-col gap-4">
          <Progress value={percentage} className="w-full">
            <ProgressLabel>Uso del presupuesto mensual</ProgressLabel>
            <ProgressValue />
          </Progress>

          {/* Aquí agregaremos la lista y controles en los siguientes pasos */}
          <p className="text-sm text-muted-foreground">
            Tienes {expenses.length} gastos registrados.
          </p>
        </CardContent>
      </Card>
    </section>
  )
}
```

**Prueba en el navegador:** Ve a la **Página 3**. Deberías ver la tarjeta con el resumen (`$414` gastado de `$1000`) y la barra de progreso al `41%`.

---

### Paso 2: Mostrar la lista de gastos con `ScrollArea` y botón para eliminar

Ahora reemplaza el `<p>Tienes ... gastos registrados.</p>` por una lista con `ScrollArea` donde cada gasto muestra su nombre, categoría (`Badge`), monto y un botón para borrarlo.

1. **Agrega estos imports arriba:**
```tsx
import { Trash2Icon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { toast } from "@/components/ui/toast"
```

2. **Agrega esta función dentro de `MyPlayground`** (debajo de `percentage`):
```tsx
  function handleDelete(id: string) {
    setExpenses((prev) => prev.filter((item) => item.id !== id))
    toast.add({
      title: "Gasto eliminado",
      type: "info",
    })
  }
```

3. **Reemplaza el `<p>` dentro de `<CardContent>` por:**
```tsx
          <ScrollArea className="h-64 w-full rounded-lg border">
            <div className="flex flex-col divide-y">
              {expenses.length === 0 ? (
                <div className="flex h-56 items-center justify-center text-sm text-muted-foreground">
                  No hay gastos registrados todavía.
                </div>
              ) : (
                expenses.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-3 p-3"
                  >
                    <div className="flex flex-col gap-0.5">
                      <span className="text-sm font-medium">{item.title}</span>
                      <Badge variant="outline" className="w-fit">
                        {item.category}
                      </Badge>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="text-sm font-semibold tabular-nums">
                        ${item.amount}
                      </span>
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        onClick={() => handleDelete(item.id)}
                        aria-label="Eliminar gasto"
                      >
                        <Trash2Icon className="text-muted-foreground" />
                      </Button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </ScrollArea>
```

**Prueba en el navegador:** Borra un gasto con el icono de bote de basura. Verás que el total, la barra de progreso y el toast se actualizan solos.

---

### Paso 3: Agregar nuevos gastos con `Dialog`, `Input` y `Select`

Ahora vamos a crear el botón **"+ Agregar gasto"** que abre un modal con formulario.

1. **Agrega estos imports:**
```tsx
import { PlusIcon } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
```

2. **Agrega estos estados dentro de `MyPlayground`:**
```tsx
  const [dialogOpen, setDialogOpen] = useState(false)
  const [title, setTitle] = useState("")
  const [amount, setAmount] = useState("")
  const [category, setCategory] = useState<string | null>("comida")
```

3. **Agrega la función para guardar:**
```tsx
  function handleAddExpense(e: React.FormEvent) {
    e.preventDefault()
    const numericAmount = Number(amount)

    if (!title.trim() || Number.isNaN(numericAmount) || numericAmount <= 0) {
      toast.add({
        title: "Datos inválidos",
        description: "Escribe un concepto y un monto mayor a 0.",
        type: "warning",
      })
      return
    }

    const newExpense: Expense = {
      id: String(Date.now()),
      title: title.trim(),
      amount: numericAmount,
      category: (category as Category) || "otros",
    }

    setExpenses((prev) => [newExpense, ...prev])
    setTitle("")
    setAmount("")
    setCategory("comida")
    setDialogOpen(false)

    toast.add({
      title: "Gasto agregado",
      description: `${newExpense.title} — $${newExpense.amount}`,
      type: "success",
    })
  }
```

4. **Agrega el botón + Dialog justo encima de `<ScrollArea>`:**
```tsx
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
              <DialogTrigger render={<Button size="sm" />}>
                <PlusIcon />
                Agregar gasto
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Nuevo gasto</DialogTitle>
                  <DialogDescription>
                    Registra un movimiento para actualizar tu presupuesto.
                  </DialogDescription>
                </DialogHeader>

                <form
                  id="add-expense-form"
                  onSubmit={handleAddExpense}
                  className="flex flex-col gap-3"
                >
                  <Input
                    placeholder="Ej. Cena con amigos"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                  />
                  <Input
                    type="number"
                    placeholder="Monto (ej. 250)"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                  />
                  <Select
                    items={CATEGORIES}
                    value={category}
                    onValueChange={setCategory}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Categoría" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectLabel>Categoría</SelectLabel>
                        {CATEGORIES.map((item) => (
                          <SelectItem key={item.value} value={item.value}>
                            {item.label}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </form>

                <DialogFooter showCloseButton>
                  <Button type="submit" form="add-expense-form">
                    Guardar
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
```

**Prueba en el navegador:** Agrega 2 o 3 gastos nuevos y prueba también intentar guardar con campos vacíos para ver el toast de advertencia.

---

### Paso 4: Alerta automática cuando superas el 80% (`Alert`)

1. **Importa `Alert` y un icono:**
```tsx
import { TriangleAlertIcon } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
```

2. **Coloca este bloque justo debajo de `<Progress>` dentro de `<CardContent>`:**
```tsx
          {percentage >= 80 && (
            <Alert variant={remaining < 0 ? "destructive" : "default"}>
              <TriangleAlertIcon />
              <AlertTitle>
                {remaining < 0
                  ? "¡Presupuesto excedido!"
                  : "Cerca del límite mensual"}
              </AlertTitle>
              <AlertDescription>
                {remaining < 0
                  ? `Te pasaste por $${Math.abs(remaining)} de tu presupuesto.`
                  : `Ya utilizaste el ${percentage}% de tu presupuesto mensual.`}
              </AlertDescription>
            </Alert>
          )}
```

**Prueba en el navegador:** Agrega un gasto de `$500` o más y observa cómo aparece la alerta automáticamente y cambia a color rojo (`variant="destructive"`) si superas `$1000`.

---

### Paso 5: Filtrar gastos por categoría con `Tabs`

1. **Importa `Tabs`:**
```tsx
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
```

2. **Agrega el estado de filtro y calcula la lista filtrada:**
```tsx
  const [selectedTab, setSelectedTab] = useState("todas")

  const visibleExpenses =
    selectedTab === "todas"
      ? expenses
      : expenses.filter((item) => item.category === selectedTab)
```

3. **Coloca `<Tabs>` encima de `<ScrollArea>` y usa `visibleExpenses` en lugar de `expenses` dentro del `.map(...)`:**
```tsx
          <Tabs value={selectedTab} onValueChange={setSelectedTab}>
            <TabsList>
              <TabsTrigger value="todas">Todas</TabsTrigger>
              {CATEGORIES.map((cat) => (
                <TabsTrigger key={cat.value} value={cat.value}>
                  {cat.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
```

---

### Paso 6: Panel lateral (`Sheet`) con `Slider` para cambiar tu presupuesto

1. **Importa `Sheet`, `Slider` y el icono de ajustes:**
```tsx
import { SettingsIcon } from "lucide-react"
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
import { Slider } from "@/components/ui/slider"
```

2. **Coloca este `<Sheet>` junto al botón `"Agregar gasto"` (dentro del mismo `div` de la barra de herramientas):**
```tsx
            <Sheet>
              <SheetTrigger render={<Button variant="outline" size="sm" />}>
                <SettingsIcon />
                Ajustar presupuesto
              </SheetTrigger>
              <SheetContent side="right">
                <SheetHeader>
                  <SheetTitle>Presupuesto mensual</SheetTitle>
                  <SheetDescription>
                    Mueve el deslizador para definir tu límite mensual.
                  </SheetDescription>
                </SheetHeader>

                <div className="flex flex-col gap-3 px-4 py-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium">Límite</span>
                    <span className="font-semibold tabular-nums">
                      ${budget}
                    </span>
                  </div>
                  <Slider
                    value={[budget]}
                    onValueChange={(v) =>
                      setBudget(Array.isArray(v) ? v[0] : v)
                    }
                    min={200}
                    max={5000}
                    step={100}
                  />
                </div>

                <SheetFooter>
                  <SheetClose render={<Button />}>Listo</SheetClose>
                </SheetFooter>
              </SheetContent>
            </Sheet>
```

---

### Paso 7: Confirmar antes de vaciar todo (`AlertDialog`)

1. **Importa `AlertDialog`:**
```tsx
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
```

2. **Agrega el estado `clearOpen`:**
```tsx
  const [clearOpen, setClearOpen] = useState(false)
```

3. **Coloca este `<AlertDialog>` en la barra de herramientas junto a los otros dos botones:**
```tsx
            <AlertDialog open={clearOpen} onOpenChange={setClearOpen}>
              <AlertDialogTrigger
                render={
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={expenses.length === 0}
                  />
                }
              >
                Vaciar lista
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>¿Borrar todos los gastos?</AlertDialogTitle>
                  <AlertDialogDescription>
                    Se eliminarán {expenses.length} gastos de tu historial.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancelar</AlertDialogCancel>
                  <AlertDialogAction
                    variant="destructive"
                    onClick={() => {
                      setExpenses([])
                      setClearOpen(false)
                      toast.add({
                        title: "Historial vaciado",
                        type: "warning",
                      })
                    }}
                  >
                    Sí, borrar todo
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
```

---

## 4. Solución rápida de problemas (por si algo falla)

| Síntoma | Causa probable | Cómo arreglarlo |
| :--- | :--- | :--- |
| Error de TypeScript con `asChild` | Estás usando sintaxis de Radix | Cambia `asChild` por `render={<Button ... />}` |
| `SelectValue` muestra el `value` en minúsculas en vez del `label` | Falta la prop `items` en `<Select>` | Pasa `items={CATEGORIES}` a `<Select>` |
| Error con `SelectLabel` o `DropdownMenuLabel` | Está fuera de un `*Group` | Envuélvelo dentro de `<SelectGroup>` o `<DropdownMenuGroup>` |
| Un botón se estira a todo lo ancho | El padre tiene `flex flex-col` sin `items-start` | Agrega `items-start` al contenedor o `w-fit` al botón |
| VS Code marca errores raros que no existen | Caché vieja del servidor TS | Presiona `Ctrl + Shift + P` → **`TypeScript: Restart TS Server`** |
| Quieres comprobar si hay errores reales de TypeScript | `npm run typecheck` usa `tsconfig.json` vacío | Ejecuta `npx tsc -b` en la terminal |
| Quieres instalar un componente nuevo de shadcn | Aún no existe en `src/components/ui/` | Ejecuta `npx shadcn add <nombre> --yes` |

---

## 5. Retos extra cuando termines los 7 pasos

Cuando tengas el Control de Gastos funcionando, intenta agregar por tu cuenta:
1. **Buscador:** Un `<Input>` para filtrar gastos por nombre además de por categoría.
2. **Notas en cada gasto:** Un `<Textarea>` opcional en el modal y un `<Popover>` o `<HoverCard>` para ver la nota de cada gasto.
3. **Menú contextual:** Envuelve cada gasto en un `<ContextMenu>` para duplicarlo o eliminarlo con clic derecho.
4. **Persistencia:** Guarda `expenses` y `budget` en `localStorage` con `useEffect` para que no se borren al recargar la página.
