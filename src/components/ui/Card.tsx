'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hoverable?: boolean;
  glowColor?: string;
  padding?: 'sm' | 'md' | 'lg';
}

const paddingStyles = {
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
};

/**
 * Reusable glass-morphism Card component used throughout the KIEY VERSE website.
 */
export const Card: React.FC<CardProps> = ({
  children,
  className,
  hoverable = false,
  glowColor,
  padding = 'md',
}) => {
  return (
    <div
      className={cn(
        'rounded-2xl bg-dark-900/80 border border-white/[0.08] backdrop-blur-sm relative overflow-hidden',
        paddingStyles[padding],
        hoverable && 'glass-panel-hover cursor-pointer',
        className
      )}
      style={
        glowColor
          ? {
              boxShadow: `0 0 40px -15px ${glowColor}`,
            }
          : undefined
      }
    >
      {children}
    </div>
  );
};

interface CardHeaderProps {
  children: React.ReactNode;
  className?: string;
}

export const CardHeader: React.FC<CardHeaderProps> = ({ children, className }) => (
  <div className={cn('pb-4 border-b border-white/[0.06]', className)}>
    {children}
  </div>
);

interface CardContentProps {
  children: React.ReactNode;
  className?: string;
}

export const CardContent: React.FC<CardContentProps> = ({ children, className }) => (
  <div className={cn('pt-4', className)}>{children}</div>
);

interface CardFooterProps {
  children: React.ReactNode;
  className?: string;
}

export const CardFooter: React.FC<CardFooterProps> = ({ children, className }) => (
  <div className={cn('pt-4 mt-4 border-t border-white/[0.06]', className)}>
    {children}
  </div>
);
