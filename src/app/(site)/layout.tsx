import type { ReactNode } from 'react';
import Header from '@/components/Header';
import { getSiteSettings } from '@/sanity/lib/queries';

export default async function SiteLayout({
  children,
}: {
  children: ReactNode;
}) {
  const settings = await getSiteSettings();

  return (
    <div className="flex min-h-screen flex-col bg-[#f7f4ed] text-[#24211f]">
      <Header settings={settings} />
      <main className="w-full flex-1">{children}</main>
    </div>
  );
}
