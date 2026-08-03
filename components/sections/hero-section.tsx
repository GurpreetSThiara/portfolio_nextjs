"use client"

import { ChevronDown, Download } from "lucide-react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Container } from "@/components/appui/container"
import { Reveal } from "@/components/appui/reveal"
import { CursorBlink } from "@/components/appui/cursor-blink"
import { StatusBadge } from "@/components/appui/status-badge"
import { HERO_TERMINAL_LINES, HERO_HEADLINE, HERO_SUBHEAD, IDENTITY } from "@/constant"
import { ANIMATION } from "@/config"
import { scrollToSection } from "@/lib/utils"

export default function HeroSection() {
  return (
    <section id="hero" className="bg-signal-grid relative flex min-h-screen flex-col justify-center pt-16">
      <Container className="py-20">
        <div className="mb-10 space-y-2 font-mono text-sm">
          {HERO_TERMINAL_LINES.map((line, index) => (
            <Reveal key={line.prompt} delay={index * ANIMATION.staggerStepSeconds}>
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
          <h1 className="text-5xl font-extrabold leading-[1.05] tracking-tight text-signal-ink sm:text-6xl md:text-8xl">
            {HERO_HEADLINE.map((line, index) => (
              <span key={line} className="block">
                {line}
                {index === HERO_HEADLINE.length - 1 && <CursorBlink className="ml-2" />}
              </span>
            ))}
          </h1>
        </Reveal>

        <Reveal delay={(HERO_TERMINAL_LINES.length + 1) * ANIMATION.staggerStepSeconds}>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-signal-ink-dim md:text-xl">{HERO_SUBHEAD}</p>
        </Reveal>

        <Reveal delay={(HERO_TERMINAL_LINES.length + 2) * ANIMATION.staggerStepSeconds}>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Button onClick={() => scrollToSection("work")} className="gap-2 font-mono text-sm">
              view work
            </Button>
            <Button asChild variant="outline" className="gap-2 border-border font-mono text-sm">
              <a href={IDENTITY.resumePath} download={IDENTITY.resumeFileName} target="_blank" rel="noopener noreferrer">
                <Download className="h-4 w-4" />
                resume.pdf
              </a>
            </Button>
            <Button onClick={() => scrollToSection("contact")} variant="ghost" className="font-mono text-sm text-signal-ink-dim">
              contact →
            </Button>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4 font-mono text-xs text-signal-ink-dim">
            <StatusBadge label="available for work" />
            <span className="text-signal-ink-faint">/</span>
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
