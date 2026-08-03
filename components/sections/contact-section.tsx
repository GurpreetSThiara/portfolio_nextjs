import { Container } from "@/components/appui/container"
import { SectionHeading } from "@/components/appui/section-heading"
import { Reveal } from "@/components/appui/reveal"
import { SocialLinks } from "@/components/appui/social-links"
import { ContactForm } from "@/components/appui/contact-form"
import { CONTACT_METHODS } from "@/constant"

export default function ContactSection() {
  return (
    <section id="contact" className="border-t border-border py-24 md:py-32">
      <Container>
        <SectionHeading
          index="05"
          kicker="contact"
          title="Let's ship something."
          description="Available for select frontend / SaaS UI contract work."
        />

        <div className="grid gap-12 md:grid-cols-12">
          <div className="space-y-10 md:col-span-5">
            <Reveal className="space-y-3">
              {CONTACT_METHODS.map((method) => (
                <a
                  key={method.id}
                  href={method.href}
                  className="group flex items-center gap-4 border border-border bg-signal-surface p-4 transition-colors hover:border-signal-amber/40 hover:bg-signal-surface-hover"
                >
                  <method.icon className="h-5 w-5 shrink-0 text-signal-amber" />
                  <div>
                    <div className="font-mono text-xs text-signal-ink-dim">--{method.label}</div>
                    <div className="font-mono text-sm text-signal-ink">{method.value}</div>
                  </div>
                </a>
              ))}
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mb-3 font-mono text-xs text-signal-ink-dim">
                <span className="text-signal-cyan">{"// "}</span>elsewhere
              </div>
              <SocialLinks variant="cards" />
            </Reveal>
          </div>

          <Reveal delay={0.15} className="md:col-span-7">
            <ContactForm />
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
