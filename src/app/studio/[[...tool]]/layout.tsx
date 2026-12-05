import type { ReactNode } from 'react';

export const metadata = {
  title: 'Second Take — Sanity Studio',
  description: 'Editorial CMS for Second Take film reviews and page blocks.',
};

export default function StudioLayout({ children }: { children: ReactNode }) {
  return <div className="min-h-screen">{children}</div>;
}
