import Link from 'next/link';
import type { SiteSettingsData } from '@/sanity/lib/types';

interface HeaderProps {
  settings: SiteSettingsData;
}

export default function Header({ settings }: HeaderProps) {
  return (
    <header className="w-full border-b border-[#c9beb0] bg-[#f7f4ed]">
      <div className="mx-auto flex h-[64px] max-w-[1200px] items-center justify-between px-[24px] md:h-[72px] md:px-[48px]">
        <Link
          href="/"
          className="flex min-h-[44px] items-center py-[6px] font-serif text-[26px] leading-[32px] tracking-[-0.65px] text-[#24211f] transition-opacity hover:opacity-80"
        >
          {settings.siteTitle}
        </Link>

        <nav aria-label="Primary">
          <ul className="flex items-center gap-[8px]">
            {settings.navLinks.map((item) => (
              <li key={`${item.href}-${item.label}`}>
                <Link
                  href={item.href}
                  className="flex min-h-[44px] items-center px-[8px] py-[12px] font-sans text-[14px] font-medium leading-[20px] tracking-[0.1px] text-[#24211f] transition-colors hover:text-[#a33c32]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
