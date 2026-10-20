import React from 'react';
import { cn } from '@/lib/utils';

interface SkeletonProps {
  className?: string;
}

/** Base skeleton loading placeholder */
export const Skeleton: React.FC<SkeletonProps> = ({ className }) => (
  <div
    className={cn(
      'animate-pulse rounded-lg bg-dark-800/60',
      className
    )}
  />
);

/** Skeleton for card-style content */
export const CardSkeleton: React.FC = () => (
  <div className="p-6 rounded-2xl bg-dark-900 border border-white/[0.06] space-y-4">
    <div className="flex items-center gap-3">
      <Skeleton className="w-10 h-10 rounded-xl" />
      <div className="space-y-2 flex-1">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-3 w-1/2" />
      </div>
    </div>
    <Skeleton className="h-3 w-full" />
    <Skeleton className="h-3 w-5/6" />
    <Skeleton className="h-3 w-4/6" />
  </div>
);

/** Skeleton for section heading */
export const HeadingSkeleton: React.FC = () => (
  <div className="flex flex-col items-center gap-3 mb-12">
    <Skeleton className="h-4 w-24 rounded-full" />
    <Skeleton className="h-8 w-64" />
    <Skeleton className="h-4 w-80" />
  </div>
);

/** Skeleton for service item row */
export const ServiceSkeleton: React.FC = () => (
  <div className="flex flex-col gap-4 p-8 rounded-2xl bg-dark-900 border border-white/[0.06]">
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-4">
        <Skeleton className="w-12 h-12 rounded-2xl" />
        <div className="space-y-2">
          <Skeleton className="h-5 w-48" />
          <Skeleton className="h-3 w-32" />
        </div>
      </div>
      <Skeleton className="w-8 h-8 rounded-full" />
    </div>
    <Skeleton className="h-3 w-full" />
    <Skeleton className="h-3 w-4/5" />
    <div className="flex gap-2 mt-2">
      <Skeleton className="h-6 w-20 rounded-full" />
      <Skeleton className="h-6 w-24 rounded-full" />
      <Skeleton className="h-6 w-16 rounded-full" />
    </div>
  </div>
);

/** Full page loading state */
export const PageSkeleton: React.FC = () => (
  <div className="min-h-screen bg-dark-950 flex items-center justify-center">
    <div className="flex flex-col items-center gap-4">
      <div className="w-12 h-12 rounded-2xl bg-brand-purple/20 border border-brand-purple/40 animate-pulse" />
      <div className="text-sm text-dark-400 font-mono animate-pulse">
        Loading...
      </div>
    </div>
  </div>
);
