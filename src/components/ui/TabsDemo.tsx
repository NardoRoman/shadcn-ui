"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"

export function TabsDemo() {
  const [tab, setTab] = useState("account")

  return (
    <div className="flex w-full flex-col items-start gap-3">
      <Button
        variant="outline"
        onClick={() =>
          setTab((prev) => (prev === "account" ? "password" : "account"))
        }
      >
        Switch Tab
      </Button>

      <Tabs value={tab} onValueChange={setTab} className="w-full">
        <TabsList>
          <TabsTrigger value="account">Account</TabsTrigger>
          <TabsTrigger value="password">Password</TabsTrigger>
        </TabsList>
        <TabsContent value="account" className="rounded-lg border p-3">
          <p className="font-medium">Account settings</p>
          <p className="text-xs text-muted-foreground">
            Manage your profile information and preferences here.
          </p>
        </TabsContent>
        <TabsContent value="password" className="rounded-lg border p-3">
          <p className="font-medium">Password settings</p>
          <p className="text-xs text-muted-foreground">
            Update your password and security options here.
          </p>
        </TabsContent>
      </Tabs>
    </div>
  )
}
