// Last-modified date for pages that list content rather than carry their own date: home, section
// listings, category pages, tag pages and their pagination. A listing changes when an entry is
// added or substantively updated, so its date is the newest such date among the entries it lists.
// Pure (type-only imports), so scripts/markdown.test.mjs can test it; page-dates.ts feeds it the
// site's data.
import type { ContentRecord, ContentTypeInfo } from '~/shared/content-tools';

export interface ListingDateInput {
  items: ContentRecord[];
  types: Pick<ContentTypeInfo, 'slug' | 'listUrl'>[];
  categories: string[];
  /** Same slug function the tag routes use (cleanSlug). */
  slug: (tag: string) => string;
  /** ISO date; future-dated entries (upcoming events) haven't changed anything yet. */
  today: string;
}

export function createListingDateLookup({ items, types, categories, slug, today }: ListingDateInput) {
  const newest = (list: ContentRecord[]): string | undefined => {
    let max = '';
    for (const item of list) {
      for (const date of [item.date, item.modifiedDate]) {
        if (date && date <= today && date > max) max = date;
      }
    }
    return max || undefined;
  };

  const listUrlOf = new Map(types.map((t) => [t.slug, t.listUrl]));
  // Only entries with their own page: list-only types (events, clients) use the listing URL, and a
  // video paired with an article uses the article's.
  const byUrl = new Map(
    items.filter((item) => item.url.startsWith(`${listUrlOf.get(item.type)}/`)).map((item) => [item.url, item])
  );
  const categorySet = new Set(categories);
  // First path segment of each type's listing, e.g. "newsletter" → newsletters.
  const typeBySegment = new Map(types.map((t) => [t.listUrl.slice(1), t.slug]));

  /** Date for a page path without a trailing slash, or undefined if it doesn't list content. */
  return (path: string, keys?: string[]): string | undefined => {
    const entry = byUrl.get(path);
    if (entry) return newest([entry]);
    const [first, second, third, fourth] = path.split('/').filter(Boolean);
    if (!first) return newest(items);

    // Astro already sorted and paginated these entries. Use exactly the visible slice.
    if (keys) {
      const visible = new Set(keys);
      const type = categorySet.has(first) ? second : typeBySegment.get(first);
      const matches = (item: ContentRecord) =>
        second === 'tag' ? item.tags.some((tag) => visible.has(tag)) : visible.has(item.id);
      return newest(items.filter((item) => item.type === type && matches(item)));
    }

    if (categorySet.has(first)) {
      const inCategory = items.filter((i) => i.categories.includes(first));
      if (!second) return newest(inCategory);
      return third ? undefined : newest(inCategory.filter((i) => i.type === second));
    }

    const type = typeBySegment.get(first);
    if (!type) return undefined;
    const ofType = items.filter((i) => i.type === type);
    if (second === 'tag') {
      if (fourth) return undefined;
      return third ? newest(ofType.filter((i) => i.tags.some((tag) => slug(tag) === third))) : newest(ofType);
    }
    return second ? undefined : newest(ofType);
  };
}
