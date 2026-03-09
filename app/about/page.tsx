export const dynamic = 'force-dynamic';

import HeroAurora from "@/components/HeroAurora"
import FeaturesCards3D from "@/components/FeaturesCards3D"
import CTAVortex from "@/components/CTAVortex"
import FooterMultiColumn from "@/components/FooterMultiColumn"
import NavbarSticky from "@/components/NavbarSticky"

export default function AboutPage() {
  return (
    <main className="bg-background text-foreground">
      <NavbarSticky
        logo="Pulse"
        navItems={[
          { label: "Home", href: "/" },
          { label: "Features", href: "/#features" },
          { label: "Testimonials", href: "/#testimonials" },
          { label: "Pricing", href: "/#pricing" },
          { label: "FAQ", href: "/#faq" },
          { label: "About", href: "/about" },
          { label: "Contact", href: "/contact" },
        ]}
        ctaLabel="Get Started Free"
        ctaHref="/#pricing"
      />

      <HeroAurora
        title="Built for clarity, designed for action."
        subtitle="Pulse is a simple landing-page system that helps you say less, prove more, and guide visitors to one decision."
        primaryCta={{ label: "See Pricing", href: "/#pricing" }}
        secondaryCta={{ label: "Contact", href: "/contact" }}
      />

      <FeaturesCards3D
        badge="Why Pulse exists"
        title="Most landing pages fail because they try to do too much."
        subtitle="Pulse keeps the structure tight so your offer is easy to understand."
        features={[
          { icon: "Target", title: "One goal per section", description: "Each block has a single primary CTA to reduce cognitive load." },
          { icon: "ShieldCheck", title: "Proof over claims", description: "Logos, metrics, and testimonials appear early to build trust fast." },
          { icon: "Eye", title: "Readable by default", description: "Large type, generous spacing, and high contrast for quick scanning." },
        ]}
      />

      <CTAVortex
        title="Want a landing page that stays focused?"
        subtitle="Use Pulse to ship a clean message, strong proof, and a clear next step."
        ctaLabel="Get Started Free"
        ctaHref="/#pricing"
        secondaryCtaLabel="Contact"
        secondaryCtaHref="/contact"
      />

      <FooterMultiColumn
        brand="Pulse"
        description="Conversion-first landing pages."
        columns={[
          {
            title: "Product",
            links: [
              { label: "Features", href: "/#features" },
              { label: "Pricing", href: "/#pricing" },
              { label: "FAQ", href: "/#faq" },
            ],
          },
          {
            title: "Company",
            links: [
              { label: "About", href: "/about" },
              { label: "Contact", href: "/contact" },
            ],
          },
          {
            title: "Legal",
            links: [
              { label: "Privacy Policy", href: "/privacy" },
              { label: "Terms", href: "/terms" },
            ],
          },
        ]}
        copyright="© 2026 Pulse Studio. All rights reserved."
      />
    </main>
  )
}
