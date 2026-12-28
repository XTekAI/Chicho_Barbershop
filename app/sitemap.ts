import type { MetadataRoute } from 'next';
import { siteUrl } from '@/lib/site-url';
import { teamMembers } from '@/lib/team-data';

export default function sitemap(): MetadataRoute.Sitemap {
    return [
        { url: siteUrl + '/' },
        ...teamMembers.map(({ slug }) => ({ url: siteUrl + '/team/' + slug })),
    ];
}
