"use client"

import { ChevronDown, Download } from "lucide-react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Container } from "@/components/appui/container"
import { Reveal } from "@/components/appui/reveal"
import { CursorBlink } from "@/components/appui/cursor-blink"
import { StatusBadge } from "@/components/appui/status-badge"
import { HERO_TERMINAL_LINES, HERO_HEADLINE, HERO_SUBHEAD, IDENTITY, STATUS_LABELS } from "@/constant"
import { ANIMATION } from "@/config"
import { scrollToSection } from "@/lib/utils"

export default function HeroSection() {
  return (
    <section id="hero" className="bg-signal-grid relative flex min-h-screen flex-col justify-center pt-16">
      <Container className="py-14 sm:py-20">
        <div className="mb-6 space-y-2 font-mono text-xs sm:mb-10 sm:text-sm">
          {HERO_TERMINAL_LINES.map((line, index) => (
            <Reveal key={line.prompt} delay={index * ANIMATION.staggerStepSeconds} className={index > 0 ? "hidden sm:block" : undefined}>
              <div className="text-signal-ink-dim">
                <span className="text-signal-cyan">$</span> {line.prompt}
              </div>
              <div className="pl-4 text-signal-ink-dim/80">
                <span className="text-signal-ink-faint">{">"}</span> {line.response}
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={HERO_TERMINAL_LINES.length * ANIMATION.staggerStepSeconds}>
          <h1 className="text-4xl font-extrabold leading-[1.15] tracking-tight text-signal-ink sm:text-6xl sm:leading-[1.05] md:text-7xl">
            {HERO_HEADLINE.map((line, index) => {
              const isLast = index === HERO_HEADLINE.length - 1
              return (
                <span key={line} className="inline sm:block">
                  {line}
                  {!isLast && " "}
                  {isLast && <CursorBlink className="ml-2 hidden sm:inline-block" />}
                </span>
              )
            })}
          </h1>
        </Reveal>

        <Reveal delay={(HERO_TERMINAL_LINES.length + 1) * ANIMATION.staggerStepSeconds}>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-signal-ink-dim sm:mt-8 sm:text-lg md:text-xl">{HERO_SUBHEAD}</p>
        </Reveal>

        <Reveal delay={(HERO_TERMINAL_LINES.length + 2) * ANIMATION.staggerStepSeconds}>
          <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <Button onClick={() => scrollToSection("work")} className="w-full gap-2 font-mono text-sm sm:w-auto">
              view work
            </Button>
            <Button asChild variant="outline" className="w-full gap-2 border-border font-mono text-sm sm:w-auto">
              <a href={IDENTITY.resumePath} download={IDENTITY.resumeFileName} target="_blank" rel="noopener noreferrer">
                <Download className="h-4 w-4" />
                resume.pdf
              </a>
            </Button>
            <Button onClick={() => scrollToSection("contact")} variant="ghost" className="w-full font-mono text-sm text-signal-ink-dim sm:w-auto">
              contact →
            </Button>
          </div>

          <div className="mt-8 flex flex-col items-start gap-2 font-mono text-xs text-signal-ink-dim sm:mt-10 sm:flex-row sm:items-center sm:gap-4">
            <StatusBadge label={STATUS_LABELS.openToConversations} />
            <span className="hidden text-signal-ink-faint sm:inline">/</span>
            <span>
              currently @ <span className="text-signal-ink">{IDENTITY.company}</span>
            </span>
          </div>
        </Reveal>
      </Container>

      <motion.button
        onClick={() => scrollToSection("about")}
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-signal-ink-dim transition-colors hover:text-signal-amber"
        aria-label="Scroll to about section"
      >
        <ChevronDown className="h-6 w-6" />
      </motion.button>
    </section>
  )
}
