import { type ReactNode } from 'react';

interface SectionContainerProps {
  children: ReactNode;
}

export function SectionContainer({ children }: SectionContainerProps) {
  return <div className="mx-auto w-full max-w-6xl px-6 py-16 sm:px-8">{children}</div>;
}
