'use client';

import { useState } from 'react';
import { PortableText } from '@portabletext/react';
import type { PortableTextBlock } from '@portabletext/types';

interface SpoilerToggleProps {
  spoilers: PortableTextBlock[];
}

export default function SpoilerToggle({ spoilers }: SpoilerToggleProps) {
  const [open, setOpen] = useState(false);

  if (!spoilers || spoilers.length === 0) {
    return null;
  }

  return (
    <div className="w-full">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-[4px] border border-[#c9beb0] bg-[#fffcf6] px-[17px] py-[12px] font-sans text-[14px] font-medium leading-[20px] tracking-[0.1px] text-[#24211f] transition-colors hover:border-[#24211f]"
      >
        {open ? 'Hide spoilers' : 'Show spoilers'}
      </button>

      {open && (
        <div className="mt-[16px] rounded-[4px] border border-[#c9beb0] bg-[#f7f4ed] p-[16px] md:p-[20px]">
          <p className="mb-[8px] font-sans text-[12px] font-medium uppercase leading-[16px] tracking-[0.6px] text-[#a33c32]">
            Spoiler Notes
          </p>
          <div className="space-y-[10px] font-sans text-[15px] leading-[24px] text-[#24211f] md:text-[16px] md:leading-[26px]">
            <PortableText value={spoilers} />
          </div>
        </div>
      )}
    </div>
  );
}
