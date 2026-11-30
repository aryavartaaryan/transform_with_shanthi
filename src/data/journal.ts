/**
 * Journal (blog) data.
 *
 * The existing website has a blog section with NO published articles ("No Blogs Found").
 * The journal is fully data-driven so articles can be added later:
 * add an entry to `articles` and it appears automatically — no code changes required.
 *
 * IMPORTANT: No articles have been fabricated. The journal renders a graceful
 * empty state until real articles are supplied.
 */

export interface Article {
  slug: string
  title: string
  excerpt: string
  category: string
  date: string
  readingTime: string
  cover: string
  body: string[]
}

export const articleCategories = [
  'Self-Discovery',
  'Healing',
  'Relationships',
  'Growth',
] as const

export const articles: Article[] = []

export const getArticle = (slug: string): Article | undefined =>
  articles.find((a) => a.slug === slug)
