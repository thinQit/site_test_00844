"use client";

import * as React from 'react'
import { cn } from '@/lib/utils'
import SiteContainer from '@/components/SiteContainer'

interface SectionProps {
  children?: React.ReactNode
  className?: string
  id?: string
  muted?: boolean
  withContainer?: boolean
}

export default function Section({
  children = null,
  className = '',
  id = '',
  muted = false,
  withContainer = true,
}: Partial<SectionProps>) {
  const content = withContainer ? <SiteContainer>{children}</SiteContainer> : children

  return (
    <section
      id={id || undefined}
      className={cn('py-20 md:py-24', muted ? 'bg-muted/40' : 'bg-white', className)}
    >
      {content}
    </section>
  )
}
