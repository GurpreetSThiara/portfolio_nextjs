import { Container } from "@/components/appui/container"
import { SocialLinks } from "@/components/appui/social-links"
import { IDENTITY } from "@/constant"

export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border pb-24 pt-10 md:pb-10">
      <Container className="flex flex-col items-center gap-6 sm:flex-row sm:justify-between">
        <p className="font-mono text-sm text-signal-ink-dim">
          gurpreet@thiara<span className="text-signal-ink-faint">:~$</span> echo &quot;thanks for reading&quot;
        </p>
        <SocialLinks variant="inline" />
      </Container>
      <Container className="mt-6">
        <p className="font-mono text-xs text-signal-ink-faint">
          © {year} {IDENTITY.name}. Built with Next.js &amp; Tailwind CSS.
        </p>
      </Container>
    </footer>
  )
}
