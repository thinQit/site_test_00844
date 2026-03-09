"use client";

import * as React from 'react'
import Image from 'next/image'
import { Card, CardContent } from '@/components/ui/card'
import { cn } from '@/lib/utils'

interface TestimonialCardProps {
  quote?: string
  name?: string
  title?: string
  metric?: string
  avatarSrc?: string
  className?: string
}

export default function TestimonialCard({
  quote = 'GrowthPilot helped us increase demo requests by 38% in just six weeks. The structure made decisions easy for visitors.',
  name = 'Avery Chen',
  title = 'VP Marketing, Northstar SaaS',
  metric = '+38% Demo Requests',
  avatarSrc = 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1000,h_750,g_auto/v1/site-images/corporate/default.jpg',
  className = '',
}: Partial<TestimonialCardProps>) {
  return (
    <Card className={cn('rounded-xl border border-border bg-card shadow-sm transition-shadow hover:shadow-md', className)}>
      <CardContent className="p-6">
        {metric ? (
          <p className="mb-4 inline-flex rounded-full bg-violet-100 px-3 py-1 text-xs font-semibold text-violet-700">
            {metric}
          </p>
        ) : null}
        <blockquote className="text-base leading-7 text-[#111827]/90">“{quote}”</blockquote>
        <div className="mt-6 flex items-center gap-3">
          <Image
            src={avatarSrc}
            alt={name}
            width={48}
            height={48}
            className="h-12 w-12 rounded-full object-cover"
          />
          <div>
            <p className="text-sm font-semibold text-[#111827]">{name}</p>
            <p className="text-sm text-[#111827]/65">{title}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
