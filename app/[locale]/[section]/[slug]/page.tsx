import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { editorialPages, editorialPath, editorialPaths, fadeGuide, findEditorialPage, type Locale } from '@/lib/editorial';
import { shopBookingUrl } from '@/lib/site-url';
import { getTeamMember } from '@/lib/team-data';
import { stories } from '@/lib/editorial-stories';
import styles from './editorial.module.css';

interface PageProps {
    params: Promise<{ locale: string; section: string; slug: string }>;
}

const copy = {
    en: {
        book: 'Book this service',
        meet: 'Meet',
        work: 'See work by',
    },
    es: {
        book: 'Reservar este servicio',
        meet: 'Conoce a',
        work: 'Mira el trabajo de',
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
    const es = locale === 'es';
    const text = copy[locale];
    const content = page[locale];
    const studio = stories[page.id];
    const story = studio[locale];
    const professional = getTeamMember(page.profile);
    const bookingUrl = page.id === 'braids' || page.id === 'nails' ? professional?.bookingUrl : shopBookingUrl;
    const guide = page.kind === 'guides';
    const atlas = page.id === 'haircuts';
    const related = guide ? editorialPages.filter((entry) => entry.id === 'haircuts') :
        atlas ? [fadeGuide, ...editorialPages.filter((entry) => entry.id === 'beard')] :
        editorialPages.filter((entry) => entry.kind === 'services' && entry.id !== page.id).slice(0, 2);
    const city = es ? ' en Trenton, NJ' : ' in Trenton, NJ';
    const headline = content.title.endsWith(city) ? content.title.slice(0, -city.length) : content.title;

    return (
        <main lang={locale} className={styles.page}>
            <nav className={styles.nav} aria-label={es ? 'Navegación' : 'Navigation'}>
                <Link href="/" className={styles.brand} aria-label="Chicho Barbershop">
                    <Image src="/chicho-logo.webp" alt="" width={39} height={44} />
                    <span>Chicho Barbershop</span>
                </Link>
                <div className={styles.navLinks}>
                    <Link href="/#services">{es ? 'Servicios' : 'Services'}</Link>
                    <Link href="/#contact">{es ? 'Ubicación' : 'Location'}</Link>
                    <Link href={editorialPath(page, otherLocale)} hrefLang={otherLocale} lang={otherLocale} className={styles.language}>
                        {otherLocale === 'es' ? 'ES' : 'EN'}
                    </Link>
                </div>
            </nav>

            <article>
                <header className={styles.hero}>
                    <div className={styles.heroPhoto}>
                        <Image src={studio.hero} alt={content.alt} fill preload sizes="100vw" style={{ objectPosition: studio.position }} />
                    </div>
                    <div className={styles.heroInner}>
                        <div className={styles.heroCopy}>
                            <p className={styles.kicker}>{story.label}</p>
                            <h1>{headline}{headline !== content.title && <span>{city}</span>}</h1>
                            <p className={styles.lede}>{story.intro}</p>
                            <div className={styles.actions}>
                                {bookingUrl && !guide ? <a className={styles.button} href={bookingUrl} target="_blank" rel="noopener noreferrer">{text.book}<span aria-hidden="true">↗</span></a> :
                                    <a className={styles.button} href="#looks">{es ? 'Cuándo volver' : 'When to go back'}<span aria-hidden="true">↓</span></a>}
                                {guide ? <a href="#care" className={styles.quietLink}>{es ? 'Cómo cuidarlo' : 'Hair care'}</a> :
                                    <a href="#looks" className={styles.quietLink}>{es ? 'Ver estilos' : 'Explore the styles'}</a>}
                            </div>
                        </div>
                    </div>
                </header>

                <section id="looks" className={styles.looks}>
                    <div className={styles.wrap}>
                        <div className={styles.sectionIntro}>
                            <h2>{story.comparison}</h2>
                            <p>{story.context}</p>
                        </div>
                        {guide ? (
                            <ol className={styles.timeline}>
                                {story.captions.map(([title, caption], index) => (
                                    <li key={title}>
                                        <span className={styles.stage} aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                                        <h3>{title}</h3>
                                        <p>{caption}</p>
                                    </li>
                                ))}
                            </ol>
                        ) : (
                            <div className={studio.photos.length === 2 ? styles.duo : styles.triptych}>
                                {story.captions.map(([title, caption], index) => (
                                    <figure className={atlas ? styles.fadeFrame : styles.frame} key={title}>
                                        <div className={styles.figurePhoto}>
                                            <Image src={studio.photos[index]} alt={title} fill sizes="(max-width: 620px) 100vw, (max-width: 1100px) 33vw, 520px" />
                                            {atlas && <span className={styles.fadeMark} data-zone={index} aria-hidden="true" />}
                                        </div>
                                        <figcaption><h3>{title}</h3><p>{caption}</p></figcaption>
                                    </figure>
                                ))}
                            </div>
                        )}
                        {atlas && <p className={styles.credit}>{es ? 'Imágenes ilustrativas del degradado.' : 'Illustrative fade references.'}</p>}
                    </div>
                </section>

                <section className={styles.inChair}>
                    <div className={styles.wrap}>
                        <div className={styles.advice}>
                            <p className={styles.kicker}>{es ? 'Tu próxima cita' : 'Your next visit'}</p>
                            <h2>{story.advice[0]}</h2>
                            <p className={styles.adviceText}>{story.advice[1]}</p>
                            {professional && <Link className={styles.quietLink} href={'/team/' + professional.slug}>
                                {professional.workPhotos ? text.work : text.meet} {professional.name} <span aria-hidden="true">↗</span>
                            </Link>}
                        </div>
                    </div>
                </section>

                <section id="care" className={styles.care}>
                    <div className={styles.wrap}>
                        <div className={styles.careGrid}>
                            <div><p className={styles.kicker}>{es ? 'Entre citas' : 'Between visits'}</p><h2>{story.careHeading}</h2></div>
                            <div>
                                {story.care.map(([title, description], i) => (
                                    <details key={title} name="editorial-care" open={i === 0}>
                                        <summary>{title}<span aria-hidden="true">+</span></summary>
                                        <p>{description}</p>
                                    </details>
                                ))}
                                <p className={styles.sources}>{es ? 'Fuentes' : 'Sources'} <span aria-hidden="true">·</span> {studio.sources.map(({ title, href }) => <a href={href} key={href}>{title}</a>)}</p>
                            </div>
                        </div>
                    </div>
                </section>

                <section className={styles.more}>
                    <div className={styles.wrap}>
                        <h2>{es ? 'Sigue explorando' : 'Keep exploring'}</h2>
                        <div className={styles.related}>
                            {related.map((entry) => <Link href={editorialPath(entry, locale)} key={entry.id}>
                                <Image src={entry.image} alt="" width={100} height={82} />
                                <span>{entry[locale].title}</span><span aria-hidden="true">↗</span>
                            </Link>)}
                        </div>
                    </div>
                </section>
            </article>
            <footer className={styles.footer}>
                <div className={styles.wrap}>
                    <Link href="/" className={styles.brand} aria-label="Chicho Barbershop">
                        <Image src="/chicho-logo.webp" alt="" width={52} height={59} /><span>Chicho Barbershop</span>
                    </Link>
                    <Link href="/#contact">869 E State St, Trenton, NJ 08609</Link>
                    <a href="tel:+16093108842">(609) 310-8842</a>
                </div>
            </footer>
        </main>
    );
}
