import { type SchemaTypeDefinition } from 'sanity';
import { filmType } from './film';
import { reviewType } from './review';
import { pageType } from './page';
import { siteSettingsType } from './siteSettings';
import { featuredFilmBlock } from './blocks/featuredFilmBlock';
import { filmDirectoryBlock } from './blocks/filmDirectoryBlock';
import { editorialNoteBlock } from './blocks/editorialNoteBlock';

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    filmType,
    reviewType,
    pageType,
    siteSettingsType,
    featuredFilmBlock,
    filmDirectoryBlock,
    editorialNoteBlock,
  ],
};
