import type { MetadataRoute } from 'next';
import { editorialPages, editorialPath, locales } from '@/lib/editorial';
import { siteUrl } from '@/lib/site-url';
import { teamMembers } from '@/lib/team-data';

export default function sitemap(): MetadataRoute.Sitemap {
    return [
        { url: siteUrl + '/' },
        ...editorialPages.flatMap((page) => locales.map((locale) => ({ url: siteUrl + editorialPath(page, locale) }))),
        ...teamMembers.map(({ slug }) => ({ url: siteUrl + '/team/' + slug })),
    ];
}
