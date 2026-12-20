'use client';

import React, { createContext, useContext, useState, useCallback } from 'react';

export type EngagementFramework =
  | 'Direct Paid Solutions'
  | 'Mutual Growth Barter Model';

export interface ContactPrefill {
  service?: string;
  engagementModel?: EngagementFramework;
  note?: string;
  timestamp: number;
}

interface ContactContextValue {
  prefill: ContactPrefill | null;
  selectAndScrollToContact: (options: Omit<ContactPrefill, 'timestamp'>) => void;
  clearPrefill: () => void;
}

const ContactContext = createContext<ContactContextValue | null>(null);

/**
 * Provides cross-section inquiry prefill state so CTA buttons can pre-populate
 * the ContactSection form with the selected service or engagement model.
 */
export const ContactProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [prefill, setPrefill] = useState<ContactPrefill | null>(null);

  const selectAndScrollToContact = useCallback(
    (options: Omit<ContactPrefill, 'timestamp'>) => {
      setPrefill({ ...options, timestamp: Date.now() });
      const target = document.getElementById('contact');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    []
  );

  const clearPrefill = useCallback(() => {
    setPrefill(null);
  }, []);

  return (
    <ContactContext.Provider
      value={{ prefill, selectAndScrollToContact, clearPrefill }}
    >
      {children}
    </ContactContext.Provider>
  );
};

/**
 * Access the ContactContext prefill helper safely (returns null outside provider).
 */
export function useContactPrefill(): ContactContextValue | null {
  return useContext(ContactContext);
}
