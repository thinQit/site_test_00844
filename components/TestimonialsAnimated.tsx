'use client';

import { AnimatedTestimonials } from '@/components/ui/animated-testimonials';

interface TestimonialItem {
  quote: string;
  name: string;
  designation: string;
  src: string;
}

interface TestimonialsAnimatedProps {
  headline?: string;
  subheadline?: string;
  title?: string;
  subtitle?: string;
  testimonials: TestimonialItem[];
  autoplay?: boolean;
}

export default function TestimonialsAnimated({
  headline,
  subheadline,
  title,
  subtitle,
  testimonials = [],
  autoplay = true,
}: Partial<TestimonialsAnimatedProps>) {
  const resolvedHeadline =
    (typeof headline === 'string' && headline.length > 0
      ? headline
      : typeof title === 'string' && title.length > 0
      ? title
      : 'Teams that switched saw lift in weeks') ?? 'Teams that switched saw lift in weeks';
  const resolvedSubheadline =
    (typeof subheadline === 'string' && subheadline.length > 0
      ? subheadline
      : typeof subtitle === 'string' && subtitle.length > 0
      ? subtitle
      : 'Real operators sharing measurable outcomes.') ?? 'Real operators sharing measurable outcomes.';

  return (
    <section className="py-20 md:py-24">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="mx-auto mb-8 max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            {resolvedHeadline}
          </h2>
          {resolvedSubheadline && (
            <p className="mt-4 text-lg text-muted-foreground">{resolvedSubheadline}</p>
          )}
        </div>
        <AnimatedTestimonials testimonials={testimonials} autoplay={autoplay} />
      </div>
    </section>
  );
}
