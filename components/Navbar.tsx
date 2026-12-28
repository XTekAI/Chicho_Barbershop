'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import brandLogo from '@/public/chicho-logo.webp';

import { useState, useEffect } from 'react';
import { useLanguage, type Lang } from '@/context/LanguageContext';
import { useLoyalty } from '@/context/LoyaltyContext';
import { translations } from '@/lib/translations';

export default function Navbar({ home = false, locale, alternateHref }: { home?: boolean; locale?: Lang; alternateHref?: string }) {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const { lang: preferredLanguage, toggleLang, setLanguage } = useLanguage();
    const lang = locale ?? preferredLanguage;
    const router = useRouter();

    useEffect(() => {
        if (locale) setLanguage(locale);
    }, [locale, setLanguage]);

    const changeLanguage = () => {
        if (alternateHref) {
            setMenuOpen(false);
            router.push(alternateHref);
        } else {
            toggleLang();
        }
    };
    const { openLoyalty } = useLoyalty();
    const t = translations[lang].nav;

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const homePath = home ? '' : '/';
    const navLinks = [
        { label: t.services, href: homePath + '#services' },
        { label: t.gallery, href: homePath + '#gallery' },
        { label: t.team, href: homePath + '#team' },
        { label: t.about, href: homePath + '#about' },
        { label: t.contact, href: homePath + '#contact' },
    ];

    return (
        <nav
            style={{
                position: 'fixed',
                top: '1rem',
                left: '1rem',
                right: '1rem',
                zIndex: 1000,
                borderRadius: '12px',
                padding: '0.5rem 1.5rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                transition: 'all 0.3s ease',
                background: scrolled ? 'rgba(10, 10, 10, 0.95)' : 'rgba(10, 10, 10, 0.5)',
                backdropFilter: 'blur(16px)',
                border: scrolled ? '1px solid #2a2a2a' : '1px solid rgba(42,42,42,0.3)',
                boxShadow: scrolled ? '0 8px 32px rgba(0,0,0,0.6)' : 'none',
            }}
        >
            <a
                href={home ? '#' : '/'}
                onClick={() => setMenuOpen(false)}
                aria-label={lang === 'en' ? 'Chicho Barbershop — Home' : 'Chicho Barbershop — Inicio'}
                style={{ display: 'block', flexShrink: 0 }}
            >
                <Image src={brandLogo} alt="" width={64} height={72} loading="eager" />
            </a>

            {/* Desktop Nav */}
            <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }} className="desktop-nav">
                {navLinks.map((link) => (
                    <a
                        key={link.href}
                        href={link.href}
                        style={{ color: '#aaa', textDecoration: 'none', fontSize: '0.85rem', fontWeight: 500, letterSpacing: '0.05em', textTransform: 'uppercase', transition: 'color 0.2s ease' }}
                        onMouseEnter={(e) => ((e.target as HTMLElement).style.color = '#ADFF2F')}
                        onMouseLeave={(e) => ((e.target as HTMLElement).style.color = '#aaa')}
                    >
                        {link.label}
                    </a>
                ))}

                {/* Loyalty program */}
                <button
                    onClick={openLoyalty}
                    suppressHydrationWarning
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.4rem',
                        background: 'none',
                        border: 'none',
                        padding: 0,
                        cursor: 'pointer',
                        fontFamily: 'inherit',
                        color: '#ADFF2F',
                        fontSize: '0.85rem',
                        fontWeight: 500,
                        letterSpacing: '0.05em',
                        textTransform: 'uppercase',
                        transition: 'opacity 0.2s ease',
                    }}
                    onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.opacity = '0.7')}
                    onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.opacity = '1')}
                >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <rect x="3" y="8" width="18" height="13" rx="2" />
                        <line x1="12" y1="8" x2="12" y2="21" />
                        <line x1="3" y1="13" x2="21" y2="13" />
                        <path d="M12 8S10.5 3 8 3a2.5 2.5 0 000 5zM12 8s1.5-5 4-5a2.5 2.5 0 010 5z" />
                    </svg>
                    {t.loyalty}
                </button>

                {/* Language toggle */}
                <button
                    onClick={changeLanguage}
                    suppressHydrationWarning
                    style={{
                        display: 'flex',
                        background: '#1a1a1a',
                        border: '1px solid #2a2a2a',
                        borderRadius: '100px',
                        padding: '3px',
                        cursor: 'pointer',
                        gap: '2px',
                    }}
                    aria-label={lang === 'en' ? 'Change language' : 'Cambiar idioma'}
                >
                    {(['en', 'es'] as const).map((l) => (
                        <span
                            key={l}
                            style={{
                                padding: '3px 10px',
                                borderRadius: '100px',
                                fontSize: '0.72rem',
                                fontWeight: 700,
                                letterSpacing: '0.08em',
                                transition: 'all 0.2s ease',
                                background: lang === l ? '#ADFF2F' : 'transparent',
                                color: lang === l ? '#0a0a0a' : '#555',
                            }}
                        >
                            {l.toUpperCase()}
                        </span>
                    ))}
                </button>

                <a
                    href="https://book.squareup.com/appointments/fizei3yso5d64r/location/LE9WWBS6A0PFZ/services"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                    style={{ padding: '0.6rem 1.2rem', fontSize: '0.8rem' }}
                >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                    </svg>
                    {t.bookNow}
                </a>
            </div>

            {/* Mobile Hamburger */}
            <button
                onClick={() => setMenuOpen(!menuOpen)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'none', flexDirection: 'column', gap: '5px', padding: '4px', width: '44px', minHeight: '44px', alignItems: 'center', justifyContent: 'center' }}
                className="mobile-menu-btn"
                aria-label={lang === 'en' ? 'Toggle menu' : 'Abrir o cerrar menú'}
                aria-expanded={menuOpen}
                aria-controls={menuOpen ? 'mobile-navigation' : undefined}
            >
                {[0, 1, 2].map((i) => (
                    <span key={i} style={{ display: 'block', width: '22px', height: '2px', background: '#ADFF2F', transition: 'all 0.3s ease' }} />
                ))}
            </button>

            {/* Mobile Dropdown */}
            {menuOpen && (
                <div id="mobile-navigation" className="mobile-navigation" style={{
                    position: 'absolute', top: 'calc(100% + 0.5rem)', left: 0, right: 0,
                    background: 'rgba(10,10,10,0.98)', backdropFilter: 'blur(16px)',
                    border: '1px solid #2a2a2a', borderRadius: '12px',
                    padding: '1rem', maxHeight: 'calc(100dvh - 8rem)', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '0.75rem',
                }}>
                    {/* Language toggle mobile */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: '0.75rem', borderBottom: '1px solid #1a1a1a' }}>
                        <span style={{ color: '#555', fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                            {lang === 'en' ? 'Language' : 'Idioma'}
                        </span>
                        <button
                            onClick={changeLanguage}
                            aria-label={lang === 'en' ? 'Change language' : 'Cambiar idioma'}
                            suppressHydrationWarning
                            style={{ display: 'flex', background: '#1a1a1a', border: '1px solid #2a2a2a', borderRadius: '100px', padding: '3px', cursor: 'pointer', gap: '2px' }}
                        >
                            {(['en', 'es'] as const).map((l) => (
                                <span
                                    key={l}
                                    style={{
                                        padding: '3px 10px', borderRadius: '100px', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.08em',
                                        transition: 'all 0.2s ease',
                                        background: lang === l ? '#ADFF2F' : 'transparent',
                                        color: lang === l ? '#0a0a0a' : '#555',
                                    }}
                                >
                                    {l.toUpperCase()}
                                </span>
                            ))}
                        </button>
                    </div>

                    {navLinks.map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            onClick={() => setMenuOpen(false)}
                            style={{ color: '#aaa', textDecoration: 'none', fontSize: '1rem', fontWeight: 500, letterSpacing: '0.05em', textTransform: 'uppercase', padding: '0.5rem 0', borderBottom: '1px solid #1a1a1a' }}
                        >
                            {link.label}
                        </a>
                    ))}

                    {/* Loyalty program */}
                    <button
                        onClick={() => { setMenuOpen(false); openLoyalty(); }}
                        suppressHydrationWarning
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            background: 'none',
                            border: 'none',
                            borderBottom: '1px solid #1a1a1a',
                            padding: '0.5rem 0',
                            cursor: 'pointer',
                            fontFamily: 'inherit',
                            textAlign: 'left',
                            color: '#ADFF2F',
                            fontSize: '1rem',
                            fontWeight: 500,
                            letterSpacing: '0.05em',
                            textTransform: 'uppercase',
                        }}
                    >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                            <rect x="3" y="8" width="18" height="13" rx="2" />
                            <line x1="12" y1="8" x2="12" y2="21" />
                            <line x1="3" y1="13" x2="21" y2="13" />
                            <path d="M12 8S10.5 3 8 3a2.5 2.5 0 000 5zM12 8s1.5-5 4-5a2.5 2.5 0 010 5z" />
                        </svg>
                        {t.loyalty}
                    </button>

                    <a
                        href="https://book.squareup.com/appointments/fizei3yso5d64r/location/LE9WWBS6A0PFZ/services"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary"
                        style={{ marginTop: '0.5rem', justifyContent: 'center' }}
                    >
                        {t.bookNow}
                    </a>
                </div>
            )}

            <style jsx>{`
                @media (min-width: 901px) { .mobile-navigation { display: none !important; } }
                @media (max-width: 900px) {
                    .desktop-nav { display: none !important; }
                    .mobile-menu-btn { display: flex !important; }
                }
            `}</style>
        </nav>
    );
}
