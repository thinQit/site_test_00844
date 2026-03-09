export const dynamic = 'force-dynamic';

import HeroAurora from "@/components/HeroAurora"
import ContactForm from "@/components/ContactForm"
import CTAVortex from "@/components/CTAVortex"
import FooterMultiColumn from "@/components/FooterMultiColumn"
import NavbarSticky from "@/components/NavbarSticky"

export default function ContactPage() {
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
        ctaLabel="See Pricing"
        ctaHref="/#pricing"
      />

      <HeroAurora
        title="Questions before you launch?"
        subtitle="Send a note and we’ll reply within 1 business day. If you’re ready now, jump straight to pricing."
        primaryCta={{ label: "See Pricing", href: "/#pricing" }}
        secondaryCta={{ label: "Email hello@pulse.page", href: "mailto:hello@pulse.page" }}
      />

      <ContactForm
        headline="Contact details"
        subheadline="Use the option that’s easiest—email is fastest."
        contactInfo={[
          { icon: "Mail", label: "Email", value: "hello@pulse.page" },
          { icon: "Phone", label: "Phone", value: "+1 (415) 555-0138" },
          { icon: "MapPin", label: "Address", value: "55 Market Street, Suite 1200, San Francisco, CA 94105" },
        ]}
      />

      <CTAVortex
        title="Prefer to self-serve?"
        subtitle="Most answers are covered in the FAQ and pricing sections."
        ctaLabel="Read FAQ"
        ctaHref="/#faq"
        secondaryCtaLabel="View Pricing"
        secondaryCtaHref="/#pricing"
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
