"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "@/components/ui/toast"

export function TextareaDemo() {
  const [message, setMessage] = useState("")

  function handleSend(e: React.FormEvent) {
    e.preventDefault()
    if (!message.trim()) {
      toast.add({
        title: "Message required",
        description: "Write something before sending.",
        type: "warning",
      })
      return
    }
    toast.add({
      title: "Message sent",
      description: message.trim(),
      type: "success",
    })
    setMessage("")
  }

  return (
    <form onSubmit={handleSend} className="flex w-full flex-col items-start gap-2">
      <Textarea
        placeholder="Type your message here..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />
      <div className="flex w-full items-center justify-between">
        <Button type="submit" variant="outline">
          Send Message
        </Button>
        <span className="text-xs text-muted-foreground tabular-nums">
          {message.length} chars
        </span>
      </div>
    </form>
  )
}
