export const dynamic = 'force-dynamic';

import HeroAurora from "@/components/HeroAurora"
import FAQAccordion from "@/components/FAQAccordion"
import CTAVortex from "@/components/CTAVortex"
import FooterMultiColumn from "@/components/FooterMultiColumn"
import NavbarSticky from "@/components/NavbarSticky"

export default function PrivacyPage() {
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
        ctaLabel="Contact"
        ctaHref="/contact"
      />

      <HeroAurora
        title="Privacy Policy"
        subtitle="We collect only what we need to respond to you and improve the site experience."
        primaryCta={{ label: "Contact", href: "/contact" }}
        secondaryCta={{ label: "Back to Home", href: "/" }}
      />

      <FAQAccordion
        headline="What we collect"
        subheadline="Simple, transparent, and minimal."
        items={[
          { question: "Contact information", answer: "If you submit the contact form, we collect your name, email, selected topic, and message so we can respond." },
          { question: "Analytics", answer: "We may collect aggregated usage data (e.g., page views) to understand what content is helpful. We do not sell personal data." },
          { question: "Data retention", answer: "We retain contact messages for up to 12 months unless you request deletion sooner." },
        ]}
      />

      <CTAVortex
        title="Have a privacy question?"
        subtitle="We’ll respond within 1 business day."
        ctaLabel="Email hello@pulse.page"
        ctaHref="mailto:hello@pulse.page"
        secondaryCtaLabel="Contact page"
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
