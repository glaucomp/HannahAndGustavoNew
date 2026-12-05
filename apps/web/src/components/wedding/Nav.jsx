import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { LanguageSwitch, useLanguage } from '@/i18n';

const Nav = () => {
    const { t } = useLanguage();
    const [solid, setSolid] = useState(false);
    const [open, setOpen] = useState(false);

    const links = [
        { href: '#home', label: t.nav.home },
        { href: '#party', label: t.nav.party },
        { href: '#location', label: t.nav.location },
        { href: '#dress', label: t.nav.dress },
        { href: '#rsvp', label: t.nav.rsvp },
    ];

    useEffect(() => {
        const onScroll = () => setSolid(window.scrollY > 60);

        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });

        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const overHero = !solid && !open;
    const linkColor = overHero
        ? 'text-[#F4EDE2] [text-shadow:0_1px_10px_rgba(0,0,0,0.45)]'
        : 'text-foreground';

    return (
        <header
            className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
                solid || open ? 'border-b border-border bg-background/95 backdrop-blur' : 'bg-transparent'
            }`}
        >
            <div className="mx-auto flex max-w-[72rem] items-center justify-between gap-4 px-6 py-5">
                <a href="#home" className={`font-display text-3xl font-bold tracking-[0.18em] sm:text-4xl ${linkColor}`}>
                    H &amp; G
                </a>
                <nav className="hidden items-center gap-8 md:flex">
                    {links.map((l) => (
                        <a
                            key={l.href}
                            href={l.href}
                            className={`text-xs font-bold uppercase tracking-[0.22em] transition-opacity hover:opacity-60 sm:text-sm ${linkColor}`}
                        >
                            {l.label}
                        </a>
                    ))}
                </nav>
                <div className="flex items-center gap-3 sm:gap-4">
                    <LanguageSwitch className={linkColor} />
                    <button
                        type="button"
                        aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
                        onClick={() => setOpen((v) => !v)}
                        className={`flex h-12 w-12 items-center justify-center md:hidden ${linkColor}`}
                    >
                        {open ? <X size={26} strokeWidth={2.4} /> : <Menu size={26} strokeWidth={2.4} />}
                    </button>
                </div>
            </div>
            {open && (
                <nav className="border-t border-border bg-background px-6 pb-6 md:hidden">
                    {links.map((l) => (
                        <a
                            key={l.href}
                            href={l.href}
                            onClick={() => setOpen(false)}
                            className="block border-b border-border/60 py-4 text-sm font-bold uppercase tracking-[0.22em] text-foreground"
                        >
                            {l.label}
                        </a>
                    ))}
                </nav>
            )}
        </header>
    );
};

export default Nav;
