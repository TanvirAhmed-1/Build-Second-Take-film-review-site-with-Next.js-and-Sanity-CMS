# Second Take

An editorial film review site built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and embedded **Sanity CMS**.

## Features

- **CMS-Driven Reusable Page Blocks** (`Page` documents composed from `featuredFilmBlock`, `filmDirectoryBlock`, and `editorialNoteBlock`):
  - **Featured Editorial Split**: Editor's Pick showcase with title, release metadata, fractional 5-star rating, synopsis, 16:10 film still, and CTA link.
  - **Film Directory Block** (3 switchable layouts managed from Sanity Studio):
    - **Grid Cards**: Cinema-ticket chamfered cards with dynamic pagination (`Showing 1–6 of 18 films`), hover/featured crimson card highlight, and Genre / Release year / Sort filters.
    - **Slider Cards**: Auto-looping horizontal reel with hover/focus pause, keyboard arrow support, previous/next controls, and active slide indicators.
    - **Editorial List**: Compact editorial row listing with framed thumbnail, metadata, and fractional star ratings (`Unrated` fallback when no scored reviews exist).
- **Film Detail & Reviews Page** (`/films/[slug]`):
  - Back navigation, editorial film header & 16:10 still, aggregate rating computed dynamically from linked `review` documents, criterion breakdown (`Story`, `Performances`, `Visuals`), Portable Text review body, and interactive **Show spoilers / Hide spoilers** toggle.
- **Embedded Sanity Studio** (`/studio`):
  - Live updates (`useCdn: false`, `dynamic = 'force-dynamic'`, `revalidate = 0`) so any edit published in `/studio` immediately reflects on the site.

## Local Setup

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Configure Sanity environment**

   Copy `.env.example` to `.env.local` (or run `npx sanity init` to create/link a Sanity project):

   ```bash
   cp .env.example .env.local
   ```

   Fill in your Sanity Project ID and Dataset in `.env.local`:

   ```env
   NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
   NEXT_PUBLIC_SANITY_DATASET=production
   NEXT_PUBLIC_SANITY_API_VERSION=2025-01-01
   ```

3. **Authenticate & seed sample content (18 films, reviews & pages)**

   Either log in via Sanity CLI (`npx sanity login`) or provide `SANITY_API_WRITE_TOKEN` in `.env.local`, then run:

   ```bash
   npm run seed
   ```

4. **Run the development server**

   ```bash
   npm run dev
   ```

   - Public site: [http://localhost:3000](http://localhost:3000)
   - Directory views: [http://localhost:3000/?view=grid](http://localhost:3000/?view=grid), [http://localhost:3000/?view=slider](http://localhost:3000/?view=slider), [http://localhost:3000/?view=list](http://localhost:3000/?view=list), and [http://localhost:3000/films](http://localhost:3000/films)
   - Sanity Studio: [http://localhost:3000/studio](http://localhost:3000/studio)

## Project Structure

- `src/sanity/schemaTypes/` — Document schemas (`film`, `review`, `page`, `siteSettings`) and reusable block schemas (`featuredFilmBlock`, `filmDirectoryBlock`, `editorialNoteBlock`)
- `src/sanity/lib/` — Uncached Sanity client, image URL builder, TypeScript types, and GROQ queries
- `src/components/` — `Header`, `StarRating`, `TicketCard`, `SpoilerToggle`, `FilmDetailView`, `BlockRenderer`, and block components under `src/components/blocks/`
- `src/app/(site)/` — Public Next.js App Router pages (`/`, `/films`, `/films/[slug]`)
- `src/app/studio/[[...tool]]/` — Embedded Sanity Studio
- `scripts/seed.ts` — Idempotent seed script uploading local film stills and creating 18 sample films, reviews, and page blocks
