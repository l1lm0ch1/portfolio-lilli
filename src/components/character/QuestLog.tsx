import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useTranslation } from '../../i18n/translations';
import { formatPeriod } from '../../data/profile';
import journeyData from '../../data/journey.json';
import type { Journey, JourneyEntry } from '../../data/types';

const journey = journeyData as Journey;

type Tab = 'education' | 'work';

function EntryList({ entries, kind }: { entries: JourneyEntry[]; kind: Tab }) {
    const { language } = useTranslation();

    return (
        <ul className="m-0 flex list-none flex-col gap-4 p-0">
            {entries.map(entry => (
                <li key={entry.id} className="grid grid-cols-[110px_minmax(0,1fr)] gap-3.5 border-b border-bronze-soft pb-4 lg:border-0 lg:pb-0">
                    <span className="pt-1.5 font-display text-xs text-gold">
                        {formatPeriod(language, entry.start, entry.end, entry.recurring)}
                    </span>
                    <div>
                        <div className="font-serif text-[21px] leading-tight text-parchment">
                            {kind === 'education' ? entry.title : entry.org}
                        </div>
                        <div className="mt-0.5 text-sm text-parchment-muted">
                            {kind === 'education' ? entry.org : `${entry.title} · ${entry.location}`}
                        </div>
                    </div>
                </li>
            ))}
        </ul>
    );
}

export default function QuestLog({ onClose }: { onClose: () => void }) {
    const { t } = useTranslation();
    const [tab, setTab] = useState<Tab>('education');
    const closeRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        const previous = document.activeElement as HTMLElement | null;
        const overflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        closeRef.current?.focus();

        const onKey = (event: KeyboardEvent) => {
            if (event.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', onKey);

        return () => {
            window.removeEventListener('keydown', onKey);
            document.body.style.overflow = overflow;
            previous?.focus();
        };
    }, [onClose]);

    const columns: { kind: Tab; label: string; color: string; entries: JourneyEntry[] }[] = [
        { kind: 'education', label: t('journey.education'), color: 'text-rarity-very-rare', entries: journey.education },
        { kind: 'work', label: t('journey.work'), color: 'text-rarity-rare', entries: journey.work },
    ];

    return createPortal(
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-night/90" onClick={onClose}>
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="questlog-title"
                onClick={event => event.stopPropagation()}
                className="flex h-full w-full flex-col gap-6 overflow-y-auto bg-night-panel px-4 py-5 lg:h-auto lg:max-h-[90vh] lg:max-w-[1040px] lg:border lg:border-bronze lg:px-12 lg:py-9 lg:outline lg:outline-1 lg:-outline-offset-8 lg:outline-bronze-soft"
            >
                <div className="flex items-start justify-between gap-4">
                    <div>
                        <div className="font-display text-xs tracking-[0.15em] text-gold">{t('journey.questlog')}</div>
                        <h2 id="questlog-title" className="m-0 font-serif text-[38px] font-bold leading-tight text-parchment lg:text-[44px]">
                            {t('journey.title')}
                        </h2>
                    </div>
                    <button
                        ref={closeRef}
                        type="button"
                        onClick={onClose}
                        aria-label={t('journey.close')}
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-bronze text-parchment transition-colors hover:border-gold"
                    >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                            <path d="M5 5l14 14M19 5 5 19" />
                        </svg>
                    </button>
                </div>

                <div role="group" aria-label={t('journey.title')} className="flex gap-1 rounded-full border border-bronze p-[3px] lg:hidden">
                    {columns.map(column => (
                        <button
                            key={column.kind}
                            type="button"
                            onClick={() => setTab(column.kind)}
                            aria-pressed={tab === column.kind}
                            className={`h-[42px] flex-1 rounded-full font-display text-[15px] transition-colors ${
                                tab === column.kind ? 'bg-gold-bg text-parchment' : 'text-parchment-muted'
                            }`}
                        >
                            {column.label}
                        </button>
                    ))}
                </div>

                <div className="grid gap-14 lg:grid-cols-2">
                    {columns.map(column => (
                        <section key={column.kind} className={`flex flex-col gap-4 ${tab === column.kind ? '' : 'hidden lg:flex'}`}>
                            <h3 className={`m-0 hidden border-b border-bronze pb-2 font-display text-sm font-medium lg:block ${column.color}`}>
                                {column.label}
                            </h3>
                            <EntryList entries={column.entries} kind={column.kind} />
                        </section>
                    ))}
                </div>
            </div>
        </div>,
        document.body,
    );
}
