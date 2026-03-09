"use client";

import * as React from 'react'
import Image from 'next/image'
import { cn } from '@/lib/utils'

interface LogoItem {
  name: string
  imageSrc?: string
  imageUrl?: string
}

interface LogoCloudProps {
  logos?: LogoItem[]
  title?: string
  className?: string
}

export default function LogoCloud({
  logos = [
    { name: 'Northstar', imageSrc: 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1000,h_750,g_auto/v1/site-images/corporate/default.jpg' },
    { name: 'Velocity', imageSrc: 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1000,h_750,g_auto/v1/site-images/corporate/default.jpg' },
    { name: 'Pioneer', imageSrc: 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1000,h_750,g_auto/v1/site-images/corporate/default.jpg' },
    { name: 'Summit', imageSrc: 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1000,h_750,g_auto/v1/site-images/corporate/default.jpg' },
    { name: 'Atlas', imageSrc: 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1000,h_750,g_auto/v1/site-images/corporate/default.jpg' },
    { name: 'Beacon', imageSrc: 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1000,h_750,g_auto/v1/site-images/corporate/default.jpg' },
  ],
  title = 'Trusted by growth teams at high-performing companies',
  className = '',
}: Partial<LogoCloudProps>) {
  return (
    <div className={cn('w-full', className)}>
      <p className="text-center text-sm font-medium text-[#111827]/60">{title}</p>
      <div className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
        {logos.map((logo, index) => {
          const src = logo.imageSrc ?? logo.imageUrl ?? '';
          return (
            <div
              key={logo.name + '-' + index}
              className="flex h-16 items-center justify-center rounded-lg border border-border bg-white p-3 grayscale transition hover:grayscale-0"
            >
              <Image
                src={src}
                alt={logo.name + ' logo'}
                width={120}
                height={40}
                className="h-8 w-auto object-contain"
              />
            </div>
          );
        })}
      </div>
    </div>
  )
}
