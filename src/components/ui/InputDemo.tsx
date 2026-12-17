"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { toast } from "@/components/ui/toast"

export function InputDemo() {
  const [email, setEmail] = useState("")

  function handleSubscribe(e: React.FormEvent) {
    e.preventDefault()
    if (!email.trim()) {
      toast.add({
        title: "Email required",
        description: "Please enter an email address first.",
        type: "warning",
      })
      return
    }
    toast.add({
      title: "Subscribed!",
      description: `Added ${email} to the newsletter.`,
      type: "success",
    })
    setEmail("")
  }

  return (
    <form onSubmit={handleSubscribe} className="flex w-full items-center gap-2">
      <Input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <Button type="submit" variant="outline">
        Subscribe
      </Button>
    </form>
  )
}
