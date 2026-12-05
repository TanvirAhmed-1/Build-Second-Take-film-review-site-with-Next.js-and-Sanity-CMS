import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import dotenv from 'dotenv';
import { createClient } from 'next-sanity';

dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });
dotenv.config({ path: path.resolve(process.cwd(), '.env') });

function readSanityCliToken(): string | undefined {
  const configPath = path.join(os.homedir(), '.config', 'sanity', 'config.json');
  if (!fs.existsSync(configPath)) return undefined;
  try {
    const raw = JSON.parse(fs.readFileSync(configPath, 'utf8')) as {
      authToken?: string;
    };
    return raw.authToken || undefined;
  } catch {
    return undefined;
  }
}

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';
const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2025-01-01';
const token = process.env.SANITY_API_WRITE_TOKEN || readSanityCliToken();

if (!projectId) {
  console.error(
    'Missing NEXT_PUBLIC_SANITY_PROJECT_ID. Run `npx sanity init` or add it to .env.local.',
  );
  process.exit(1);
}

if (!token) {
  console.error(
    'Missing write token. Either run `npx sanity login` or set SANITY_API_WRITE_TOKEN in .env.local.',
  );
  process.exit(1);
}

const client = createClient({
  projectId,
  dataset,
  apiVersion,
  token,
  useCdn: false,
});

function ptBlock(key: string, text: string) {
  return {
    _type: 'block',
    _key: key,
    style: 'normal',
    markDefs: [],
    children: [
      {
        _type: 'span',
        _key: `${key}-span`,
        text,
        marks: [],
      },
    ],
  };
}

interface SeedFilmSpec {
  id: string;
  title: string;
  slug: string;
  releaseYear: number;
  genre: string;
  runtimeMinutes: number;
  director: string;
  synopsis: string;
  imageFile: string;
  imageAlt: string;
  isEditorsPick?: boolean;
  review?: {
    id: string;
    reviewerName: string;
    headline: string;
    overallScore: number;
    storyScore: number;
    performancesScore: number;
    visualsScore: number;
    body: string[];
    spoilers?: string[];
  };
}

const FILMS: SeedFilmSpec[] = [
  {
    id: 'film-the-quiet-harbor',
    title: 'The Quiet Harbor',
    slug: 'the-quiet-harbor',
    releaseYear: 2026,
    genre: 'Drama',
    runtimeMinutes: 104,
    director: 'Maren Lindqvist',
    synopsis:
      'Returning home to a fading coastal town, a lighthouse keeper finds letters lost at sea.',
    imageFile: 'the-quiet-harbor.png',
    imageAlt:
      'Empty coastal cliff overlooking a glowing lighthouse at dusk as a figure looks out to sea',
    isEditorsPick: true,
    review: {
      id: 'review-the-quiet-harbor-1',
      reviewerName: 'Clara Bennett',
      headline: 'Where the tide keeps secrets',
      overallScore: 4,
      storyScore: 4.5,
      performancesScore: 4,
      visualsScore: 3.5,
      body: [
        'With salt in its air and grief at its heart, The Quiet Harbor finds poetry in a lighthouse keeper’s daily rituals. A cache of unsent letters draws her back into the life of the town she left behind. Small gestures carry the story, while the patient camera lets sea and silence say what its characters cannot.',
      ],
      spoilers: [
        'In the final act, the keeper discovers that the earliest letters were never addressed to her father—they were written by her estranged sister before the winter storm of 2011.',
        'Instead of mailing the last bundle, she leaves them inside the brass lantern housing as the town finally decommissions the beacon.',
      ],
    },
  },
  {
    id: 'film-one-stop-away',
    title: 'One Stop Away',
    slug: 'one-stop-away',
    releaseYear: 2025,
    genre: 'Comedy',
    runtimeMinutes: 96,
    director: 'Toby Marsh',
    synopsis:
      'Two strangers stranded at a windswept coastal bus shelter swap wild theories about the missing 4:15 coach.',
    imageFile: 'one-stop-away.png',
    imageAlt:
      'Two travelers waiting inside a weathered green coastal bus shelter in daylight',
    review: {
      id: 'review-one-stop-away-1',
      reviewerName: 'Marcus Reid',
      headline: 'Deadpan warmth on a coastal bench',
      overallScore: 3.75,
      storyScore: 4,
      performancesScore: 4,
      visualsScore: 3.25,
      body: [
        'Toby Marsh builds an entire two-hander out of missed timetables, lukewarm thermos tea, and sharp comic timing. What begins as mild irritation turns into an unexpectedly tender portrait of two people stalling before big life decisions.',
      ],
      spoilers: [
        'Both leads reveal in the last ten minutes that they deliberately let the earlier ferry leave without them.',
      ],
    },
  },
  {
    id: 'film-lanterns-in-the-rain',
    title: 'Lanterns in the Rain',
    slug: 'lanterns-in-the-rain',
    releaseYear: 2025,
    genre: 'Drama',
    runtimeMinutes: 112,
    director: 'Sora Takahashi',
    synopsis:
      'During a week of monsoon evenings, an archivist traces the vanished owner of a courtyard printshop.',
    imageFile: 'lanterns-in-the-rain.png',
    imageAlt:
      'Warm glowing paper lanterns suspended above a rain-slicked stone courtyard at twilight',
    review: {
      id: 'review-lanterns-in-the-rain-1',
      reviewerName: 'Elena Cho',
      headline: 'Amber light on wet cobblestones',
      overallScore: 3.6,
      storyScore: 3.5,
      performancesScore: 3.5,
      visualsScore: 4,
      body: [
        'Few recent dramas use nocturnal color with this much restraint. Sora Takahashi lets reflections in rainwater and paper lantern light carry the emotional weight of a neighborhood slowly changing hands.',
      ],
      spoilers: [
        'The final ledger entry proves the printmaker himself funded the preservation trust anonymously.',
      ],
    },
  },
  {
    id: 'film-the-evening-ferry',
    title: 'The Evening Ferry',
    slug: 'the-evening-ferry',
    releaseYear: 2024,
    genre: 'Drama',
    runtimeMinutes: 98,
    director: 'Nolan Vance',
    synopsis:
      'On the final seasonal crossing between two islands, crew and passengers reckon with an unscheduled detour.',
    imageFile: 'the-evening-ferry.png',
    imageAlt:
      'Passengers standing on an empty wooden ferry deck at dusk overlooking calm water',
    review: {
      id: 'review-the-evening-ferry-1',
      reviewerName: 'Clara Bennett',
      headline: 'A slow crossing in fading amber',
      overallScore: 3.4,
      storyScore: 3.5,
      performancesScore: 3.5,
      visualsScore: 3.2,
      body: [
        'Nolan Vance frames every conversation against open water and engine hum. Even when the third act drifts slightly off course, the quiet camaraderie on deck lingers long after the dock lights appear.',
      ],
      spoilers: [
        'The captain turns back only to pick up the retired harbormaster’s dog left on the outer pier.',
      ],
    },
  },
  {
    id: 'film-table-for-two',
    title: 'Table for Two',
    slug: 'table-for-two',
    releaseYear: 2023,
    genre: 'Comedy',
    runtimeMinutes: 91,
    director: 'Hannah Solis',
    synopsis:
      'Every Sunday for a year, an estranged father and daughter negotiate peace across a rain-streaked cafe booth.',
    imageFile: 'table-for-two.png',
    imageAlt:
      'Father and daughter seated across from each other in a cozy rain-streaked cafe window booth',
    review: {
      id: 'review-table-for-two-1',
      reviewerName: 'Devon Patel',
      headline: 'Sharp banter over espresso and rain',
      overallScore: 3.2,
      storyScore: 3.2,
      performancesScore: 3.5,
      visualsScore: 3,
      body: [
        'Set almost entirely within one corner booth, Table for Two relies on wry misunderstandings and lived-in chemistry. It occasionally repeats its beats, yet the closing reconciliation lands effortlessly.',
      ],
    },
  },
  {
    id: 'film-after-the-matinee',
    title: 'After the Matinee',
    slug: 'after-the-matinee',
    releaseYear: 2026,
    genre: 'Mystery',
    runtimeMinutes: 109,
    director: 'Iris Lindholm',
    synopsis:
      'A projectionist discovers an unmarked 35mm reel hidden behind the velvet curtains of a closing neighborhood cinema.',
    imageFile: 'when-morning-comes.png',
    imageAlt:
      'Quiet cobblestone alley leading toward the harbor at early morning light',
    review: {
      id: 'review-after-the-matinee-1',
      reviewerName: 'Marcus Reid',
      headline: 'Celluloid ghosts in an old booth',
      overallScore: 3.1,
      storyScore: 3.2,
      performancesScore: 3,
      visualsScore: 3.1,
      body: [
        'Part love letter to neighborhood repertory houses, part gentle detective story, Iris Lindholm’s film handles its mystery with tactile affection for splices, cue marks, and faded lobby cards.',
      ],
    },
  },
  {
    id: 'film-saltwater-post',
    title: 'Saltwater Post',
    slug: 'saltwater-post',
    releaseYear: 2025,
    genre: 'Documentary',
    runtimeMinutes: 86,
    director: 'Liam O’Connor',
    synopsis:
      'An intimate portrait of the last boat-delivered postal route serving three remote Atlantic islets.',
    imageFile: 'the-quiet-harbor.png',
    imageAlt: 'Rocky harbor shoreline overlooking a distant lighthouse',
    review: {
      id: 'review-saltwater-post-1',
      reviewerName: 'Elena Cho',
      headline: 'Measured rhythm of island mail',
      overallScore: 3.05,
      storyScore: 3,
      performancesScore: 3.1,
      visualsScore: 3.1,
      body: [
        'Without narration or score, Saltwater Post lets diesel engines, gulls, and kitchen-table conversations tell the story of a vanishing civic ritual.',
      ],
    },
  },
  {
    id: 'film-second-shift-blues',
    title: 'Second Shift Blues',
    slug: 'second-shift-blues',
    releaseYear: 2024,
    genre: 'Comedy',
    runtimeMinutes: 94,
    director: 'Maya Kapoor',
    synopsis:
      'A night-shift transit dispatcher talks three eccentric drivers through an unexpected coastal fog.',
    imageFile: 'one-stop-away.png',
    imageAlt: 'Rural bus shelter set against misty coastal hills',
    review: {
      id: 'review-second-shift-blues-1',
      reviewerName: 'Devon Patel',
      headline: 'Radio chatter with surprising soul',
      overallScore: 3.0,
      storyScore: 3,
      performancesScore: 3.2,
      visualsScore: 2.8,
      body: [
        'Maya Kapoor squeezes generous humor out of dashboard glow and late-night dispatcher banter, keeping the pacing nimble throughout.',
      ],
    },
  },
  {
    id: 'film-paper-courtyard',
    title: 'Paper Courtyard',
    slug: 'paper-courtyard',
    releaseYear: 2023,
    genre: 'Drama',
    runtimeMinutes: 116,
    director: 'Kenji Mori',
    synopsis:
      'Three generations gather to clear out a century-old calligraphy studio before winter arrives.',
    imageFile: 'lanterns-in-the-rain.png',
    imageAlt: 'Stone courtyard illuminated by hanging warm lanterns at night',
    review: {
      id: 'review-paper-courtyard-1',
      reviewerName: 'Clara Bennett',
      headline: 'Delicate ink and quiet departures',
      overallScore: 2.95,
      storyScore: 3,
      performancesScore: 3,
      visualsScore: 2.85,
      body: [
        'While the middle act lingers too long on family bookkeeping, Kenji Mori frames every drawer and scroll with quiet reverence.',
      ],
    },
  },
  {
    id: 'film-harbor-crossing',
    title: 'Harbor Crossing',
    slug: 'harbor-crossing',
    releaseYear: 2022,
    genre: 'Thriller',
    runtimeMinutes: 102,
    director: 'Arthur Bell',
    synopsis:
      'An insurance investigator boards a winter cargo ferry suspecting one passenger’s identity is borrowed.',
    imageFile: 'the-evening-ferry.png',
    imageAlt: 'Wooden vessel deck facing twilight sea',
    review: {
      id: 'review-harbor-crossing-1',
      reviewerName: 'Marcus Reid',
      headline: 'Tight suspense on open water',
      overallScore: 2.9,
      storyScore: 3,
      performancesScore: 2.9,
      visualsScore: 2.8,
      body: [
        'Arthur Bell keeps suspicion simmering beneath polite dining-room small talk until the final dockside confrontation.',
      ],
    },
  },
  {
    id: 'film-rain-on-glass',
    title: 'Rain on Glass',
    slug: 'rain-on-glass',
    releaseYear: 2025,
    genre: 'Romance',
    runtimeMinutes: 97,
    director: 'Camille Laurent',
    synopsis:
      'Two translators working on rival editions of the same novel accidentally share a corner cafe table every Tuesday.',
    imageFile: 'table-for-two.png',
    imageAlt: 'Warmly lit cafe table beside a rain-covered window',
    review: {
      id: 'review-rain-on-glass-1',
      reviewerName: 'Elena Cho',
      headline: 'Literary charm in soft focus',
      overallScore: 2.85,
      storyScore: 2.8,
      performancesScore: 3,
      visualsScore: 2.75,
      body: [
        'Though predictable in its broader beats, Camille Laurent’s ear for lexical sparring makes every Tuesday morning feel earned.',
      ],
    },
  },
  {
    id: 'film-northbound-44',
    title: 'Northbound 44',
    slug: 'northbound-44',
    releaseYear: 2023,
    genre: 'Documentary',
    runtimeMinutes: 89,
    director: 'Jonas Berg',
    synopsis:
      'Filmed across four seasons, commuters along a single coastal highway share why they never moved inland.',
    imageFile: 'one-stop-away.png',
    imageAlt: 'Coastal roadside stop bathed in overcast daylight',
    review: {
      id: 'review-northbound-44-1',
      reviewerName: 'Devon Patel',
      headline: 'Unhurried portraits at the curb',
      overallScore: 2.8,
      storyScore: 2.7,
      performancesScore: 2.9,
      visualsScore: 2.8,
      body: [
        'Jonas Berg resists tidy conclusions, letting sea wind and candid roadside interviews speak for themselves.',
      ],
    },
  },
  {
    id: 'film-copper-lantern',
    title: 'Copper Lantern',
    slug: 'copper-lantern',
    releaseYear: 2022,
    genre: 'Mystery',
    runtimeMinutes: 105,
    director: 'Nadia Vance',
    synopsis:
      'A restorer of antique theater sconces uncovers coded notes tucked behind gilded wall brackets.',
    imageFile: 'lanterns-in-the-rain.png',
    imageAlt: 'Lantern-lit alley framing an open doorway',
    review: {
      id: 'review-copper-lantern-1',
      reviewerName: 'Clara Bennett',
      headline: 'Atmospheric craft with a loose end',
      overallScore: 2.7,
      storyScore: 2.5,
      performancesScore: 2.8,
      visualsScore: 2.8,
      body: [
        'Rich production design and tactile workshop scenes compensate for a resolution that arrives a little too abruptly.',
      ],
    },
  },
  {
    id: 'film-last-deck-chair',
    title: 'Last Deck Chair',
    slug: 'last-deck-chair',
    releaseYear: 2022,
    genre: 'Comedy',
    runtimeMinutes: 88,
    director: 'Peter Vance',
    synopsis:
      'Off-season ferry attendants stage an unauthorized film festival for a dozen stranded tourists.',
    imageFile: 'the-evening-ferry.png',
    imageAlt: 'Quiet boat deck looking toward coastal hills at dusk',
    review: {
      id: 'review-last-deck-chair-1',
      reviewerName: 'Marcus Reid',
      headline: 'Breezy off-season mischief',
      overallScore: 2.6,
      storyScore: 2.5,
      performancesScore: 2.7,
      visualsScore: 2.6,
      body: [
        'Slight but endearing, Last Deck Chair thrives on improvised charm and dry maritime humor.',
      ],
    },
  },
  {
    id: 'film-winter-espresso',
    title: 'Winter Espresso',
    slug: 'winter-espresso',
    releaseYear: 2024,
    genre: 'Romance',
    runtimeMinutes: 93,
    director: 'Luca Moretti',
    synopsis:
      'Two insomniac bakers meet over early-morning deliveries in a quiet harbor district.',
    imageFile: 'table-for-two.png',
    imageAlt: 'Two people conversing in a warm cafe corner booth',
    review: {
      id: 'review-winter-espresso-1',
      reviewerName: 'Elena Cho',
      headline: 'Cozy warmth with familiar rhythms',
      overallScore: 2.5,
      storyScore: 2.5,
      performancesScore: 2.5,
      visualsScore: 2.5,
      body: [
        'Gentle and comforting, Winter Espresso rarely surprises, yet its dawn-lit interiors radiate genuine care.',
      ],
    },
  },
  {
    id: 'film-when-morning-comes',
    title: 'When Morning Comes',
    slug: 'when-morning-comes',
    releaseYear: 2024,
    genre: 'Drama',
    runtimeMinutes: 108,
    director: 'Julian Mercer',
    synopsis:
      'Walking through a quiet port district at daybreak, a sound recordist collects the final echoes of an old neighborhood.',
    imageFile: 'when-morning-comes.png',
    imageAlt:
      'Still from When Morning Comes showing a solitary figure on a cobblestone street at dawn',
  },
  {
    id: 'film-beacon-hill-notes',
    title: 'Beacon Hill Notes',
    slug: 'beacon-hill-notes',
    releaseYear: 2026,
    genre: 'Documentary',
    runtimeMinutes: 82,
    director: 'Hannah Solis',
    synopsis:
      'Field recordings and interviews with lighthouse technicians preparing a century-old station for archival preservation.',
    imageFile: 'the-quiet-harbor.png',
    imageAlt: 'Coastal headland and lighthouse seen across calm blue water',
  },
  {
    id: 'film-midnight-screen',
    title: 'Midnight Screen',
    slug: 'midnight-screen',
    releaseYear: 2025,
    genre: 'Thriller',
    runtimeMinutes: 101,
    director: 'Toby Marsh',
    synopsis:
      'An usher locked inside an empty coastal theater begins receiving cues from an empty projection booth.',
    imageFile: 'when-morning-comes.png',
    imageAlt: 'Empty harbor street outside closed shuttered storefronts',
  },
];

async function runSeed() {
  console.log(`Seeding Sanity dataset "${dataset}" for project "${projectId}"...`);

  const uniqueImages = Array.from(new Set(FILMS.map((f) => f.imageFile)));
  const imageAssetMap = new Map<string, string>();

  for (const filename of uniqueImages) {
    const filePath = path.resolve(process.cwd(), 'public', 'images', filename);
    if (!fs.existsSync(filePath)) {
      throw new Error(`Missing local image asset: ${filePath}`);
    }
    const asset = await client.assets.upload(
      'image',
      fs.createReadStream(filePath),
      { filename },
    );
    imageAssetMap.set(filename, asset._id);
    console.log(`Uploaded image asset: ${filename} -> ${asset._id}`);
  }

  // 1. Site Settings
  await client.createOrReplace({
    _id: 'siteSettings',
    _type: 'siteSettings',
    siteTitle: 'Second Take',
    navLinks: [
      {
        _key: 'nav-films',
        _type: 'navItem',
        label: 'Films',
        href: '/films',
      },
    ],
  });
  console.log('Seeded siteSettings.');

  // 2. Films & Reviews
  for (const spec of FILMS) {
    const assetId = imageAssetMap.get(spec.imageFile)!;
    await client.createOrReplace({
      _id: spec.id,
      _type: 'film',
      title: spec.title,
      slug: { _type: 'slug', current: spec.slug },
      releaseYear: spec.releaseYear,
      genre: spec.genre,
      runtimeMinutes: spec.runtimeMinutes,
      director: spec.director,
      synopsis: spec.synopsis,
      isEditorsPick: Boolean(spec.isEditorsPick),
      stillImage: {
        _type: 'image',
        alt: spec.imageAlt,
        asset: {
          _type: 'reference',
          _ref: assetId,
        },
      },
    });

    if (spec.review) {
      await client.createOrReplace({
        _id: spec.review.id,
        _type: 'review',
        film: {
          _type: 'reference',
          _ref: spec.id,
        },
        reviewerName: spec.review.reviewerName,
        headline: spec.review.headline,
        overallScore: spec.review.overallScore,
        storyScore: spec.review.storyScore,
        performancesScore: spec.review.performancesScore,
        visualsScore: spec.review.visualsScore,
        body: spec.review.body.map((p, idx) => ptBlock(`body-${idx}`, p)),
        spoilers: spec.review.spoilers
          ? spec.review.spoilers.map((p, idx) => ptBlock(`spoiler-${idx}`, p))
          : [],
        publishedAt: new Date('2026-11-15T12:00:00Z').toISOString(),
      });
    }
  }
  console.log(`Seeded ${FILMS.length} films and their reviews.`);

  // 3. Pages using Reusable Blocks
  await client.createOrReplace({
    _id: 'page-home',
    _type: 'page',
    title: 'Home',
    slug: { _type: 'slug', current: 'home' },
    blocks: [
      {
        _key: 'block-featured-hero',
        _type: 'featuredFilmBlock',
        eyebrow: 'EDITOR’S PICK',
        ctaLabel: 'Read reviews',
        film: {
          _type: 'reference',
          _ref: 'film-the-quiet-harbor',
        },
      },
      {
        _key: 'block-discover-grid',
        _type: 'filmDirectoryBlock',
        heading: 'Discover films',
        layout: 'grid',
        showFilters: true,
        defaultSort: 'highest-rated',
        itemsPerPage: 6,
        highlightFirstCard: true,
        filmSelectionMode: 'all',
      },
      {
        _key: 'block-discover-slider',
        _type: 'filmDirectoryBlock',
        heading: 'Screening reel',
        layout: 'slider',
        showFilters: true,
        defaultSort: 'highest-rated',
        sliderCaptionDesktop: 'Auto-looping reel · Hover to pause',
        sliderCaptionMobile: 'Auto-looping reel · Use arrows to step',
        autoPlayIntervalMs: 4000,
        highlightFirstCard: true,
        filmSelectionMode: 'all',
      },
    ],
  });

  await client.createOrReplace({
    _id: 'page-films',
    _type: 'page',
    title: 'Films',
    slug: { _type: 'slug', current: 'films' },
    blocks: [
      {
        _key: 'block-films-list',
        _type: 'filmDirectoryBlock',
        heading: 'Discover films',
        layout: 'list',
        showFilters: true,
        defaultSort: 'highest-rated',
        filmSelectionMode: 'all',
      },
    ],
  });

  console.log('Seeded Home and Films pages with reusable blocks.');
  console.log('Done! Visit http://localhost:3000 and http://localhost:3000/studio');
}

runSeed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
