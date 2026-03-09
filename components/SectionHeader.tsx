"use client";

import * as React from 'react'
import { cn } from '@/lib/utils'
import PrimaryButton from '@/components/PrimaryButton'
import SecondaryButton from '@/components/SecondaryButton'

interface SectionHeaderProps {
  align?: 'left' | 'center'
  eyebrow?: string
  title?: string
  subtitle?: string
  primaryCtaLabel?: string
  primaryCtaHref?: string
  secondaryCtaLabel?: string
  secondaryCtaHref?: string
  className?: string
}

export default function SectionHeader({
  align = 'center',
  eyebrow = '',
  title = 'Build your next growth milestone',
  subtitle = 'Turn website visitors into qualified pipeline with a fast, conversion-first landing page system.',
  primaryCtaLabel = '',
  primaryCtaHref = '#',
  secondaryCtaLabel = '',
  secondaryCtaHref = '#',
  className = '',
}: Partial<SectionHeaderProps>) {
  return (
    <div
      className={cn(
        'mx-auto max-w-3xl',
        align === 'center' ? 'text-center' : 'text-left',
        className
      )}
    >
      {eyebrow ? (
        <p className="text-sm font-semibold uppercase tracking-wide text-[#2563EB]">{eyebrow}</p>
      ) : null}
      <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#111827] md:text-4xl">{title}</h2>
      <p className="mt-4 text-base text-[#111827]/70 md:text-lg">{subtitle}</p>

      {(primaryCtaLabel || secondaryCtaLabel) && (
        <div
          className={cn(
            'mt-8 flex flex-wrap gap-3',
            align === 'center' ? 'justify-center' : 'justify-start'
          )}
        >
          {primaryCtaLabel ? <PrimaryButton label={primaryCtaLabel} href={primaryCtaHref} /> : null}
          {secondaryCtaLabel ? (
            <SecondaryButton label={secondaryCtaLabel} href={secondaryCtaHref} />
          ) : null}
        </div>
      )}
    </div>
  )
}
