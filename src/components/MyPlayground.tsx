"use client"

import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export function MyPlayground() {
  return (
    <section className="flex w-full max-w-4xl flex-col gap-4">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between gap-2">
            <CardTitle>Tu espacio de práctica</CardTitle>
            <Badge variant="outline">Página 3</Badge>
          </div>
          <CardDescription>
            Este espacio está reservado para que construyas tu propio proyecto
            con shadcn-ui paso a paso.
          </CardDescription>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          Puedes editar el archivo{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 text-xs text-foreground">
            src/components/MyPlayground.tsx
          </code>{" "}
          para comenzar a agregar tus propios componentes y diseños.
        </CardContent>
      </Card>
    </section>
  )
}
