import { defineField, defineType } from 'sanity';

export const filmType = defineType({
  name: 'film',
  title: 'Film',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'releaseYear',
      title: 'Release Year',
      type: 'number',
      validation: (rule) => rule.required().integer().min(1900).max(2100),
    }),
    defineField({
      name: 'genre',
      title: 'Genre',
      type: 'string',
      options: {
        list: [
          { title: 'Drama', value: 'Drama' },
          { title: 'Comedy', value: 'Comedy' },
          { title: 'Thriller', value: 'Thriller' },
          { title: 'Documentary', value: 'Documentary' },
          { title: 'Mystery', value: 'Mystery' },
          { title: 'Sci-Fi', value: 'Sci-Fi' },
          { title: 'Romance', value: 'Romance' },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'runtimeMinutes',
      title: 'Runtime (minutes)',
      type: 'number',
      validation: (rule) => rule.required().integer().min(1).max(600),
    }),
    defineField({
      name: 'director',
      title: 'Director',
      type: 'string',
    }),
    defineField({
      name: 'synopsis',
      title: 'Synopsis',
      type: 'text',
      rows: 3,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'stillImage',
      title: 'Film Still Image',
      type: 'image',
      options: {
        hotspot: true,
      },
      fields: [
        defineField({
          name: 'alt',
          title: 'Alternative Text',
          type: 'string',
        }),
      ],
    }),
    defineField({
      name: 'isEditorsPick',
      title: "Editor's Pick",
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'cardActionLabel',
      title: 'Card Action Label (Optional)',
      description: 'Defaults to "Read review" on featured/active cards and "View note" on standard cards.',
      type: 'string',
    }),
  ],
  preview: {
    select: {
      title: 'title',
      year: 'releaseYear',
      genre: 'genre',
      media: 'stillImage',
    },
    prepare({ title, year, genre, media }) {
      return {
        title: title || 'Untitled Film',
        subtitle: [year, genre].filter(Boolean).join(' · '),
        media,
      };
    },
  },
});
