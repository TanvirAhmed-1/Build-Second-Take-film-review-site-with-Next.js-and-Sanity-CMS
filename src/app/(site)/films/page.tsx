import BlockRenderer from '@/components/BlockRenderer';
import { getAllFilmsWithRatings, getPageBySlug } from '@/sanity/lib/queries';
import type { PageBlock } from '@/sanity/lib/types';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata = {
  title: 'Films — Second Take',
  description: 'Browse all reviewed films, ratings, and editorial notes.',
};

export default async function FilmsPage() {
  const [page, allFilms] = await Promise.all([
    getPageBySlug('films'),
    getAllFilmsWithRatings(),
  ]);

  const fallbackBlocks: PageBlock[] = [
    {
      _key: 'default-films-list',
      _type: 'filmDirectoryBlock',
      heading: 'Discover films',
      layout: 'list',
      showFilters: true,
      defaultSort: 'highest-rated',
      filmSelectionMode: 'all',
    },
  ];

  const blocks = page?.blocks?.length ? page.blocks : fallbackBlocks;

  return (
    <div className="mx-auto flex w-full max-w-[1200px] flex-col items-start gap-[48px] px-[24px] py-[32px] md:gap-[64px] md:p-[48px]">
      <BlockRenderer blocks={blocks} allFilms={allFilms} />
    </div>
  );
}
