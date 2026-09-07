import React from 'react';
import { Helmet } from 'react-helmet';
import { ChevronDown, Church, GlassWater, UtensilsCrossed, Sunset, MapPin, Car, Baby, Clock } from 'lucide-react';
import Reveal from '@/components/Reveal';
import Nav from '@/components/wedding/Nav';
import Countdown from '@/components/wedding/Countdown';
import RsvpForm from '@/components/wedding/RsvpForm';
import Sprig from '@/components/wedding/Sprig';
import { useLanguage } from '@/i18n/LanguageContext';

const HERO = '/hero.png';
const VENUE = 'https://images.unsplash.com/photo-1567106931976-ef198a8f1b6b?w=1280&h=832&fit=crop&q=80';
const HOTEL = 'https://images.unsplash.com/photo-1642141355583-9e3d7512860f?w=1216&h=896&fit=crop&q=80';

const ADDRESS = '2 Quamby Pl, Noosa Heads QLD 4567, Australia';
const MAPS_LINK = 'https://www.google.com/maps/search/?api=1&query=Rickys+River+Bar+%26+Restaurant+2+Quamby+Pl+Noosa+Heads+QLD';

const scheduleIcons = [Church, GlassWater, UtensilsCrossed, Sunset];
const knowIcons = [Clock, Car, Baby];

const palette = [
    { key: 'ocean', hex: '#38596B' },
    { key: 'sage', hex: '#7E8C6E' },
    { key: 'sand', hex: '#E2D3BD' },
    { key: 'terracotta', hex: '#C77B58' },
    { key: 'navy', hex: '#22303C' },
];

const Divider = () => (
    <div className="mx-auto flex max-w-xs items-center gap-4 text-primary/60">
        <span className="h-px flex-1 bg-border" />
        <Sprig className="h-6 w-20" />
        <span className="h-px flex-1 bg-border" />
    </div>
);

const SectionLabel = ({ children }) => (
    <p className="text-[10px] uppercase tracking-widest-xl text-accent">{children}</p>
);

const HomePage = () => {
    const { t } = useLanguage();

    return (
        <div className="bg-background">
            <Helmet>
                <html lang={t.htmlLang} />
                <title>{t.meta.title}</title>
                <meta name="description" content={t.meta.description} />
            </Helmet>

            <Nav />

            <section id="home" className="relative flex min-h-[100dvh] items-center justify-center overflow-hidden bg-[#d2d6b1]">
                <img
                    src={HERO}
                    alt="Hannah & Gustavo"
                    className="absolute inset-0 h-full w-full object-cover object-center opacity-90"
                />
                <img
                    src="/vine-left.png"
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-[6%] left-0 z-[1] h-[76%] w-auto max-w-[28vw] object-contain object-left sm:max-w-[20vw] lg:max-w-[16vw]"
                />
                <img
                    src="/vine-right.png"
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-[6%] right-0 z-[1] h-[76%] w-auto max-w-[28vw] object-contain object-right sm:max-w-[20vw] lg:max-w-[16vw]"
                />
                <div className="absolute inset-0 z-[2] bg-gradient-to-b from-black/45 via-black/30 to-black/55" />
                <div className="relative z-10 w-full max-w-3xl px-6 text-center text-white">
                    <p className="text-[10px] font-semibold uppercase tracking-widest-xl text-white">{t.hero.gettingMarried}</p>
                    <h1 className="font-display mt-6 text-5xl font-semibold leading-[1.05] sm:text-7xl md:text-8xl">
                        Hannah
                        <span className="mx-3 italic font-semibold opacity-90">&amp;</span>
                        Gustavo
                    </h1>
                    <Sprig className="mx-auto mt-6 h-8 w-40 text-white/80" />
                    <p className="font-display mt-4 text-2xl font-semibold tracking-[0.18em] sm:text-3xl">24 . 04 . 2027</p>
                    <p className="mt-2 text-[11px] font-semibold uppercase tracking-widest-xl text-white">{t.hero.location}</p>
                    <div className="mt-12">
                        <Countdown />
                    </div>
                </div>
                <a
                    href="#party"
                    aria-label={t.hero.scrollParty}
                    className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-white"
                >
                    <ChevronDown size={26} strokeWidth={2} className="animate-bounce" />
                </a>
            </section>

            <section id="party" className="mx-auto max-w-[72rem] px-6 py-24 sm:py-32">
                <Reveal>
                    <div className="mx-auto max-w-2xl text-center">
                        <SectionLabel>{t.party.label}</SectionLabel>
                        <h2 className="font-display mt-5 text-4xl font-light sm:text-5xl">{t.party.title}</h2>
                        <p className="mt-6 text-sm leading-loose text-muted-foreground">{t.party.body}</p>
                        <p className="font-display mt-6 text-2xl italic text-primary">{t.party.signoff}</p>
                    </div>
                </Reveal>

                <div className="mt-20">
                    <Divider />
                    <ol className="mt-16 space-y-0 border-t border-border">
                        {t.schedule.map((item, i) => {
                            const Icon = scheduleIcons[i];

                            return (
                                <Reveal key={`${item.title}-${item.time}`} delay={i * 0.06}>
                                    <li className="grid grid-cols-[auto_1fr] items-start gap-6 border-b border-border py-8 sm:grid-cols-[7rem_auto_1fr] sm:gap-10">
                                        <span className="font-display order-2 text-xl text-accent sm:order-1">{item.time}</span>
                                        <span className="order-1 flex h-11 w-11 items-center justify-center rounded-full border border-primary/40 text-primary sm:order-2">
                                            <Icon size={18} strokeWidth={1.2} />
                                        </span>
                                        <div className="order-3 col-span-2 sm:col-span-1">
                                            <h3 className="font-display text-2xl font-light">{item.title}</h3>
                                            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.note}</p>
                                        </div>
                                    </li>
                                </Reveal>
                            );
                        })}
                    </ol>
                </div>

                <Reveal>
                    <div className="mt-16 bg-card px-6 py-10 sm:px-12">
                        <h3 className="font-display text-2xl font-light">{t.party.goodToKnow}</h3>
                        <div className="mt-8 grid gap-8 sm:grid-cols-3">
                            {t.know.map((g, i) => {
                                const Icon = knowIcons[i];

                                return (
                                    <div key={g.title} className="border-t border-border pt-5">
                                        <Icon size={18} strokeWidth={1.2} className="text-primary" />
                                        <p className="mt-3 text-[11px] uppercase tracking-widest-xl">{g.title}</p>
                                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{g.text}</p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </Reveal>
            </section>

            <section id="location" className="bg-card py-24 sm:py-32">
                <div className="mx-auto max-w-[72rem] px-6">
                    <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
                        <Reveal>
                            <img src={VENUE} alt={t.location.venueAlt} className="h-[26rem] w-full object-cover" />
                        </Reveal>
                        <Reveal delay={0.1}>
                            <SectionLabel>{t.location.label}</SectionLabel>
                            <h2 className="font-display mt-5 text-4xl font-light sm:text-5xl">{t.location.title}</h2>
                            <p className="mt-4 flex items-start gap-2 text-sm text-muted-foreground">
                                <MapPin size={16} strokeWidth={1.2} className="mt-0.5 shrink-0 text-accent" />
                                {ADDRESS}
                            </p>
                            <p className="mt-6 text-sm leading-loose text-muted-foreground">{t.location.body}</p>
                            <a
                                href={MAPS_LINK}
                                target="_blank"
                                rel="noreferrer"
                                className="mt-8 inline-flex min-h-[48px] items-center border border-foreground px-8 text-[11px] uppercase tracking-widest-xl transition-colors hover:bg-foreground hover:text-background active:scale-[0.98]"
                            >
                                {t.location.maps}
                            </a>
                        </Reveal>
                    </div>

                    <Reveal>
                        <div className="mt-16 border border-border">
                            <iframe
                                title={t.location.mapTitle}
                                src="https://www.google.com/maps?q=Rickys%20River%20Bar%20%26%20Restaurant%202%20Quamby%20Pl%20Noosa%20Heads%20QLD&output=embed"
                                className="h-[22rem] w-full"
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            />
                        </div>
                    </Reveal>

                    <div className="mt-20 grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
                        <Reveal>
                            <h3 className="font-display text-3xl font-light">{t.location.stay}</h3>
                            <ul className="mt-8 border-t border-border">
                                {t.location.hotels.map((h) => (
                                    <li key={h.name} className="border-b border-border py-5">
                                        <p className="text-sm font-medium">{h.name}</p>
                                        <p className="mt-1 text-sm text-muted-foreground">{h.detail}</p>
                                    </li>
                                ))}
                            </ul>
                            <p className="mt-8 text-sm leading-loose text-muted-foreground">
                                <span className="uppercase tracking-widest-xl text-foreground">{t.location.transportLabel}</span>{' '}
                                {t.location.transport}
                            </p>
                        </Reveal>
                        <Reveal delay={0.1}>
                            <img src={HOTEL} alt={t.location.hotelAlt} className="h-full min-h-[20rem] w-full object-cover" />
                        </Reveal>
                    </div>
                </div>
            </section>

            <section id="dress" className="mx-auto max-w-[56rem] px-6 py-24 text-center sm:py-32">
                <Reveal>
                    <SectionLabel>{t.dress.label}</SectionLabel>
                    <h2 className="font-display mt-5 text-4xl font-light sm:text-5xl">{t.dress.title}</h2>
                    <Sprig className="mx-auto mt-6 h-8 w-40 text-primary/70" />
                    <p className="mt-8 text-sm leading-loose text-muted-foreground">{t.dress.body}</p>
                    <div className="mt-12 grid gap-10 text-left sm:grid-cols-2">
                        <div className="border-t border-border pt-6">
                            <p className="text-[11px] uppercase tracking-widest-xl">{t.dress.her}</p>
                            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{t.dress.herBody}</p>
                        </div>
                        <div className="border-t border-border pt-6">
                            <p className="text-[11px] uppercase tracking-widest-xl">{t.dress.him}</p>
                            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{t.dress.himBody}</p>
                        </div>
                    </div>
                    <div className="mt-14">
                        <p className="text-[10px] uppercase tracking-widest-xl text-muted-foreground">{t.dress.palette}</p>
                        <div className="mt-6 flex justify-center gap-3 sm:gap-6">
                            {palette.map((c) => (
                                <div key={c.key} className="text-center">
                                    <span className="block h-16 w-12 sm:h-20 sm:w-20" style={{ backgroundColor: c.hex }} />
                                    <span className="mt-3 block text-[9px] uppercase tracking-widest-xl text-muted-foreground">
                                        {t.dress.colors[c.key]}
                                    </span>
                                </div>
                            ))}
                        </div>
                        <p className="mt-10 text-sm italic text-accent">{t.dress.white}</p>
                    </div>
                </Reveal>
            </section>

            <section id="rsvp" className="bg-card py-24 sm:py-32">
                <div className="mx-auto max-w-[56rem] px-6">
                    <Reveal>
                        <div className="text-center">
                            <SectionLabel>{t.rsvp.label}</SectionLabel>
                            <h2 className="font-display mt-5 text-4xl font-light sm:text-5xl">{t.rsvp.title}</h2>
                            <p className="mt-5 text-sm leading-loose text-muted-foreground">{t.rsvp.deadline}</p>
                        </div>
                    </Reveal>
                    <Reveal delay={0.1}>
                        <div className="mt-14">
                            <RsvpForm />
                        </div>
                    </Reveal>
                </div>
            </section>

            <footer className="border-t border-border py-14 text-center">
                <p className="font-display text-2xl tracking-[0.25em] text-muted-foreground">H &amp; G</p>
                <p className="mt-4 text-[10px] uppercase tracking-widest-xl text-muted-foreground">{t.footer.date}</p>
                <nav className="mt-6 flex flex-wrap justify-center gap-6 text-[10px] uppercase tracking-widest-xl text-muted-foreground">
                    <a href="#party" className="hover:text-foreground">{t.nav.party}</a>
                    <a href="#location" className="hover:text-foreground">{t.nav.location}</a>
                    <a href="#dress" className="hover:text-foreground">{t.nav.dress}</a>
                    <a href="#rsvp" className="hover:text-foreground">{t.nav.rsvp}</a>
                </nav>
                <p className="mt-8 text-[10px] text-muted-foreground/80">
                    &copy; {new Date().getFullYear()} Hannah &amp; Gustavo
                </p>
            </footer>
        </div>
    );
};

export default HomePage;
