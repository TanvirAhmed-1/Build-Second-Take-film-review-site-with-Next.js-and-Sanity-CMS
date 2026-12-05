import { defineField, defineType } from 'sanity';

export const filmDirectoryBlock = defineType({
  name: 'filmDirectoryBlock',
  title: 'Film Directory Section',
  type: 'object',
  fields: [
    defineField({
      name: 'heading',
      title: 'Section Heading',
      type: 'string',
      initialValue: 'Discover films',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'layout',
      title: 'Display Layout',
      type: 'string',
      options: {
        list: [
          { title: 'Grid Cards (Cinema Ticket Grid)', value: 'grid' },
          { title: 'Slider Cards (Auto-Looping Reel)', value: 'slider' },
          { title: 'Editorial List (Compact Rows)', value: 'list' },
        ],
        layout: 'radio',
      },
      initialValue: 'grid',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'showFilters',
      title: 'Show Genre, Year & Sort Filters',
      type: 'boolean',
      initialValue: true,
    }),
    defineField({
      name: 'defaultSort',
      title: 'Default Sort Order',
      type: 'string',
      options: {
        list: [
          { title: 'Highest rated', value: 'highest-rated' },
          { title: 'Newest first', value: 'newest' },
          { title: 'Oldest first', value: 'oldest' },
          { title: 'Title A–Z', value: 'title-asc' },
        ],
      },
      initialValue: 'highest-rated',
    }),
    defineField({
      name: 'itemsPerPage',
      title: 'Items Per Page (Grid Layout)',
      type: 'number',
      initialValue: 6,
      validation: (rule) => rule.integer().min(1).max(24),
    }),
    defineField({
      name: 'sliderCaptionDesktop',
      title: 'Slider Caption (Desktop)',
      type: 'string',
      initialValue: 'Auto-looping reel · Hover to pause',
    }),
    defineField({
      name: 'sliderCaptionMobile',
      title: 'Slider Caption (Mobile)',
      type: 'string',
      initialValue: 'Auto-looping reel · Use arrows to step',
    }),
    defineField({
      name: 'autoPlayIntervalMs',
      title: 'Auto-Play Interval (ms)',
      type: 'number',
      initialValue: 4000,
      validation: (rule) => rule.integer().min(1500).max(15000),
    }),
    defineField({
      name: 'highlightFirstCard',
      title: 'Highlight Featured/Active Ticket Card in Crimson',
      type: 'boolean',
      initialValue: true,
    }),
    defineField({
      name: 'filmSelectionMode',
      title: 'Film Selection Mode',
      type: 'string',
      options: {
        list: [
          { title: 'All Published Films', value: 'all' },
          { title: 'Manually Curated Films', value: 'manual' },
        ],
      },
      initialValue: 'all',
    }),
    defineField({
      name: 'selectedFilms',
      title: 'Selected Films (when Manually Curated)',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'film' }] }],
      hidden: ({ parent }) => parent?.filmSelectionMode !== 'manual',
    }),
  ],
  preview: {
    select: {
      heading: 'heading',
      layout: 'layout',
    },
    prepare({ heading, layout }) {
      const labels: Record<string, string> = {
        grid: 'Grid Cards',
        slider: 'Auto-Loop Slider',
        list: 'Editorial List',
      };
      return {
        title: heading || 'Film Directory',
        subtitle: `Layout: ${labels[layout] || layout || 'grid'}`,
      };
    },
  },
});
