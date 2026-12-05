import React from 'react';
import { Helmet } from 'react-helmet';
import { ChevronDown, Church, GlassWater, UtensilsCrossed, Wine, MapPin, Car, Clock } from 'lucide-react';
import Reveal from '@/components/Reveal';
import Nav from '@/components/wedding/Nav';
import Countdown from '@/components/wedding/Countdown';
import RsvpForm from '@/components/wedding/RsvpForm';
import Sprig from '@/components/wedding/Sprig';
import { useLanguage } from '@/i18n';

const HERO = '/hero.png?v=arch';
const VENUE = 'https://images.unsplash.com/photo-1567106931976-ef198a8f1b6b?w=1280&h=832&fit=crop&q=80';
const HOTEL = '/images/rickys-sunset.jpg';

const ADDRESS = '2 Quamby Pl, Noosa Heads QLD 4567, Australia';
const MAPS_LINK = 'https://www.google.com/maps/search/?api=1&query=Rickys+River+Bar+%26+Restaurant+2+Quamby+Pl+Noosa+Heads+QLD';

const scheduleIcons = [Church, GlassWater, UtensilsCrossed, Wine];
const knowIcons = [Clock, Car];
const paletteHex = [
    { key: 'butter', hex: '#E2C876' },
    { key: 'powder', hex: '#80AAC8' },
    { key: 'pink', hex: '#D6A7AA' },
    { key: 'peach', hex: '#E18D68' },
    { key: 'cobalt', hex: '#1E4E88' },
    { key: 'cream', hex: '#EDE2D4' },
];

const Divider = () => (
    <div className="mx-auto flex max-w-xs items-center gap-4 text-primary/60">
        <span className="h-px flex-1 bg-border" />
        <Sprig className="h-6 w-20" />
        <span className="h-px flex-1 bg-border" />
    </div>
);

const SectionLabel = ({ children }) => (
    <p className="text-[10px] font-semibold uppercase tracking-widest-xl text-accent">{children}</p>
);

const HomePage = () => {
    const { t } = useLanguage();
    const schedule = t.schedule.map((item, i) => ({ ...item, icon: scheduleIcons[i] }));
    const goodToKnow = t.know.map((item, i) => ({ ...item, icon: knowIcons[i] }));

    return (
        <div className="bg-background">
            <Helmet>
                <title>Hannah &amp; Gustavo — 24 April 2027, Noosa, Australia</title>
                <meta
                    name="description"
                    content="Hannah and Gustavo are getting married on 24 April 2027 in Noosa, Australia. Find the schedule, venue, dress code and RSVP here."
                />
                <title>{t.meta.title}</title>
                <meta name="description" content={t.meta.description} />
            </Helmet>

            <Nav />

            <section id="home" className="relative flex min-h-[100dvh] flex-col overflow-hidden bg-[hsl(70_30%_88%)]">
                <img
                    src={HERO}
                    alt={t.hero.portraitAlt}
                    className="absolute inset-0 h-full w-full object-cover object-[center_42%]"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-[hsl(25_20%_8%/0.32)] via-transparent via-45% to-[hsl(25_20%_8%/0.62)]" />
                <div className="relative z-10 mx-auto w-full max-w-3xl px-6 pt-28 text-center text-[#F4EDE2] [text-shadow:0_1px_12px_rgba(0,0,0,0.45)] sm:pt-32">
                    <p className="text-[10px] font-semibold uppercase tracking-widest-xl text-[#F4EDE2]">{t.hero.gettingMarried}</p>
                    <h1 className="font-display mt-3 text-5xl font-semibold leading-[1.05] sm:text-7xl md:text-8xl">
                        Hannah
                        <span className="mx-3 italic opacity-90">&amp;</span>
                        Gustavo
                    </h1>
                    <Sprig className="mx-auto mt-4 h-8 w-40 text-[#F4EDE2]" />
                </div>
                <div className="relative z-10 mx-auto mt-auto w-full max-w-3xl px-6 pb-28 text-center text-[#F4EDE2] [text-shadow:0_1px_10px_rgba(0,0,0,0.35)]">
                    <p className="font-display text-2xl font-semibold tracking-[0.18em] sm:text-3xl">24 . 04 . 2027</p>
                    <p className="mt-2 text-[11px] font-semibold uppercase tracking-widest-xl text-[#F4EDE2]">{t.hero.location}</p>
                    <div className="mt-10">
                        <Countdown />
                    </div>
                </div>
                <a href="#party" aria-label={t.hero.scrollParty} className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-[#F4EDE2]">
                    <ChevronDown size={26} strokeWidth={2} className="animate-bounce" />
                </a>
            </section>

            <section id="party" className="mx-auto max-w-[72rem] px-6 py-24 sm:py-32">
                <Reveal>
                    <div className="mx-auto max-w-2xl text-center">
                        <SectionLabel>{t.party.label}</SectionLabel>
                        <h2 className="font-display mt-5 text-4xl font-semibold sm:text-5xl">{t.party.title}</h2>
                        <p className="mt-6 text-sm font-medium leading-loose text-muted-foreground">{t.party.body}</p>
                        <p className="mt-6 text-sm font-medium leading-loose text-muted-foreground">{t.party.body2}</p>
                        <p className="font-display mt-6 text-2xl italic text-primary">{t.party.signoff}</p>
                    </div>
                </Reveal>

                <div className="mt-20">
                    <Divider />
                    <ol className="mt-16 space-y-0 border-t border-border">
                        {schedule.map((item, i) => (
                            <Reveal key={item.title} delay={i * 0.06}>
                                <li className="grid grid-cols-[auto_1fr] items-start gap-6 border-b border-border py-8 sm:grid-cols-[7rem_auto_1fr] sm:gap-10">
                                    <span className="font-display order-2 text-xl text-accent sm:order-1">{item.time}</span>
                                    <span className="order-1 flex h-11 w-11 items-center justify-center rounded-full border border-primary/40 text-primary sm:order-2">
                                        <item.icon size={18} strokeWidth={1.2} />
                                    </span>
                                    <div className="order-3 col-span-2 sm:col-span-1">
                                        <h3 className="font-display text-2xl font-semibold">{item.title}</h3>
                                        <p className="mt-1 text-sm font-medium leading-relaxed text-muted-foreground">{item.note}</p>
                                    </div>
                                </li>
                            </Reveal>
                        ))}
                    </ol>
                </div>

                <Reveal>
                    <div className="mt-16 bg-card px-6 py-10 sm:px-12">
                        <h3 className="font-display text-2xl font-semibold">{t.party.goodToKnow}</h3>
                        <div className="mt-8 grid gap-8 sm:grid-cols-2">
                            {goodToKnow.map((g) => (
                                <div key={g.title} className="border-t border-border pt-5">
                                    <g.icon size={18} strokeWidth={1.2} className="text-primary" />
                                    <p className="mt-3 text-[11px] font-semibold uppercase tracking-widest-xl">{g.title}</p>
                                    <p className="mt-2 text-sm font-medium leading-relaxed text-muted-foreground">{g.text}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </Reveal>
            </section>

            <section id="location" className="bg-card py-24 sm:py-32">
                <div className="mx-auto max-w-[72rem] px-6">
                    <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
                        <Reveal>
                            <img
                                src={HOTEL}
                                alt={t.location.venueAlt}
                                className="h-[26rem] w-full object-cover object-[18%_70%]"
                            />
                        </Reveal>
                        <Reveal delay={0.1}>
                            <SectionLabel>{t.location.label}</SectionLabel>
                            <h2 className="font-display mt-5 text-4xl font-semibold sm:text-5xl">{t.location.title}</h2>
                            <p className="mt-4 flex items-start gap-2 text-sm text-muted-foreground">
                                <MapPin size={16} strokeWidth={1.2} className="mt-0.5 shrink-0 text-accent" />
                                {ADDRESS}
                            </p>
                            <p className="mt-6 text-sm font-medium leading-loose text-muted-foreground">{t.location.body}</p>
                            <a
                                href={MAPS_LINK}
                                target="_blank"
                                rel="noreferrer"
                                className="mt-8 inline-flex min-h-[48px] items-center border border-foreground px-8 text-[11px] font-semibold uppercase tracking-widest-xl transition-colors hover:bg-foreground hover:text-background active:scale-[0.98]"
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
                            <h3 className="font-display text-3xl font-semibold">{t.location.stay}</h3>
                            <ul className="mt-8 border-t border-border">
                                {t.location.hotels.map((h) => (
                                    <li key={h.name} className="border-b border-border py-5">
                                        <p className="text-sm font-medium">{h.name}</p>
                                        <p className="mt-1 text-sm text-muted-foreground">{h.detail}</p>
                                    </li>
                                ))}
                            </ul>
                            <p className="mt-8 text-sm font-medium leading-loose text-muted-foreground">
                                <span className="font-semibold uppercase tracking-widest-xl text-foreground">{t.location.transportLabel}</span>{' '}
                                {t.location.transport}
                            </p>
                        </Reveal>
                        <Reveal delay={0.1}>
                            <img
                                src={VENUE}
                                alt={t.location.hotelAlt}
                                className="h-full min-h-[20rem] w-full object-cover"
                            />
                        </Reveal>
                    </div>
                </div>
            </section>

            <section id="dress" className="mx-auto max-w-[56rem] px-6 py-24 text-center sm:py-32">
                <Reveal>
                    <SectionLabel>{t.dress.label}</SectionLabel>
                    <h2 className="font-display mt-5 text-4xl font-semibold sm:text-5xl">{t.dress.title}</h2>
                    <Sprig className="mx-auto mt-6 h-8 w-40 text-primary/70" />
                    <p className="mt-8 text-sm font-medium leading-loose text-muted-foreground">{t.dress.body}</p>
                    <div className="mt-12 grid gap-10 text-left sm:grid-cols-2">
                        <div className="border-t border-border pt-6">
                            <p className="text-[11px] font-semibold uppercase tracking-widest-xl">{t.dress.her}</p>
                            <p className="mt-3 text-sm font-medium leading-relaxed text-muted-foreground">{t.dress.herBody}</p>
                        </div>
                        <div className="border-t border-border pt-6">
                            <p className="text-[11px] font-semibold uppercase tracking-widest-xl">{t.dress.him}</p>
                            <p className="mt-3 text-sm font-medium leading-relaxed text-muted-foreground">{t.dress.himBody}</p>
                        </div>
                    </div>
                    <div className="mt-14">
                        <p className="text-[10px] font-semibold uppercase tracking-widest-xl text-muted-foreground">{t.dress.palette}</p>
                        <div className="mt-6 flex flex-wrap justify-center gap-x-3 gap-y-6 sm:gap-x-5">
                            {paletteHex.map((c) => (
                                <div key={c.key} className="w-16 text-center sm:w-20">
                                    <span
                                        className="mx-auto block h-16 w-12 border border-foreground/10 sm:h-20 sm:w-20"
                                        style={{ backgroundColor: c.hex }}
                                    />
                                    <span className="mt-3 block text-[9px] font-semibold uppercase leading-snug tracking-widest text-muted-foreground">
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
                            <h2 className="font-display mt-5 text-4xl font-semibold sm:text-5xl">{t.rsvp.title}</h2>
                            <p className="mx-auto mt-5 max-w-xl text-sm font-medium leading-loose text-muted-foreground">
                                {t.rsvp.namedGuests}
                            </p>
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
                <p className="mt-4 text-[10px] font-semibold uppercase tracking-widest-xl text-muted-foreground">{t.footer.date}</p>
                <nav className="mt-6 flex flex-wrap justify-center gap-6 text-[10px] font-semibold uppercase tracking-widest-xl text-muted-foreground">
                    <a href="#party" className="hover:text-foreground">
                        {t.nav.party}
                    </a>
                    <a href="#location" className="hover:text-foreground">
                        {t.nav.location}
                    </a>
                    <a href="#dress" className="hover:text-foreground">
                        {t.nav.dress}
                    </a>
                    <a href="#rsvp" className="hover:text-foreground">
                        {t.nav.rsvp}
                    </a>
                </nav>
                <p className="mt-8 text-[10px] text-muted-foreground/80">
                    &copy; {new Date().getFullYear()} Hannah &amp; Gustavo
                </p>
            </footer>
        </div>
    );
};

export default HomePage;
