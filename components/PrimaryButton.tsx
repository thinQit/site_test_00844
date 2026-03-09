'use client';
import * as React from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface PrimaryButtonProps {
  label?: string
  href?: string
  className?: string
  type?: 'button' | 'submit' | 'reset'
  onClick?: () => void
  disabled?: boolean
}

export default function PrimaryButton({
  label = 'Get Started',
  href = '#',
  className = '',
  type = 'button',
  onClick,
  disabled = false,
}: Partial<PrimaryButtonProps>) {
  if (href) {
    return (
      <Button
        asChild
        className={cn(
          'rounded-lg bg-[#2563EB] px-6 py-3 font-medium text-white hover:bg-[#1D4ED8]',
          className
        )}
      >
        <Link href={href}>{label}</Link>
      </Button>
    )
  }

  return (
    <Button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={cn('rounded-lg bg-[#2563EB] px-6 py-3 font-medium text-white hover:bg-[#1D4ED8]', className)}
    >
      {label}
    </Button>
  )
}
