"use client"

import type { ReactNode } from "react"
import { motion } from "framer-motion"
import { ANIMATION } from "@/config"

interface RevealProps {
  children: ReactNode
  delay?: number
  className?: string
}

export function Reveal({ children, delay = 0, className }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: ANIMATION.revealDistancePx }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: ANIMATION.viewportAmount }}
      transition={{ duration: ANIMATION.revealDuration, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
