"use client"

import { Send } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { useContactForm } from "@/hooks/use-contact-form"

const FIELD_LABEL_CLASS = "mb-2 block font-mono text-xs text-signal-ink-dim"
const FIELD_INPUT_CLASS = "font-mono text-sm placeholder:text-signal-ink-faint"

export function ContactForm() {
  const { values, updateField, handleSubmit } = useContactForm()

  return (
    <form onSubmit={handleSubmit} className="space-y-5 border border-border bg-signal-surface p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={FIELD_LABEL_CLASS}>
            <span className="text-signal-cyan">--</span>name
          </label>
          <Input
            id="name"
            value={values.name}
            onChange={(e) => updateField("name", e.target.value)}
            placeholder="Jane Doe"
            className={FIELD_INPUT_CLASS}
          />
        </div>
        <div>
          <label htmlFor="email" className={FIELD_LABEL_CLASS}>
            <span className="text-signal-cyan">--</span>email
          </label>
          <Input
            id="email"
            type="email"
            value={values.email}
            onChange={(e) => updateField("email", e.target.value)}
            placeholder="jane@company.com"
            className={FIELD_INPUT_CLASS}
          />
        </div>
      </div>

      <div>
        <label htmlFor="subject" className={FIELD_LABEL_CLASS}>
          <span className="text-signal-cyan">--</span>subject
        </label>
        <Input
          id="subject"
          value={values.subject}
          onChange={(e) => updateField("subject", e.target.value)}
          placeholder="Frontend contract inquiry"
          className={FIELD_INPUT_CLASS}
        />
      </div>

      <div>
        <label htmlFor="message" className={FIELD_LABEL_CLASS}>
          <span className="text-signal-cyan">--</span>message
        </label>
        <Textarea
          id="message"
          rows={5}
          value={values.message}
          onChange={(e) => updateField("message", e.target.value)}
          placeholder="Tell me about the project..."
          className={`${FIELD_INPUT_CLASS} resize-none`}
        />
      </div>

      <Button type="submit" className="w-full gap-2 font-mono text-sm sm:w-auto">
        <Send className="h-4 w-4" />
        run ./send.sh
      </Button>
    </form>
  )
}
