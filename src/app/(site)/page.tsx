import Link from 'next/link';
import BlockRenderer from '@/components/BlockRenderer';
import { isSanityConfigured } from '@/sanity/env';
import { getAllFilmsWithRatings, getPageBySlug } from '@/sanity/lib/queries';
import type { DirectoryLayout } from '@/sanity/lib/types';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

interface HomePageProps {
  searchParams: Promise<{ view?: string }>;
}

const VALID_VIEWS = new Set<DirectoryLayout>(['grid', 'slider', 'list']);

export default async function HomePage({ searchParams }: HomePageProps) {
  const resolvedParams = await searchParams;
  const viewParam = resolvedParams?.view;
  const directoryLayoutOverride =
    viewParam && VALID_VIEWS.has(viewParam as DirectoryLayout)
      ? (viewParam as DirectoryLayout)
      : undefined;

  if (!isSanityConfigured) {
    return (
      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-[32px] px-[24px] py-[48px] md:px-[48px]">
        <section className="rounded-[4px] border border-[#c9beb0] bg-[#fffcf6] p-[32px] md:p-[48px]">
          <p className="font-sans text-[13px] font-medium uppercase leading-[18px] tracking-[0.65px] text-[#a33c32]">
            Setup Required
          </p>
          <h1 className="mt-[8px] font-serif text-[36px] leading-[42px] text-[#24211f] md:text-[48px] md:leading-[52px]">
            Connect Second Take to Sanity CMS
          </h1>
          <p className="mt-[16px] max-w-[640px] font-sans text-[16px] leading-[26px] text-[#554d46]">
            Add <code className="rounded bg-[#efeae0] px-1.5 py-0.5 text-[14px]">NEXT_PUBLIC_SANITY_PROJECT_ID</code>{' '}
            and <code className="rounded bg-[#efeae0] px-1.5 py-0.5 text-[14px]">NEXT_PUBLIC_SANITY_DATASET</code>{' '}
            to <code className="rounded bg-[#efeae0] px-1.5 py-0.5 text-[14px]">.env.local</code>, then run{' '}
            <code className="rounded bg-[#efeae0] px-1.5 py-0.5 text-[14px]">npm run seed</code> to populate all 18 sample
            films, reviews, and page blocks.
          </p>
          <div className="mt-[24px]">
            <Link
              href="/studio"
              className="inline-flex min-h-[44px] items-center rounded-[4px] border border-[#a33c32] bg-[#a33c32] px-[25px] py-[12px] font-sans text-[14px] font-medium leading-[20px] text-[#fffcf6]"
            >
              Open Studio Status
            </Link>
          </div>
        </section>
      </div>
    );
  }

  const [page, allFilms] = await Promise.all([
    getPageBySlug('home'),
    getAllFilmsWithRatings(),
  ]);

  if (!page || !page.blocks.length) {
    return (
      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-[32px] px-[24px] py-[48px] md:px-[48px]">
        <section className="rounded-[4px] border border-[#c9beb0] bg-[#fffcf6] p-[32px] md:p-[48px]">
          <p className="font-sans text-[13px] font-medium uppercase leading-[18px] tracking-[0.65px] text-[#a33c32]">
            No Home Page Content Yet
          </p>
          <h1 className="mt-[8px] font-serif text-[36px] leading-[42px] text-[#24211f]">
            Publish your Home page in Sanity Studio
          </h1>
          <p className="mt-[16px] max-w-[640px] font-sans text-[16px] leading-[26px] text-[#554d46]">
            Run <code className="rounded bg-[#efeae0] px-1.5 py-0.5 text-[14px]">npm run seed</code> or create a{' '}
            <code className="rounded bg-[#efeae0] px-1.5 py-0.5 text-[14px]">Page</code> document with slug{' '}
            <code className="rounded bg-[#efeae0] px-1.5 py-0.5 text-[14px]">home</code> in{' '}
            <Link href="/studio" className="text-[#a33c32] underline">
              /studio
            </Link>
            .
          </p>
        </section>
      </div>
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-[1200px] flex-col items-start gap-[48px] px-[24px] py-[32px] md:gap-[64px] md:p-[48px]">
      <BlockRenderer
        blocks={page.blocks}
        allFilms={allFilms}
        directoryLayoutOverride={directoryLayoutOverride}
      />
    </div>
  );
}
