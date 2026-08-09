import { Nav } from "@/components/appui/nav"
import { BottomTabBar } from "@/components/appui/bottom-tab-bar"
import { SiteFooter } from "@/components/appui/site-footer"
import HeroSection from "@/components/sections/hero-section"
import AboutSection from "@/components/sections/about-section"
import StackSection from "@/components/sections/stack-section"
import ExperienceSection from "@/components/sections/experience-section"
import ProjectsSection from "@/components/sections/projects-section"
import ContactSection from "@/components/sections/contact-section"

export default function HomePage() {
  return (
    <>
      <Nav />
      <main>
        <HeroSection />
        <AboutSection />
        <StackSection />
        <ExperienceSection />
        <ProjectsSection />
        <ContactSection />
      </main>
      <SiteFooter />
      <BottomTabBar />
    </>
  )
}
