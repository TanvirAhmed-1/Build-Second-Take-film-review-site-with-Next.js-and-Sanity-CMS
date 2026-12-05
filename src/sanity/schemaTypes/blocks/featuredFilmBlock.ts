import { defineField, defineType } from 'sanity';

export const featuredFilmBlock = defineType({
  name: 'featuredFilmBlock',
  title: 'Featured Editorial Split',
  type: 'object',
  fields: [
    defineField({
      name: 'eyebrow',
      title: 'Eyebrow Label',
      type: 'string',
      initialValue: 'EDITOR’S PICK',
    }),
    defineField({
      name: 'film',
      title: 'Featured Film',
      type: 'reference',
      to: [{ type: 'film' }],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'ctaLabel',
      title: 'Button Label',
      type: 'string',
      initialValue: 'Read reviews',
    }),
    defineField({
      name: 'customSynopsis',
      title: 'Custom Synopsis Override (Optional)',
      type: 'text',
      rows: 3,
    }),
  ],
  preview: {
    select: {
      eyebrow: 'eyebrow',
      filmTitle: 'film.title',
      media: 'film.stillImage',
    },
    prepare({ eyebrow, filmTitle, media }) {
      return {
        title: filmTitle ? `Featured: ${filmTitle}` : 'Featured Editorial Split',
        subtitle: eyebrow || 'EDITOR’S PICK',
        media,
      };
    },
  },
});
