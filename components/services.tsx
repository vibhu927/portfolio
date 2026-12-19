'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Sticker } from './sticker';
import { SectionReveal } from './section-reveal';
import { useContent } from '@/lib/content-context';

const DEFAULT_SERVICES = [
  {
    icon: '📱',
    title: 'Build apps & websites',
    description:
      'New product, MVP, or business website — scoped tightly, built end-to-end, and shipped demo-ready.',
  },
  {
    icon: '✨',
    title: 'Redesign what exists',
    description:
      'Your app or website works, but undersells you. I modernise the experience so you look like the competitor customers choose.',
  },
  {
    icon: '🤖',
    title: 'Automation & AI workflows',
    description:
      'Repetitive daily work — follow-ups, reporting, content, lead handling — turned into systems that run themselves.',
  },
  {
    icon: '🎨',
    title: 'Branding & graphics',
    description:
      'Visual identity and graphics for your app or brand, so the product and the pitch finally match.',
  },
];

export function Services() {
  const content = useContent();
  const services = content.services || DEFAULT_SERVICES;

  return (
    <section id='services' className='mx-auto max-w-6xl px-5 md:px-8 mt-24 md:mt-32 scroll-mt-24'>
      <SectionReveal>
        <div className='flex flex-wrap items-end justify-between gap-4 mb-10'>
          <div>
            <Sticker>🛠️ Services</Sticker>
            <h2 className='text-display mt-4 font-extrabold' style={{ fontSize: 'clamp(2rem, 6vw, 4rem)' }}>
              Hire me to <span className='gradient-text-signature'>build it.</span>
            </h2>
            <p className='mt-3 max-w-xl text-muted-foreground'>
              I take on a limited number of client projects at a time, so yours gets proper attention — not a ticket queue.
            </p>
          </div>
          <Link href='/contact' className='text-sm font-semibold underline decoration-2 underline-offset-4 hover:text-accent'>
            Start a project →
          </Link>
        </div>
      </SectionReveal>

      <div className='grid gap-6 md:grid-cols-2'>
        {services.map((service: any, i: number) => (
          <SectionReveal key={service.title} delay={i * 100}>
            <div className='h-full rounded-3xl border-2 border-foreground bg-card p-6 md:p-8 card-tilt'>
              <span className='text-4xl leading-none' aria-hidden='true'>{service.icon}</span>
              <h3 className='text-display mt-4 text-2xl md:text-3xl font-bold leading-tight'>{service.title}</h3>
              <p className='mt-2 text-sm md:text-base text-muted-foreground'>{service.description}</p>
            </div>
          </SectionReveal>
        ))}
      </div>

      <SectionReveal delay={200}>
        <div className='mt-8 flex flex-wrap items-center gap-3'>
          <Link
            href='/contact'
            className='group inline-flex items-center gap-2 rounded-full bg-foreground text-background px-6 py-3.5 font-semibold hover:opacity-90 transition'
          >
            Tell me about your project
            <ArrowRight size={18} className='group-hover:translate-x-1 transition-transform' />
          </Link>
          <a href='mailto:vaibhavnarula47@gmail.com' className='font-semibold underline decoration-2 underline-offset-4 hover:text-accent'>
            vaibhavnarula47@gmail.com
          </a>
          <a href='tel:+917206142042' className='font-semibold underline decoration-2 underline-offset-4 hover:text-accent'>
            +91 7206142042
          </a>
        </div>
      </SectionReveal>
    </section>
  );
}
