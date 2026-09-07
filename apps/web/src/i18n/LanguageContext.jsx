import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { translations } from './translations';

const STORAGE_KEY = 'hg-lang';
const LanguageContext = createContext(null);

const readLang = () => {
    try {
        return localStorage.getItem(STORAGE_KEY) === 'pt' ? 'pt' : 'en';
    } catch {
        return 'en';
    }
};

export const LanguageProvider = ({ children }) => {
    const [lang, setLangState] = useState(readLang);

    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, lang);
        } catch {
            /* ignore */
        }

        document.documentElement.lang = translations[lang].htmlLang;
    }, [lang]);

    const setLang = (next) => setLangState(next === 'pt' ? 'pt' : 'en');

    const value = useMemo(
        () => ({
            lang,
            setLang,
            t: translations[lang],
        }),
        [lang],
    );

    return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLanguage = () => {
    const ctx = useContext(LanguageContext);

    if (!ctx) {
        throw new Error('useLanguage must be used within LanguageProvider');
    }

    return ctx;
};
