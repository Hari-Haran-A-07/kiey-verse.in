'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface SectionWrapperProps {
  id?: string;
  children: React.ReactNode;
  className?: string;
  containerClassName?: string;
  paddingY?: 'sm' | 'md' | 'lg' | 'xl';
  withGlow?: boolean;
  glowColor?: 'purple' | 'blue' | 'cyan';
}

const paddingStyles = {
  sm: 'py-12 sm:py-16',
  md: 'py-16 sm:py-24',
  lg: 'py-20 sm:py-32',
  xl: 'py-24 sm:py-40',
};

const glowStyles = {
  purple: 'bg-brand-purple/5',
  blue: 'bg-brand-blue/5',
  cyan: 'bg-brand-cyan/5',
};

/**
 * Consistent section wrapper with optional ambient glow background.
 * Provides standardized padding, max-width container, and scroll-to-section ID.
 */
export const SectionWrapper: React.FC<SectionWrapperProps> = ({
  id,
  children,
  className,
  containerClassName,
  paddingY = 'lg',
  withGlow = false,
  glowColor = 'purple',
}) => {
  return (
    <section
      id={id}
      className={cn('relative overflow-hidden', paddingStyles[paddingY], className)}
    >
      {/* Ambient glow */}
      {withGlow && (
        <div
          className={cn(
            'absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] blur-[150px] pointer-events-none rounded-full',
            glowStyles[glowColor]
          )}
        />
      )}

      <div
        className={cn(
          'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10',
          containerClassName
        )}
      >
        {children}
      </div>
    </section>
  );
};

interface AnimatedSectionProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Wrapper that adds fade-in-up animation when the element enters viewport.
 */
export const AnimatedSection: React.FC<AnimatedSectionProps> = ({
  children,
  className,
  delay = 0,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
