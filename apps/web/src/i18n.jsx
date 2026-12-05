import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

const STORAGE_KEY = 'hg-lang';

const copy = {
    en: {
        htmlLang: 'en',
        meta: {
            title: 'Hannah & Gustavo — 24 April 2027, Noosa, Australia',
            description:
                'Hannah and Gustavo are getting married on 24 April 2027 in Noosa, Australia. Find the schedule, venue, dress code and RSVP here.',
        },
        nav: {
            home: 'Home',
            party: 'About the Party',
            location: 'Location',
            dress: 'Dress Code',
            rsvp: 'RSVP',
            openMenu: 'Open menu',
            closeMenu: 'Close menu',
        },
        lang: { en: 'EN', pt: 'PT', switchToEn: 'Switch to English', switchToPt: 'Mudar para português' },
        hero: {
            gettingMarried: 'We are getting married',
            location: 'Noosa · Queensland, Australia',
            scrollParty: 'Scroll to about the party',
            portraitAlt: 'Line art portrait of Hannah and Gustavo',
        },
        countdown: { days: 'Days', hours: 'Hours', minutes: 'Minutes', seconds: 'Seconds' },
        party: {
            label: 'About the Party',
            title: 'A Day by the Water',
            body: 'Five years, two countries, and a love that brought us together. Now, we’re saying “I do” in the place we love most. Join us in Noosa for a day by the water, filled with love, laughter, and memories to cherish.',
            body2: 'Having you there means everything to us.',
            signoff: 'With love, Hannah & Gustavo',
            goodToKnow: 'Good to know',
        },
        schedule: [
            {
                time: '11:00 am',
                title: 'Ceremony',
                note: "The Sound Park, beside Ricky's Restaurant & Bar, overlooking the river.",
            },
            { time: '11:30 am', title: 'Cocktail hour', note: 'Sip, savour and celebrate.' },
            {
                time: '12:30 pm',
                title: 'Lunch time reception',
                note: 'Long-table lunch with a few heartfelt speeches.',
            },
            {
                time: '4:30 pm',
                title: 'Last toast',
                note: 'One last glass together by the water — the day winds down at 4:30 pm.',
            },
        ],
        know: [
            {
                title: 'Arrival',
                text: 'Please arrive by 10:30 am so we can start on time; the ceremony begins promptly at 11:00 am.',
            },
            {
                title: 'Parking',
                text: 'Quamby Place sits beside the venue, with space for cars along the street. Rideshare can drop you at the door.',
            },
        ],
        location: {
            label: 'Location',
            title: "Ricky's Restaurant, Noosa",
            body: 'A stunning waterfront setting on the Noosa River, with uninterrupted views and the perfect place to say our vows. Ceremony by the water, then lunch, dancing and celebrating with our nearest and dearest.',
            maps: 'Open in Google Maps',
            mapTitle: "Map of Ricky's River Bar & Restaurant, Noosa Heads",
            venueAlt: "Ricky's restaurant on the Noosa River at sunset",
            hotelAlt: 'Aerial view of the Noosa River mouth, Queensland',
            stay: 'Where to stay',
            transportLabel: 'Transport & parking:',
            transport:
                'the closest street to Ricky’s is Quamby Place, with room for cars right by the water. Taxis and rideshare run late along Hastings Street.',
            hotels: [
                { name: 'Sofitel Noosa Pacific Resort', detail: 'Hastings Street — 5 min walk. Ask for the river-view rooms.' },
                { name: 'Peppers Noosa Resort & Villas', detail: 'Noosa Heads — 8 min drive. Best for families and longer stays.' },
                { name: 'The Sebel Noosa', detail: 'Hastings Street — 6 min walk. Good mid-range option.' },
                { name: 'Noosa Pacific Resort Apartments', detail: 'Noosa Heads — 4 min walk to the venue along the river.' },
            ],
        },
        dress: {
            label: 'Dress code',
            title: 'Garden Party formal',
            body: "Dress to impress, while keeping comfort in mind. Think elegant outfits, light fabrics and shoes suited to an outdoor setting. We can't wait to celebrate with you!",
            her: 'For her',
            herBody:
                'Think elegant midi or maxi dresses in beautiful colours and playful prints. Flowing fabrics, refined details and sophisticated daytime styles are perfect for the occasion.',
            him: 'For him',
            himBody:
                'Opt for a lightweight suit, tailored separates or linen fabrics in classic or modern tones. A refined, relaxed look that suits a garden party setting.',
            palette: 'Suggested palette',
            colors: {
                butter: 'Butter yellow',
                powder: 'Powder blue',
                pink: 'Soft pink',
                peach: 'Peach coral',
                cobalt: 'Cobalt blue',
                cream: 'Cream',
            },
            white: 'Kindly leave white, ivory and off-white to the bride, and sage to the groom.',
        },
        rsvp: {
            label: 'RSVP',
            title: 'Will you join us?',
            namedGuests:
                'Please include full names for each guest who will be attending. Kindly note that our invitation is extended only to those specifically named on our invitation.',
            fullName: 'Full names of all guests attending',
            fullNamePlaceholder: 'One full name per line, as printed on the invitation',
            email: 'Email',
            phone: 'Phone',
            attend: 'Will you attend?',
            yes: 'Joyfully yes',
            no: 'Sadly no',
            note: 'A note for the couple (optional)',
            notePlaceholder: 'Dietary needs, song requests, kind words',
            submit: 'Send our reply',
            sending: 'Sending…',
            thanks: 'Thank you',
            thanksBody:
                'Your reply has been sent to Hannah & Gustavo. We cannot wait to celebrate with you by the water.',
            another: 'Send another reply',
            error: 'Something went wrong. Please try again.',
        },
        footer: { date: '24 April 2027 · Noosa, Australia' },
    },
    pt: {
        htmlLang: 'pt-BR',
        meta: {
            title: 'Hannah & Gustavo — 24 de abril de 2027, Noosa, Austrália',
            description:
                'Hannah e Gustavo se casam em 24 de abril de 2027 em Noosa, Austrália. Confira o horário, o local, o traje e confirme presença.',
        },
        nav: {
            home: 'Início',
            party: 'Sobre a festa',
            location: 'Local',
            dress: 'Traje',
            rsvp: 'Confirmar',
            openMenu: 'Abrir menu',
            closeMenu: 'Fechar menu',
        },
        lang: { en: 'EN', pt: 'PT', switchToEn: 'Switch to English', switchToPt: 'Mudar para português' },
        hero: {
            gettingMarried: 'Vamos nos casar',
            location: 'Noosa · Queensland, Austrália',
            scrollParty: 'Ir para sobre a festa',
            portraitAlt: 'Retrato em traço de Hannah e Gustavo',
        },
        countdown: { days: 'Dias', hours: 'Horas', minutes: 'Minutos', seconds: 'Segundos' },
        party: {
            label: 'Sobre a festa',
            title: 'Um dia à beira-d’água',
            body: 'Cinco anos, dois países, e um amor que nos uniu. Agora, vamos dizer “sim” no lugar que mais amamos. Venham a Noosa para um dia à beira-d’água, cheio de amor, risadas e memórias para guardar.',
            body2: 'Ter vocês lá significa tudo para nós.',
            signoff: 'Com amor, Hannah & Gustavo',
            goodToKnow: 'Bom saber',
        },
        schedule: [
            {
                time: '11h00',
                title: 'Cerimônia',
                note: "The Sound Park, ao lado do Ricky's Restaurant & Bar, com vista para o rio.",
            },
            { time: '11h30', title: 'Coquetel', note: 'Brindem, saboreiem e celebrem.' },
            {
                time: '12h30',
                title: 'Recepção de almoço',
                note: 'Almoço em mesa longa, com alguns discursos do coração.',
            },
            {
                time: '16h30',
                title: 'Último brinde',
                note: 'Um último copo juntos à beira-d’água — o dia se encerra às 16h30.',
            },
        ],
        know: [
            {
                title: 'Chegada',
                text: 'Por favor, cheguem até às 10h30 para começarmos no horário; a cerimônia começa pontualmente às 11h.',
            },
            {
                title: 'Estacionamento',
                text: 'A Quamby Place fica ao lado do local, com espaço para carros ao longo da rua. Aplicativos podem deixar na porta.',
            },
        ],
        location: {
            label: 'Local',
            title: "Ricky's Restaurant, Noosa",
            body: 'Um cenário deslumbrante à beira do rio Noosa, com vistas ininterruptas e o lugar perfeito para dizer o sim. Cerimônia à beira-d’água, depois almoço, dança e celebração com quem mais amamos.',
            maps: 'Abrir no Google Maps',
            mapTitle: "Mapa do Ricky's River Bar & Restaurant, Noosa Heads",
            venueAlt: "Ricky's no rio Noosa ao pôr do sol",
            hotelAlt: 'Vista aérea da foz do rio Noosa, Queensland',
            stay: 'Onde ficar',
            transportLabel: 'Transporte e estacionamento:',
            transport:
                'a rua mais próxima do Ricky’s é a Quamby Place, com espaço para carros bem à beira-d’água. Táxis e aplicativos circulam até tarde na Hastings Street.',
            hotels: [
                { name: 'Sofitel Noosa Pacific Resort', detail: 'Hastings Street — 5 min a pé. Peçam os quartos com vista para o rio.' },
                { name: 'Peppers Noosa Resort & Villas', detail: 'Noosa Heads — 8 min de carro. Ideal para famílias e estadias mais longas.' },
                { name: 'The Sebel Noosa', detail: 'Hastings Street — 6 min a pé. Boa opção de médio padrão.' },
                { name: 'Noosa Pacific Resort Apartments', detail: 'Noosa Heads — 4 min a pé até o local, seguindo o rio.' },
            ],
        },
        dress: {
            label: 'Traje',
            title: 'Formal de festa no jardim',
            body: 'Vistam-se para impressionar, sem abrir mão do conforto. Pensem em looks elegantes, tecidos leves e sapatos adequados a um ambiente ao ar livre. Mal podemos esperar para celebrar com vocês!',
            her: 'Para ela',
            herBody:
                'Pensem em vestidos midi ou longos elegantes, em cores lindas e estampas divertidas. Tecidos fluidos, detalhes refinados e um estilo sofisticado de dia são perfeitos para a ocasião.',
            him: 'Para ele',
            himBody:
                'Optem por um terno leve, peças alfaiatadas ou linho, em tons clássicos ou modernos. Um visual refinado e descontraído, à altura de uma festa no jardim.',
            palette: 'Paleta sugerida',
            colors: {
                butter: 'Amarelo-manteiga',
                powder: 'Azul-pó',
                pink: 'Rosa-suave',
                peach: 'Coral-pêssego',
                cobalt: 'Azul-cobalto',
                cream: 'Creme',
            },
            white: 'Por gentileza, deixem o branco, o marfim e o off-white para a noiva, e o sálvia para o noivo.',
        },
        rsvp: {
            label: 'Confirmar presença',
            title: 'Vocês vêm?',
            namedGuests:
                'Por favor, incluam o nome completo de cada convidado que vier. Por gentileza, o convite vale apenas para as pessoas especificamente nomeadas no convite.',
            fullName: 'Nomes completos de todos os convidados',
            fullNamePlaceholder: 'Um nome completo por linha, como no convite',
            email: 'E-mail',
            phone: 'Telefone',
            attend: 'Vocês virão?',
            yes: 'Com alegria, sim',
            no: 'Infelizmente, não',
            note: 'Um recado para o casal (opcional)',
            notePlaceholder: 'Restrições alimentares, músicas, palavras carinhosas',
            submit: 'Enviar confirmação',
            sending: 'Enviando…',
            thanks: 'Obrigado',
            thanksBody:
                'Sua resposta foi enviada para Hannah & Gustavo. Mal podemos esperar para celebrar com vocês à beira-d’água.',
            another: 'Enviar outra resposta',
            error: 'Algo deu errado. Tente novamente.',
        },
        footer: { date: '24 de abril de 2027 · Noosa, Austrália' },
    },
};

const LanguageContext = createContext({
    lang: 'en',
    setLang: () => {},
    t: copy.en,
});

export const LanguageProvider = ({ children }) => {
    const [lang, setLangState] = useState(() => {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (saved === 'pt' || saved === 'en') return saved;
        } catch {
            /* ignore */
        }
        return 'en';
    });

    const setLang = (next) => {
        setLangState(next);
        try {
            localStorage.setItem(STORAGE_KEY, next);
        } catch {
            /* ignore */
        }
    };

    useEffect(() => {
        document.documentElement.lang = copy[lang].htmlLang;
    }, [lang]);

    const value = useMemo(() => ({ lang, setLang, t: copy[lang] }), [lang]);

    return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLanguage = () => useContext(LanguageContext);

export const LanguageSwitch = ({ className = '' }) => {
    const { lang, setLang, t } = useLanguage();

    const btn = (active) =>
        `px-1 py-1 text-lg font-bold leading-none tracking-[0.18em] transition-opacity hover:opacity-100 sm:text-xl md:text-2xl ${
            active ? 'opacity-100 underline decoration-2 underline-offset-[6px]' : 'opacity-35'
        }`;

    return (
        <div className={`flex shrink-0 items-center gap-2 whitespace-nowrap ${className || 'text-foreground'}`}>
            <button
                type="button"
                onClick={() => setLang('en')}
                aria-pressed={lang === 'en'}
                aria-label={t.lang.switchToEn}
                className={btn(lang === 'en')}
            >
                {t.lang.en}
            </button>
            <span className="text-lg opacity-40 sm:text-xl md:text-2xl" aria-hidden="true">
                /
            </span>
            <button
                type="button"
                onClick={() => setLang('pt')}
                aria-pressed={lang === 'pt'}
                aria-label={t.lang.switchToPt}
                className={btn(lang === 'pt')}
            >
                {t.lang.pt}
            </button>
        </div>
    );
};
