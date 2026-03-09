"use client";

import * as React from 'react'
import Link from 'next/link'
import SiteContainer from '@/components/SiteContainer'
import { cn } from '@/lib/utils'

interface FooterLink {
  label: string
  href: string
}

interface FooterProps {
  brandName?: string
  description?: string
  navLinks?: FooterLink[]
  legalLinks?: FooterLink[]
  email?: string
  phone?: string
  address?: string
  className?: string
}

export default function Footer({
  brandName = 'GrowthPilot',
  description = 'Conversion-focused growth platform helping teams launch, test, and scale faster.',
  navLinks = [
    { label: 'Features', href: '#features' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'FAQ', href: '#faq' },
  ],
  legalLinks = [
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
    { label: 'Cookie Policy', href: '#' },
  ],
  email = 'hello@growthpilot.io',
  phone = '+1 (555) 123-4567',
  address = '120 Market Street, San Francisco, CA',
  className = '',
}: Partial<FooterProps>) {
  const year = new Date().getFullYear()

  return (
    <footer className={cn('border-t border-border bg-muted/40', className)}>
      <SiteContainer className="py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="text-base font-semibold text-[#111827]">{brandName}</h3>
            <p className="mt-3 text-sm leading-6 text-[#111827]/70">{description}</p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-[#111827]">Navigation</h4>
            <ul className="mt-3 space-y-2">
              {navLinks.map((link, index) => (
                <li key={link.href + '-' + index}>
                  <Link href={link.href} className="text-sm text-[#111827]/70 hover:text-[#111827]">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-[#111827]">Contact</h4>
            <ul className="mt-3 space-y-2 text-sm text-[#111827]/70">
              <li>
                <a href={'mailto:' + email} className="hover:text-[#111827]">
                  {email}
                </a>
              </li>
              <li>
                <a href={'tel:' + phone.replace(/\s/g, '')} className="hover:text-[#111827]">
                  {phone}
                </a>
              </li>
              <li>{address}</li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-[#111827]">Legal</h4>
            <ul className="mt-3 space-y-2">
              {legalLinks.map((link, index) => (
                <li key={link.href + '-legal-' + index}>
                  <Link href={link.href} className="text-sm text-[#111827]/70 hover:text-[#111827]">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-border pt-6 text-sm text-[#111827]/60">
          © {year} {brandName}. All rights reserved.
        </div>
      </SiteContainer>
    </footer>
  )
}
