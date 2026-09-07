import React from 'react';
import { useLanguage } from '@/i18n/LanguageContext';

const LanguageToggle = ({ className = '' }) => {
    const { lang, setLang, t } = useLanguage();

    return (
        <div
            className={`flex items-center gap-2 text-[10px] font-semibold uppercase tracking-widest-xl ${className}`}
            role="group"
            aria-label="Language"
        >
            <button
                type="button"
                onClick={() => setLang('en')}
                aria-pressed={lang === 'en'}
                aria-label={t.lang.switchToEn}
                className={`transition-opacity hover:opacity-100 ${lang === 'en' ? 'opacity-100' : 'opacity-45'}`}
            >
                {t.lang.en}
            </button>
            <span className="opacity-40" aria-hidden="true">
                /
            </span>
            <button
                type="button"
                onClick={() => setLang('pt')}
                aria-pressed={lang === 'pt'}
                aria-label={t.lang.switchToPt}
                className={`transition-opacity hover:opacity-100 ${lang === 'pt' ? 'opacity-100' : 'opacity-45'}`}
            >
                {t.lang.pt}
            </button>
        </div>
    );
};

export default LanguageToggle;
