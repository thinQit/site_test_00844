"use client";

import * as React from 'react'
import { cn } from '@/lib/utils'

interface BadgeProps {
  text?: string
  variant?: 'default' | 'success' | 'purple'
  className?: string
}

export default function Badge({
  text = 'Popular',
  variant = 'default',
  className = '',
}: Partial<BadgeProps>) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold',
        variant === 'default' && 'bg-[#DBEAFE] text-[#1D4ED8]',
        variant === 'success' && 'bg-emerald-100 text-emerald-700',
        variant === 'purple' && 'bg-violet-100 text-violet-700',
        className
      )}
    >
      {text}
    </span>
  )
}
