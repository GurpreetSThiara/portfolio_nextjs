"use client"

import { useState, type FormEvent } from "react"
import { toast } from "sonner"
import { IDENTITY } from "@/constant"
import { CONTACT_FORM_MESSAGES } from "@/messages"
import { buildMailtoLink } from "@/lib/utils"
import type { ContactFormValues } from "@/types/portfolio"

const INITIAL_VALUES: ContactFormValues = { name: "", email: "", subject: "", message: "" }
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function useContactForm() {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES)

  const updateField = (field: keyof ContactFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const { name, email, subject, message } = values

    if (!name || !email || !subject || !message) {
      toast.error(CONTACT_FORM_MESSAGES.missingFields)
      return
    }
    if (!EMAIL_PATTERN.test(email)) {
      toast.error(CONTACT_FORM_MESSAGES.invalidEmail)
      return
    }

    const body = `${message}\n\n— ${name} (${email})`
    window.open(buildMailtoLink(IDENTITY.email, subject, body), "_blank")
    toast.success(CONTACT_FORM_MESSAGES.success)
    setValues(INITIAL_VALUES)
  }

  return { values, updateField, handleSubmit }
}
