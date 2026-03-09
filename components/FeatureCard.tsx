"use client";

import * as React from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { CheckCircle2, Sparkles, Zap, Shield, BarChart3 } from 'lucide-react'
import { cn } from '@/lib/utils'

interface FeatureCardProps {
  title?: string
  description?: string
  bullets?: string[]
  icon?: string
  className?: string
}

const iconMap = {
  Sparkles,
  Zap,
  Shield,
  BarChart3,
}

export default function FeatureCard({
  title = 'Conversion-ready templates',
  description = 'Launch faster with page sections crafted for clarity, trust, and action.',
  bullets = ['Mobile-first by default', 'High-contrast CTA hierarchy', 'Built-in social proof patterns'],
  icon = 'Sparkles',
  className = '',
}: Partial<FeatureCardProps>) {
  const IconComponent = iconMap[icon as keyof typeof iconMap] || Sparkles

  return (
    <Card className={cn('rounded-xl border border-border bg-card shadow-sm transition-shadow hover:shadow-md', className)}>
      <CardHeader>
        <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#DBEAFE]">
          <IconComponent className="h-5 w-5 text-[#2563EB]" />
        </div>
        <CardTitle className="text-xl text-[#111827]">{title}</CardTitle>
        <CardDescription className="text-[#111827]/70">{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="space-y-2">
          {bullets.map((item, index) => (
            <li key={item + '-' + index} className="flex items-start gap-2 text-sm text-[#111827]/80">
              <CheckCircle2 className="mt-0.5 h-4 w-4 text-[#2563EB]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}
