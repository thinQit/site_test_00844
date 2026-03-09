'use client';
import * as React from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface SecondaryButtonProps {
  label?: string
  href?: string
  className?: string
  type?: 'button' | 'submit' | 'reset'
  onClick?: () => void
  disabled?: boolean
}

export default function SecondaryButton({
  label = 'Learn More',
  href = '#',
  className = '',
  type = 'button',
  onClick,
  disabled = false,
}: Partial<SecondaryButtonProps>) {
  if (href) {
    return (
      <Button
        asChild
        variant="outline"
        className={cn('rounded-lg px-6 py-3 font-medium text-[#111827]', className)}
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
      variant="outline"
      className={cn('rounded-lg px-6 py-3 font-medium text-[#111827]', className)}
    >
      {label}
    </Button>
  )
}
