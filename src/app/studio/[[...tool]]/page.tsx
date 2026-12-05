'use client';

import { NextStudio } from 'next-sanity/studio';
import config from '../../../../sanity.config';
import { isSanityConfigured } from '@/sanity/env';

export default function StudioPage() {
  if (!isSanityConfigured) {
    return (
      <main className="min-h-screen bg-[#f7f4ed] px-6 py-16 text-[#24211f]">
        <div className="mx-auto max-w-xl rounded-[4px] border border-[#c9beb0] bg-[#fffcf6] p-8">
          <p className="font-sans text-[13px] font-medium uppercase tracking-[0.65px] text-[#a33c32]">
            Sanity Studio Setup Required
          </p>
          <h1 className="mt-2 font-serif text-[36px] leading-[42px] text-[#24211f]">
            Connect a Sanity project
          </h1>
          <p className="mt-4 font-sans text-[15px] leading-[24px] text-[#554d46]">
            Set <code className="rounded bg-[#efeae0] px-1.5 py-0.5 text-[13px]">NEXT_PUBLIC_SANITY_PROJECT_ID</code>{' '}
            and <code className="rounded bg-[#efeae0] px-1.5 py-0.5 text-[13px]">NEXT_PUBLIC_SANITY_DATASET</code>{' '}
            in <code className="rounded bg-[#efeae0] px-1.5 py-0.5 text-[13px]">.env.local</code>, then restart the
            dev server to open the embedded Sanity Studio.
          </p>
        </div>
      </main>
    );
  }

  return <NextStudio config={config} />;
}
