// Feeds the site's content index to the listing-date lookup (listing-dates.ts). MetaTags.astro
// only asks for this when a page doesn't already publish its own modified date.
import { getContentApiData } from '~/utils/content-api';
import { SITE_CATEGORIES } from '~/utils/content-categories';
import { createListingDateLookup } from '~/utils/listing-dates';
import { cleanSlug } from '~/utils/permalinks';

let cache: Promise<ReturnType<typeof createListingDateLookup>> | undefined;

const build = async () => {
  const { index } = await getContentApiData();
  return createListingDateLookup({
    items: index.items,
    types: index.types,
    categories: SITE_CATEGORIES.map((c) => c.slug),
    slug: cleanSlug,
    today: new Date().toISOString().slice(0, 10),
  });
};

/** Newest entry date for a listing-style page path (no trailing slash), if it lists content. */
export const getListingModifiedDate = async (path: string, keys?: string[]): Promise<string | undefined> =>
  (await (cache ??= build()))(path, keys);
