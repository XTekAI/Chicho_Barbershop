'use client';

import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';

export type Lang = 'en' | 'es';

interface LanguageContextType {
    lang: Lang;
    toggleLang: () => void;
    setLanguage: (lang: Lang) => void;
}

const LanguageContext = createContext<LanguageContextType>({
    lang: 'en',
    toggleLang: () => {},
    setLanguage: () => {},
});

export function LanguageProvider({ children }: { children: ReactNode }) {
    const [lang, setLang] = useState<Lang>('en');

    useEffect(() => {
        const saved = localStorage.getItem('lang') as Lang | null;
        if (saved === 'en' || saved === 'es') setLang(saved);
    }, []);

    const setLanguage = useCallback((next: Lang) => {
        localStorage.setItem('lang', next);
        setLang(next);
    }, []);
    const toggleLang = () => setLanguage(lang === 'en' ? 'es' : 'en');

    return (
        <LanguageContext.Provider value={{ lang, toggleLang, setLanguage }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    return useContext(LanguageContext);
}
