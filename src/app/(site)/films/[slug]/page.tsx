import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import FilmDetailView from '@/components/FilmDetailView';
import { getFilmBySlugWithReviews } from '@/sanity/lib/queries';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

interface FilmDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: FilmDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const film = await getFilmBySlugWithReviews(slug);

  if (!film) {
    return {
      title: 'Film Not Found — Second Take',
    };
  }

  return {
    title: `${film.title} (${film.releaseYear}) — Second Take`,
    description: film.synopsis,
  };
}

export default async function FilmDetailPage({ params }: FilmDetailPageProps) {
  const { slug } = await params;
  const film = await getFilmBySlugWithReviews(slug);

  if (!film) {
    notFound();
  }

  return <FilmDetailView film={film} />;
}
