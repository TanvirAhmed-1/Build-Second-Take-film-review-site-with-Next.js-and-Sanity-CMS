import type {
  DirectoryLayout,
  FilmItem,
  PageBlock,
} from '@/sanity/lib/types';
import FeaturedFilmSection from './blocks/FeaturedFilmSection';
import FilmDirectorySection from './blocks/FilmDirectorySection';
import EditorialNoteSection from './blocks/EditorialNoteSection';

interface BlockRendererProps {
  blocks: PageBlock[];
  allFilms: FilmItem[];
  directoryLayoutOverride?: DirectoryLayout;
}

export default function BlockRenderer({
  blocks,
  allFilms,
  directoryLayoutOverride,
}: BlockRendererProps) {
  if (!blocks?.length) return null;

  const firstDirectoryKey = blocks.find(
    (b) => b._type === 'filmDirectoryBlock',
  )?._key;

  return (
    <>
      {blocks.map((block) => {
        switch (block._type) {
          case 'featuredFilmBlock':
            return <FeaturedFilmSection key={block._key} data={block} />;
          case 'filmDirectoryBlock':
            return (
              <FilmDirectorySection
                key={block._key}
                data={block}
                allFilms={allFilms}
                overrideLayout={
                  block._key === firstDirectoryKey
                    ? directoryLayoutOverride
                    : undefined
                }
              />
            );
          case 'editorialNoteBlock':
            return <EditorialNoteSection key={block._key} data={block} />;
          default:
            return null;
        }
      })}
    </>
  );
}
