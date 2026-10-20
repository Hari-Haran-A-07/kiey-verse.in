'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'purple' | 'cyan' | 'blue' | 'lime' | 'orange' | 'magenta';
  size?: 'sm' | 'md';
  animated?: boolean;
  className?: string;
}

const variantStyles = {
  default: 'bg-dark-900 border-white/10 text-dark-300',
  purple: 'bg-brand-purple/10 border-brand-purple/30 text-purple-300',
  cyan: 'bg-brand-cyan/10 border-brand-cyan/30 text-cyan-300',
  blue: 'bg-brand-blue/10 border-brand-blue/30 text-blue-300',
  lime: 'bg-brand-lime/10 border-brand-lime/30 text-lime-300',
  orange: 'bg-brand-orange/10 border-brand-orange/30 text-orange-300',
  magenta: 'bg-brand-magenta/10 border-brand-magenta/30 text-pink-300',
};

const sizeStyles = {
  sm: 'px-2 py-0.5 text-[10px]',
  md: 'px-3 py-1 text-xs',
};

/**
 * Reusable Badge component for labels, tags, and status indicators.
 */
export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'default',
  size = 'md',
  animated = false,
  className,
}) => {
  const Comp = animated ? motion.span : 'span';
  const animProps = animated
    ? {
        initial: { opacity: 0, scale: 0.9 },
        animate: { opacity: 1, scale: 1 },
        transition: { duration: 0.3 },
      }
    : {};

  return (
    <Comp
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border font-mono font-semibold uppercase tracking-wider',
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
      {...animProps}
    >
      {children}
    </Comp>
  );
};
