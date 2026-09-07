import React, { useEffect, useState } from 'react';
import { useLanguage } from '@/i18n/LanguageContext';

const TARGET = new Date('2027-04-24T11:00:00+10:00').getTime();

const diff = () => {
    const ms = Math.max(0, TARGET - Date.now());

    return {
        days: Math.floor(ms / 86400000),
        hours: Math.floor((ms / 3600000) % 24),
        minutes: Math.floor((ms / 60000) % 60),
        seconds: Math.floor((ms / 1000) % 60),
    };
};

const Countdown = () => {
    const { t } = useLanguage();
    const [time, setTime] = useState(diff);

    useEffect(() => {
        const id = setInterval(() => setTime(diff()), 1000);

        return () => clearInterval(id);
    }, []);

    const units = [
        { label: t.countdown.days, value: time.days },
        { label: t.countdown.hours, value: time.hours },
        { label: t.countdown.minutes, value: time.minutes },
        { label: t.countdown.seconds, value: time.seconds },
    ];

    return (
        <div className="flex items-start justify-center gap-6 sm:gap-12">
            {units.map((u) => (
                <div key={u.label} className="text-center">
                    <div className="font-display text-4xl font-semibold text-white sm:text-6xl">
                        {String(u.value).padStart(2, '0')}
                    </div>
                    <div className="mt-2 text-[10px] font-semibold uppercase tracking-widest-xl text-white sm:text-xs">{u.label}</div>
                </div>
            ))}
        </div>
    );
};

export default Countdown;
