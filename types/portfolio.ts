import type { LucideIcon } from "lucide-react"

export interface NavItem {
  id: string
  label: string
}

export interface TabItem {
  id: string
  label: string
  icon: LucideIcon
}

export type ProjectStatus = "active" | "archived"

export interface Project {
  id: string
  index: string
  name: string
  domain: string
  tagline: string
  problem: string
  solution: string
  tech: string[]
  features: string[]
  liveUrl: string
  sourceUrl: string
  timeline: string
  status: ProjectStatus
}

export interface ExperienceRole {
  title: string
  period: string
  isCurrent: boolean
}

export interface ExperienceEntry {
  id: string
  hash: string
  title: string
  subtitle?: string
  location: string
  period: string
  badge?: string
  roles?: ExperienceRole[]
  summary: string[]
  tech: string[]
}

export interface SkillGroup {
  id: string
  label: string
  items: string[]
}

export interface ContactMethod {
  id: string
  icon: LucideIcon
  label: string
  value: string
  href: string
}

export interface SocialLink {
  id: string
  label: string
  href: string
  handle: string
}

export interface Trait {
  id: string
  icon: LucideIcon
  title: string
  description: string
}

export interface StatItem {
  id: string
  value: string
  label: string
}

export interface ContactFormValues {
  name: string
  email: string
  subject: string
  message: string
}
