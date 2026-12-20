import { useCallback, useState } from 'react';
import { useTranslation } from '../../i18n/translations';
import { getAge, isOngoing } from '../../data/profile';
import journeyData from '../../data/journey.json';
import type { Journey } from '../../data/types';
import QuestLog from './QuestLog';

const journey = journeyData as Journey;
const FIRST_YEAR = 2018;

const milestones = [
    ...journey.education.map(entry => ({ entry, kind: 'education' as const })),
    ...journey.work.map(entry => ({ entry, kind: 'work' as const })),
]
    .filter(({ entry }) => !entry.recurring && Number(entry.start.slice(0, 4)) >= FIRST_YEAR)
    .sort((a, b) => a.entry.start.localeCompare(b.entry.start))
    .map(({ entry, kind }, index, all) => ({
        id: entry.id,
        name: entry.short ?? (kind === 'education' ? entry.title : entry.org),
        year: entry.start.slice(0, 4),
        current: isOngoing(entry.end),
        position: 4 + (index * 84) / (all.length - 1),
        color: kind === 'education' ? 'border-rarity-very-rare' : 'border-rarity-rare',
    }));

const fill = milestones[milestones.length - 1].position;

export default function XpBar() {
    const { t } = useTranslation();
    const [open, setOpen] = useState(false);
    const close = useCallback(() => setOpen(false), []);

    const yearLabel = (milestone: (typeof milestones)[number]) => (milestone.current ? t('journey.now') : milestone.year);

    return (
        <section aria-label={t('journey.title')} className="xl:col-span-3">
            <button
                type="button"
                onClick={() => setOpen(true)}
                className="group hidden h-[76px] w-full grid-cols-[90px_minmax(0,1fr)_170px] items-start gap-5 px-2 text-left xl:grid"
            >
                <span className="pt-1 font-display text-[15px] text-parchment">
                    {t('character.level')} {getAge()}
                </span>
                <span className="relative block h-[72px]">
                    <span className="absolute left-0 right-0 top-2 h-2.5 rounded-md border border-bronze bg-night-panel" />
                    <span className="absolute left-0.5 top-2.5 h-1.5 rounded bg-gold-fill" style={{ width: `${fill}%` }} />
                    {milestones.map(milestone => (
                        <span
                            key={milestone.id}
                            className="absolute top-1 flex -translate-x-1/2 flex-col items-center gap-1"
                            style={{ left: `${milestone.position}%` }}
                        >
                            <span className={`h-2.5 w-2.5 rotate-45 border bg-night ${milestone.color}`} />
                            <span className="mt-0.5 whitespace-nowrap text-xs text-parchment">{milestone.name}</span>
                            <span className="font-display text-[10px] text-parchment-muted">{yearLabel(milestone)}</span>
                        </span>
                    ))}
                </span>
                <span className="pt-1.5 text-right font-display text-xs text-gold group-hover:underline">
                    {t('journey.open')} ↗
                </span>
            </button>

            <div className="flex flex-col gap-3.5 xl:hidden">
                <div className="flex items-center gap-2.5">
                    <h2 className="m-0 font-display text-xl font-medium text-parchment">{t('journey.title')}</h2>
                    <span className="text-[13px] text-parchment-muted">
                        {t('character.level')} {getAge()}
                    </span>
                    <span className="h-px flex-1 bg-bronze" />
                </div>
                <div className="relative flex flex-col gap-3.5 pl-[34px]">
                    <span className="absolute bottom-2 left-[11px] top-2 w-1 bg-bronze-soft" aria-hidden="true" />
                    <span className="absolute bottom-2 left-[11px] h-[88%] w-1 bg-gold-fill" aria-hidden="true" />
                    <ol className="m-0 flex list-none flex-col gap-3.5 p-0">
                        {[...milestones].reverse().map(milestone => (
                            <li key={milestone.id} className="relative flex items-baseline justify-between">
                                <span className={`absolute -left-[29px] top-[5px] h-3 w-3 rotate-45 border bg-night ${milestone.color}`} aria-hidden="true" />
                                <span className="font-serif text-lg text-parchment">{milestone.name}</span>
                                <span className="font-display text-[13px] text-parchment-muted">{yearLabel(milestone)}</span>
                            </li>
                        ))}
                    </ol>
                </div>
                <button
                    type="button"
                    onClick={() => setOpen(true)}
                    className="h-[46px] border border-bronze font-display text-[15px] text-gold transition-colors hover:border-gold"
                >
                    {t('journey.openMobile')}
                </button>
            </div>

            {open && <QuestLog onClose={close} />}
        </section>
    );
}
