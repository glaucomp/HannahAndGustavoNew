import React, { useState } from 'react';
import pb from '@/lib/pocketbaseClient';
import Sprig from '@/components/wedding/Sprig';
import { useLanguage } from '@/i18n';

const initial = { full_name: '', email: '', phone: '', attending: 'yes', message: '' };

const fieldClass =
    'w-full border-b border-input bg-transparent px-0 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none transition-colors';

const RsvpForm = () => {
    const { t } = useLanguage();
    const [form, setForm] = useState(initial);
    const [status, setStatus] = useState('idle');
    const [error, setError] = useState('');

    const set = (key) => (event) => setForm((prev) => ({ ...prev, [key]: event.target.value }));

    const submit = async (event) => {
        event.preventDefault();
        setStatus('loading');
        setError('');

        const names = form.full_name
            .split(/\n|,/)
            .map((name) => name.trim())
            .filter(Boolean);

        try {
            await pb.collection('rsvps').create({
                full_name: names.join('\n'),
                email: form.email.trim(),
                phone: form.phone.trim(),
                attending: form.attending,
                guests: form.attending === 'yes' ? Math.min(12, Math.max(1, names.length)) : 0,
                message: form.message.trim(),
            });
            setStatus('done');
        } catch (err) {
            setError(err?.message || t.rsvp.error);
            setStatus('error');
        }
    };

    if (status === 'done') {
        return (
            <div className="mx-auto max-w-md border border-border bg-card px-8 py-14 text-center">
                <Sprig className="mx-auto h-8 w-28 text-primary" />
                <h3 className="font-display mt-6 text-3xl font-semibold">{t.rsvp.thanks}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{t.rsvp.thanksBody}</p>
                <button
                    type="button"
                    onClick={() => {
                        setForm(initial);
                        setStatus('idle');
                    }}
                    className="mt-8 text-[11px] uppercase tracking-widest-xl text-primary underline-offset-8 hover:underline"
                >
                    {t.rsvp.another}
                </button>
            </div>
        );
    }

    return (
        <form onSubmit={submit} className="mx-auto max-w-xl space-y-8 text-left">
            <div className="grid gap-8 sm:grid-cols-2">
                <div className="flex flex-col gap-2 sm:col-span-2">
                    <label htmlFor="full_name" className="text-[10px] uppercase tracking-widest-xl text-muted-foreground">
                        {t.rsvp.fullName}
                    </label>
                    <textarea
                        id="full_name"
                        required
                        rows={4}
                        value={form.full_name}
                        onChange={set('full_name')}
                        className={`${fieldClass} resize-none`}
                        placeholder={t.rsvp.fullNamePlaceholder}
                    />
                </div>
                <div className="flex flex-col gap-2">
                    <label htmlFor="email" className="text-[10px] uppercase tracking-widest-xl text-muted-foreground">
                        {t.rsvp.email}
                    </label>
                    <input
                        id="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={set('email')}
                        className={fieldClass}
                        placeholder="you@email.com"
                    />
                </div>
                <div className="flex flex-col gap-2">
                    <label htmlFor="phone" className="text-[10px] uppercase tracking-widest-xl text-muted-foreground">
                        {t.rsvp.phone}
                    </label>
                    <input
                        id="phone"
                        value={form.phone}
                        onChange={set('phone')}
                        className={fieldClass}
                        placeholder="+61 400 000 000"
                    />
                </div>
            </div>

            <fieldset className="space-y-4">
                <legend className="text-[10px] uppercase tracking-widest-xl text-muted-foreground">{t.rsvp.attend}</legend>
                <div className="flex gap-3">
                    {[
                        { value: 'yes', label: t.rsvp.yes },
                        { value: 'no', label: t.rsvp.no },
                    ].map((opt) => (
                        <button
                            key={opt.value}
                            type="button"
                            onClick={() => setForm((prev) => ({ ...prev, attending: opt.value }))}
                            className={`min-h-[44px] flex-1 border px-4 text-[11px] uppercase tracking-widest-xl transition-colors active:scale-[0.98] ${
                                form.attending === opt.value
                                    ? 'border-primary bg-primary text-primary-foreground'
                                    : 'border-border text-muted-foreground hover:border-primary/60'
                            }`}
                        >
                            {opt.label}
                        </button>
                    ))}
                </div>
            </fieldset>

            <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-[10px] uppercase tracking-widest-xl text-muted-foreground">
                    {t.rsvp.note}
                </label>
                <textarea
                    id="message"
                    rows={3}
                    value={form.message}
                    onChange={set('message')}
                    className={`${fieldClass} resize-none`}
                    placeholder={t.rsvp.notePlaceholder}
                />
            </div>

            {error && <p className="text-xs text-destructive">{error}</p>}

            <button
                type="submit"
                disabled={status === 'loading'}
                className="min-h-[48px] w-full bg-foreground px-8 text-[11px] uppercase tracking-widest-xl text-background transition-transform active:scale-[0.98] disabled:opacity-60"
            >
                {status === 'loading' ? t.rsvp.sending : t.rsvp.submit}
            </button>
        </form>
    );
};

export default RsvpForm;
