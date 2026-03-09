"use client";

import * as React from 'react'
import { Check } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import PrimaryButton from '@/components/PrimaryButton'
import SecondaryButton from '@/components/SecondaryButton'
import { cn } from '@/lib/utils'

interface CTACardProps {
  title?: string
  description?: string
  bullets?: string[]
  primaryLabel?: string
  primaryHref?: string
  secondaryLabel?: string
  secondaryHref?: string
  finePrint?: string
  className?: string
}

export default function CTACard({
  title = 'Ready to turn more traffic into revenue?',
  description = 'Launch your next high-converting page in days, not weeks.',
  bullets = ['No credit card required', 'Built for B2B and SaaS teams', 'Cancel anytime'],
  primaryLabel = 'Start Free Trial',
  primaryHref = '#',
  secondaryLabel = 'Book a Demo',
  secondaryHref = '#',
  finePrint = 'By continuing, you agree to our Terms and Privacy Policy.',
  className = '',
}: Partial<CTACardProps>) {
  return (
    <Card className={cn('rounded-xl border border-border bg-white shadow-sm', className)}>
      <CardContent className="p-8 md:p-10">
        <h3 className="text-2xl font-bold tracking-tight text-[#111827] md:text-3xl">{title}</h3>
        <p className="mt-3 text-[#111827]/70">{description}</p>

        <ul className="mt-6 grid gap-3 sm:grid-cols-3">
          {bullets.map((item, index) => (
            <li key={item + '-' + index} className="flex items-center gap-2 text-sm text-[#111827]/80">
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#DBEAFE]">
                <Check className="h-3.5 w-3.5 text-[#2563EB]" />
              </span>
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap gap-3">
          <PrimaryButton label={primaryLabel} href={primaryHref} />
          <SecondaryButton label={secondaryLabel} href={secondaryHref} />
        </div>

        <p className="mt-4 text-xs text-[#111827]/60">{finePrint}</p>
      </CardContent>
    </Card>
  )
}
