import { defineField, defineType } from 'sanity';

export const reviewType = defineType({
  name: 'review',
  title: 'Review',
  type: 'document',
  fields: [
    defineField({
      name: 'film',
      title: 'Film',
      type: 'reference',
      to: [{ type: 'film' }],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'reviewerName',
      title: 'Reviewer Name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'headline',
      title: 'Review Headline',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'overallScore',
      title: 'Overall Score (0–5)',
      description: 'Optional explicit score. If omitted, calculated from Story, Performances, and Visuals.',
      type: 'number',
      validation: (rule) => rule.min(0).max(5),
    }),
    defineField({
      name: 'storyScore',
      title: 'Story Score (0.5–5)',
      type: 'number',
      validation: (rule) => rule.min(0.5).max(5),
    }),
    defineField({
      name: 'performancesScore',
      title: 'Performances Score (0.5–5)',
      type: 'number',
      validation: (rule) => rule.min(0.5).max(5),
    }),
    defineField({
      name: 'visualsScore',
      title: 'Visuals Score (0.5–5)',
      type: 'number',
      validation: (rule) => rule.min(0.5).max(5),
    }),
    defineField({
      name: 'body',
      title: 'Review Body',
      type: 'array',
      of: [{ type: 'block' }],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'spoilers',
      title: 'Spoiler Notes (Optional)',
      description: 'Hidden behind the "Show spoilers" button on the film detail page.',
      type: 'array',
      of: [{ type: 'block' }],
    }),
    defineField({
      name: 'publishedAt',
      title: 'Published At',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
    }),
  ],
  preview: {
    select: {
      title: 'headline',
      reviewer: 'reviewerName',
      filmTitle: 'film.title',
    },
    prepare({ title, reviewer, filmTitle }) {
      return {
        title: title || 'Untitled Review',
        subtitle: [filmTitle, reviewer].filter(Boolean).join(' — '),
      };
    },
  },
});
