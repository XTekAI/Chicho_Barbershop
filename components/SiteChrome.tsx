import type { ReactNode } from 'react';
import type { Lang } from '@/context/LanguageContext';
import Navbar from './Navbar';
import Footer from './Footer';
import BackToTop from './BackToTop';
import LoyaltyPopup from './LoyaltyPopup';

interface SiteChromeProps {
    children: ReactNode;
    home?: boolean;
    locale?: Lang;
    alternateHref?: string;
}

export default function SiteChrome({ children, home, locale, alternateHref }: SiteChromeProps) {
    return (
        <>
            <Navbar home={home} locale={locale} alternateHref={alternateHref} />
            {children}
            <Footer locale={locale} />
            <BackToTop />
            <LoyaltyPopup autoOpen={home} locale={locale} />
        </>
    );
}
