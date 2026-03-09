'use client';

import React from 'react';
import {
  Sparkles,
  Shield,
  Zap,
  Globe,
  BarChart3,
  Rocket,
  Layers,
  Smartphone,
  Target,
  ShieldCheck,
  Eye
} from 'lucide-react';
import { CardContainer, CardBody, CardItem } from '@/components/ui/effects/3d-card-effect';

interface Feature {
  icon: string;
  title: string;
  description: string;
}

interface FeaturesCards3DProps {
  badge?: string;
  headline?: string;
  subheadline?: string;
  title?: string;
  subtitle?: string;
  features: Feature[];
}

const iconMap: Record<string, React.ElementType> = {
  Layers,
  Smartphone,
  Target,
  ShieldCheck,
  Eye,
  Sparkles,
  Shield,
  Zap,
  Globe,
  BarChart3,
  Rocket,
};

export default function FeaturesCards3D({
  badge = 'Why teams choose us',
  headline,
  subheadline,
  title,
  subtitle,
  features = [],
}: Partial<FeaturesCards3DProps>) {
  const resolvedHeadline =
    (typeof headline === 'string' && headline.length > 0
      ? headline
      : typeof title === 'string' && title.length > 0
      ? title
      : 'Everything you need to increase conversion rates') || 'Everything you need to increase conversion rates';
  const resolvedSubheadline =
    (typeof subheadline === 'string' && subheadline.length > 0
      ? subheadline
      : typeof subtitle === 'string' && subtitle.length > 0
      ? subtitle
      : 'Deploy faster, test smarter, and scale what works.') || 'Deploy faster, test smarter, and scale what works.';

  return (
    <section className="bg-muted/50 py-20 md:py-24">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          {badge && (
            <span className="mb-4 inline-block text-sm font-semibold uppercase tracking-wider text-primary">
              {badge}
            </span>
          )}
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            {resolvedHeadline}
          </h2>
          {resolvedSubheadline && (
            <p className="mt-4 text-lg text-muted-foreground">{resolvedSubheadline}</p>
          )}
        </div>
        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map(function (feature, index) {
            const Icon = iconMap[feature.icon] || Sparkles;
            return (
              <CardContainer key={index} className="inter-var">
                <CardBody className="group/card relative h-auto w-auto rounded-xl border border-border bg-card p-6 shadow-sm">
                  <CardItem translateZ="50" className="mb-4 text-primary">
                    {React.createElement(Icon, { className: 'h-8 w-8' })}
                  </CardItem>
                  <CardItem translateZ="60" className="text-xl font-bold text-foreground">
                    {feature.title}
                  </CardItem>
                  <CardItem as="p" translateZ="40" className="mt-2 text-sm text-muted-foreground">
                    {feature.description}
                  </CardItem>
                </CardBody>
              </CardContainer>
            );
          })}
        </div>
      </div>
    </section>
  );
}
