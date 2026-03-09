export const dynamic = 'force-dynamic';

import HeroAurora from "@/components/HeroAurora"
import FAQAccordion from "@/components/FAQAccordion"
import CTAVortex from "@/components/CTAVortex"
import FooterMultiColumn from "@/components/FooterMultiColumn"
import NavbarSticky from "@/components/NavbarSticky"

export default function TermsPage() {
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
        title="Terms of Service"
        subtitle="Clear terms for using the Pulse website and resources."
        primaryCta={{ label: "Contact", href: "/contact" }}
        secondaryCta={{ label: "Privacy Policy", href: "/privacy" }}
      />

      <FAQAccordion
        headline="Using the site"
        subheadline="Be respectful, don’t abuse the service, and reach out if you have questions."
        items={[
          { question: "Acceptable use", answer: "You agree not to misuse the site, attempt unauthorized access, or interfere with normal operation." },
          { question: "Content and trademarks", answer: "Pulse and related marks are owned by Pulse Studio. You may not use them without permission." },
          { question: "Disclaimer", answer: "The site is provided “as is” without warranties. We are not liable for indirect damages." },
        ]}
      />

      <CTAVortex
        title="Need clarification on the terms?"
        subtitle="Send your question and we’ll respond within 1 business day."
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
