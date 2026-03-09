export const dynamic = 'force-dynamic';

import HeroAurora from "@/components/HeroAurora"
import FeaturesCards3D from "@/components/FeaturesCards3D"
import TestimonialsAnimated from "@/components/TestimonialsAnimated"
import PricingTable from "@/components/PricingTable"
import FAQAccordion from "@/components/FAQAccordion"
import CTAVortex from "@/components/CTAVortex"
import FooterMultiColumn from "@/components/FooterMultiColumn"
import NavbarSticky from "@/components/NavbarSticky"
import LogoCloud from "@/components/LogoCloud"
import ScrollReveal from "@/components/ScrollReveal"

export default function HomePage() {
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
        ctaHref="#pricing"
      />

      <section id="hero">
        <HeroAurora
          badge="Built with Next.js + Tailwind + shadcn/ui"
          title="Launch a landing page that converts—without the bloat."
          subtitle="Pulse is a clean, conversion-first template with the sections you actually need: proof, benefits, pricing, and a clear call to action. Ship in hours, not weeks."
          primaryCta={{ label: "Get Started Free", href: "#pricing" }}
          secondaryCta={{ label: "See How It Works", href: "#features" }}
        />
      </section>

      <section id="social-proof" className="py-20 md:py-24">
        <ScrollReveal>
          <div className="mx-auto max-w-7xl px-4 md:px-6">
            <LogoCloud
              logos={[
                { name: "Northwind Labs", imageUrl: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_800,h_800,g_auto/v1/site-images/corporate/default.jpg" },
                { name: "Brightside Analytics", imageUrl: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1000,h_750,g_auto/v1/site-images/corporate/default.jpg" },
                { name: "Cedar & Co.", imageUrl: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1000,h_750,g_auto/v1/site-images/corporate/default.jpg" },
                { name: "Kite Commerce", imageUrl: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_675,g_auto/v1/site-images/corporate/default.jpg" },
                { name: "AtlasOps", imageUrl: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_800,h_800,g_auto/v1/site-images/corporate/default.jpg" },
              ]}
            />
          </div>
        </ScrollReveal>
      </section>

      <section id="features">
        <FeaturesCards3D
          badge="Everything you need to drive action"
          title="Everything you need to drive action"
          subtitle="A conversion-focused structure with the right amount of detail—so visitors understand the value in under a minute."
          features={[
            { icon: "Sparkles", title: "Benefit-first messaging blocks", description: "Prewritten section patterns that lead with outcomes, not features—so your offer is instantly clear." },
            { icon: "Layers", title: "Conversion-ready components", description: "Reusable UI components tuned for marketing pages: buttons, cards, badges, FAQs, and testimonial layouts." },
            { icon: "BadgeDollarSign", title: "Pricing that reduces friction", description: "A pricing table that highlights the recommended plan and answers common objections right below it." },
            { icon: "Rocket", title: "Fast, SEO-friendly structure", description: "Semantic sections, clean metadata, and a layout that’s easy for search engines and humans to parse." },
            { icon: "Smartphone", title: "Responsive by design", description: "Large type, generous spacing, and mobile-first layouts that keep CTAs visible without feeling pushy." },
            { icon: "Wand2", title: "Subtle motion that guides attention", description: "Lightweight animations that reinforce hierarchy—without distracting from the message." },
          ]}
        />
      </section>

      <section id="testimonials">
        <TestimonialsAnimated
          title="What customers say after switching to a focused page"
          subtitle="Short, specific outcomes—because “looks nice” isn’t the goal. Conversions are."
          testimonials={[
            {
              quote: "We replaced a long, confusing page with Pulse and saw a 24% lift in trial signups in the first week. The layout forces clarity.",
              name: "Maya Chen",
              designation: "Founder, Brightside Analytics",
              src: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1000,h_750,g_auto/v1/site-images/corporate/default.jpg",
            },
            {
              quote: "The pricing + FAQ flow reduced sales emails immediately. People self-qualify before booking a call.",
              name: "Jordan Patel",
              designation: "Growth Lead, Northwind Labs",
              src: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1000,h_750,g_auto/v1/site-images/corporate/default.jpg",
            },
            {
              quote: "I shipped in one afternoon. The CTAs are placed exactly where users decide—no guesswork.",
              name: "Elena Ruiz",
              designation: "Solo Maker",
              src: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_800,h_800,g_auto/v1/site-images/corporate/default.jpg",
            },
          ]}
          autoplay
        />
      </section>

      <section id="pricing">
        <PricingTable
          headline="Simple pricing that matches how you ship"
          subheadline="Start free, upgrade when you’re ready. No hidden fees, no complicated add-ons."
          tiers={[
            {
              name: "Starter",
              price: "$0",
              period: "/month",
              description: "For validating an idea and collecting early signups.",
              features: ["Single-page landing layout", "Social proof + testimonials sections", "Basic SEO meta tags", "Email capture CTA (link to your provider)"],
              ctaLabel: "Start Free",
              ctaHref: "#cta",
            },
            {
              name: "Pro",
              price: "$29",
              period: "/month",
              description: "For shipping a polished marketing site with pricing and FAQs.",
              features: ["All Starter features", "Pricing section with recommended plan styling", "FAQ accordion with deep links", "Enhanced Open Graph previews", "Animation presets + reduced motion support"],
              ctaLabel: "Choose Pro",
              ctaHref: "#cta",
              highlighted: true,
            },
            {
              name: "Team",
              price: "$79",
              period: "/month",
              description: "For teams that need multiple pages and brand polish.",
              features: ["All Pro features", "About + Contact pages", "Brand tokens (colors/typography) documented", "Priority component variants (buttons, cards, sections)"],
              ctaLabel: "Choose Team",
              ctaHref: "#cta",
            },
          ]}
        />
      </section>

      <section id="faq">
        <FAQAccordion
          headline="Frequently asked questions"
          subheadline="Clear answers to remove friction before the final CTA."
          items={[
            { question: "Is this a website or a web app template?", answer: "It’s a marketing website template: hero, proof, features, testimonials, pricing, FAQ, and contact—optimized for conversions. No dashboards or admin panels." },
            { question: "Can I use my own brand colors and fonts?", answer: "Yes. Update Tailwind tokens and the typography settings (Inter by default). The design system is built to keep contrast high and CTAs consistent." },
            { question: "Does it include a backend or database?", answer: "No. This is intentionally front-end only for speed and simplicity. You can connect CTAs to tools like Mailchimp, ConvertKit, or a form provider." },
            { question: "How do I collect emails?", answer: "Use the CTA button to link to your signup form, or embed a lightweight form component. The template includes a dedicated CTA section designed for email capture." },
            { question: "Is it SEO-ready?", answer: "Yes—semantic sections, clean headings, and metadata structure. Add your final copy, images, and Open Graph preview to complete it." },
          ]}
        />
      </section>

      <section id="cta">
        <CTAVortex
          title="Ready to turn traffic into signups?"
          subtitle="Start with a clean, conversion-first layout. Keep the message simple. Make the CTA obvious."
          ctaLabel="Get Started Free"
          ctaHref="https://example.com/signup"
          secondaryCtaLabel="Email Us"
          secondaryCtaHref="mailto:hello@pulse.page"
        />
      </section>

      <FooterMultiColumn
        brand="Pulse"
        description="A conversion-first landing page template built for clarity."
        columns={[
          {
            title: "Product",
            links: [
              { label: "Features", href: "#features" },
              { label: "Pricing", href: "#pricing" },
              { label: "FAQ", href: "#faq" },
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
