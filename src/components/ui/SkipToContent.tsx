import React from 'react';

interface SkipToContentProps {
  targetId?: string;
}

/**
 * Accessible keyboard-first skip navigation link shown when focused.
 */
export const SkipToContent: React.FC<SkipToContentProps> = ({
  targetId = 'main-content',
}) => {
  return (
    <a
      href={`#${targetId}`}
      className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-5 focus:py-2.5 focus:rounded-full focus:bg-brand-purple focus:text-white focus:text-xs focus:font-bold focus:shadow-xl"
    >
      Skip to main content
    </a>
  );
};
