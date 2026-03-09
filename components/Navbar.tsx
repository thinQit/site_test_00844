'use client'

import * as React from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import SiteContainer from '@/components/SiteContainer'
import PrimaryButton from '@/components/PrimaryButton'

interface NavLink {
  label: string
  href: string
}

interface NavbarProps {
  logoText?: string
  logoHref?: string
  links?: NavLink[]
  ctaLabel?: string
  ctaHref?: string
  className?: string
}

export default function Navbar({
  logoText = 'GrowthPilot',
  logoHref = '#',
  links = [
    { label: 'Features', href: '#features' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'FAQ', href: '#faq' },
  ],
  ctaLabel = 'Start Free Trial',
  ctaHref = '#cta',
  className = '',
}: Partial<NavbarProps>) {
  const [open, setOpen] = React.useState(false)

  return (
    <header
      className={cn(
        'sticky top-0 z-50 border-b border-border/60 bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/70',
        className
      )}
    >
      <SiteContainer>
        <div className="flex h-16 items-center justify-between">
          <Link href={logoHref} className="text-lg font-semibold tracking-tight text-[#111827]">
            {logoText}
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            {links.map((link, index) => (
              <Link
                key={link.href + '-' + index}
                href={link.href}
                className="text-sm font-medium text-[#111827]/80 transition-colors hover:text-[#111827]"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:block">
            <PrimaryButton href={ctaHref} label={ctaLabel} />
          </div>

          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="inline-flex items-center justify-center rounded-lg border border-border p-2 text-[#111827] md:hidden"
            aria-label="Toggle navigation menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {open && (
          <div className="border-t border-border py-4 md:hidden">
            <nav className="flex flex-col gap-4">
              {links.map((link, index) => (
                <Link
                  key={link.href + '-mobile-' + index}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="text-sm font-medium text-[#111827]/90"
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-2">
                <PrimaryButton href={ctaHref} label={ctaLabel} className="w-full justify-center" />
              </div>
            </nav>
          </div>
        )}
      </SiteContainer>
    </header>
  )
}
