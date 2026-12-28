import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { editorialPages, editorialPath, editorialPaths, fadeGuide, findEditorialPage, type Locale } from '@/lib/editorial';
import { shopBookingUrl } from '@/lib/site-url';
import { getTeamMember } from '@/lib/team-data';

interface PageProps {
    params: Promise<{ locale: string; section: string; slug: string }>;
}

const copy = {
    en: {
        home: 'Chicho Barbershop',
        visit: 'Location and hours',
        book: 'Book this service',
        meet: 'Meet',
        work: 'See work by',
        services: 'Explore our services',
        relatedGuide: 'Fade maintenance guide',
    },
    es: {
        home: 'Chicho Barbershop',
        visit: 'Ubicación y horarios',
        book: 'Reservar este servicio',
        meet: 'Conoce a',
        work: 'Mira el trabajo de',
        services: 'Conoce nuestros servicios',
        relatedGuide: 'Guía para mantener tu fade',
    },
};

async function getPage(params: PageProps['params']) {
    const { locale, section, slug } = await params;
    if (locale !== 'en' && locale !== 'es') notFound();
    const page = findEditorialPage(locale, section, slug);
    if (!page) notFound();
    return { page, locale } as const;
}

export const dynamicParams = false;
export const generateStaticParams = editorialPaths;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { page, locale } = await getPage(params);
    const { title, description, alt } = page[locale];
    const canonical = editorialPath(page, locale);
    return {
        title: title + ' | Chicho Barbershop',
        description,
        alternates: {
            canonical,
            languages: { en: editorialPath(page, 'en'), es: editorialPath(page, 'es') },
        },
        openGraph: {
            title,
            description,
            url: canonical,
            type: page.kind === 'guides' ? 'article' : 'website',
            locale: locale === 'en' ? 'en_US' : 'es_US',
            siteName: 'Chicho Barbershop',
            images: [{ url: page.image, alt }],
        },
    };
}

export default async function EditorialPage({ params }: PageProps) {
    const { page, locale } = await getPage(params);
    const otherLocale: Locale = locale === 'en' ? 'es' : 'en';
    const text = copy[locale];
    const content = page[locale];
    const professional = getTeamMember(page.profile);
    const bookingUrl = page.id === 'braids' || page.id === 'nails' ? professional?.bookingUrl : shopBookingUrl;
    const services = editorialPages.filter((entry) =>
        entry.kind === 'services' && entry.id !== page.id && (page.kind !== 'guides' || entry.id === 'haircuts')
    );

    return (
        <main lang={locale} className="mx-auto max-w-[1100px] px-5 py-6 sm:px-8 sm:py-8">
            <nav className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#2a2a2a] pb-5">
                <Link href="/" className="flex items-center gap-3 font-semibold text-white">
                    <Image src="/chicho-logo.webp" alt="" width={40} height={45} />
                    {text.home}
                </Link>
                <Link href={editorialPath(page, otherLocale)} hrefLang={otherLocale} lang={otherLocale} className="text-sm text-[#adff2f] underline underline-offset-4">
                    {otherLocale === 'es' ? 'Español' : 'English'}
                </Link>
            </nav>

            <article>
                <header className="grid items-center gap-8 border-b border-[#2a2a2a] pb-10 md:grid-cols-[1.25fr_1fr]">
                    <div>
                        <h1 className="mb-4 text-[clamp(2.75rem,6vw,5.5rem)] leading-[0.98] text-white" style={{ fontFamily: 'var(--font-bebas), sans-serif' }}>
                            {content.title}
                        </h1>
                        <p className="mb-6 max-w-xl leading-relaxed text-[#b5b5b5]">{content.description}</p>
                        <div className="flex flex-wrap items-center gap-4">
                            {page.kind === 'services' && bookingUrl && (
                                <a href={bookingUrl} className="btn-primary" target="_blank" rel="noopener noreferrer">{text.book}</a>
                            )}
                            <Link href="/#contact" className="text-sm text-[#adff2f] underline underline-offset-4">{text.visit}</Link>
                        </div>
                    </div>
                    <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-[#2a2a2a]">
                        <Image src={page.image} alt={content.alt} fill sizes="(max-width: 767px) 100vw, 480px" className="object-cover" />
                    </div>
                </header>

                <div className="max-w-[740px] space-y-8 py-10">
                    {page.kind === 'guides' && <p className="text-sm text-[#b5b5b5]">Chicho Barbershop</p>}
                    {content.sections.map(([heading, paragraph]) => (
                        <section key={heading}>
                            <h2 className="mb-2 text-2xl font-semibold text-white">{heading}</h2>
                            <p className="leading-relaxed text-[#b5b5b5]">{paragraph}</p>
                        </section>
                    ))}
                    {professional && (
                        <Link href={'/team/' + professional.slug} className="block w-fit text-[#adff2f] underline underline-offset-4">
                            {professional.workPhotos ? text.work : text.meet} {professional.name}
                        </Link>
                    )}
                    {page.id === 'haircuts' && (
                        <Link href={editorialPath(fadeGuide, locale)} className="block w-fit text-[#adff2f] underline underline-offset-4">
                            {text.relatedGuide}
                        </Link>
                    )}
                </div>

                <section className="border-y border-[#2a2a2a] py-7">
                    <h2 className="mb-3 text-xl font-semibold text-white">{text.services}</h2>
                    <ul className="flex flex-wrap gap-x-5 gap-y-3">
                        {services.map((service) => (
                            <li key={service.id}>
                                <Link href={editorialPath(service, locale)} className="text-sm text-[#adff2f] underline underline-offset-4">{service[locale].title}</Link>
                            </li>
                        ))}
                    </ul>
                </section>
            </article>

            <footer className="py-6 text-sm leading-relaxed text-[#b5b5b5]">
                <Link href="/#contact" className="underline underline-offset-4">869 E State St, Trenton, NJ 08609</Link>
                <span aria-hidden="true"> · </span>
                <a href="tel:+16093108842" className="underline underline-offset-4">(609) 310-8842</a>
            </footer>
        </main>
    );
}
