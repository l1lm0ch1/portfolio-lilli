import { useState } from 'react';
import { useTranslation } from '../i18n/translations';
import hobbiesData from '../data/hobbies.json';
import type { Hobby, QuestKind } from '../data/types';
import Panel from '../components/ui/Panel';

const hobbies = hobbiesData as Hobby[];
const groups: QuestKind[] = ['active', 'seasonal', 'side'];

const stateColor: Record<QuestKind, string> = {
    active: 'text-gold',
    seasonal: 'text-rarity-rare',
    side: 'text-rarity-uncommon',
};

function Diamond({ filled }: { filled: boolean }) {
    return (
        <span
            aria-hidden="true"
            className={`h-2 w-2 shrink-0 rotate-45 ${filled ? 'bg-gold' : 'border border-bronze-bright'}`}
        />
    );
}

function QuestDetail({ hobby, compact = false }: { hobby: Hobby; compact?: boolean }) {
    const { language, t } = useTranslation();

    return (
        <div className={`flex flex-col ${compact ? 'gap-2.5' : 'gap-[18px]'}`}>
            <span className="flex items-center gap-3 font-display text-xs tracking-wide text-parchment-muted">
                {!compact && (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#d4af6a" strokeWidth="1.8" aria-hidden="true">
                        <path d="M12 21s7-6 7-12a7 7 0 0 0-14 0c0 6 7 12 7 12Z" />
                        <circle cx="12" cy="9" r="2.5" />
                    </svg>
                )}
                {hobby.place[language]}
            </span>
            {!compact && (
                <>
                    <h2 className="m-0 font-serif text-[54px] font-bold leading-none text-parchment">{hobby.name[language]}</h2>
                    <span className={`font-display text-xs ${stateColor[hobby.quest]}`}>{t(`hobbies.state.${hobby.quest}`)}</span>
                    <span className="h-px w-full bg-bronze" />
                </>
            )}
            <p className={`m-0 max-w-[720px] font-serif leading-normal text-parchment ${compact ? 'text-lg' : 'text-[23px]'}`}>
                {hobby.details[language]}
            </p>
            <div className={`flex flex-col gap-3 ${compact ? 'mt-1' : 'mt-2.5'}`}>
                <h3 className="m-0 font-display text-[13px] font-medium text-gold">{t('hobbies.goals')}</h3>
                <ul className="m-0 flex list-none flex-col gap-3 p-0">
                    {hobby.goals.map(goal => (
                        <li key={goal.text.en} className="flex items-center gap-3 text-[15px]">
                            <span
                                aria-hidden="true"
                                className={`h-3.5 w-3.5 shrink-0 rotate-45 ${goal.done ? 'bg-gold' : 'border border-bronze-bright'}`}
                            />
                            <span className={goal.done ? 'text-parchment-muted line-through' : 'text-parchment'}>
                                {goal.text[language]}
                                <span className="sr-only"> ({t(goal.done ? 'hobbies.done' : 'hobbies.open')})</span>
                            </span>
                        </li>
                    ))}
                </ul>
            </div>
            <dl className={`m-0 flex flex-wrap gap-x-8 gap-y-2 text-[13px] ${compact ? 'mt-1' : 'mt-auto border-t border-bronze-soft pt-[18px]'}`}>
                <div className="flex items-baseline gap-2">
                    <dt className="text-parchment-muted">{t('hobbies.reward')}</dt>
                    <dd className="m-0 font-serif text-[19px] text-parchment-soft">{hobby.reward[language]}</dd>
                </div>
                <div className="flex items-baseline gap-2">
                    <dt className="text-parchment-muted">{t('hobbies.gameDev')}</dt>
                    <dd className="m-0 font-serif text-[19px] text-parchment-soft">{hobby.gameDev[language]}</dd>
                </div>
            </dl>
        </div>
    );
}

export default function Hobbies() {
    const { language, t } = useTranslation();
    const [selectedId, setSelectedId] = useState<string | null>(hobbies[0].id);
    const selected = hobbies.find(hobby => hobby.id === selectedId) ?? hobbies[0];

    const select = (id: string) => {
        const desktop = window.matchMedia('(min-width: 1024px)').matches;
        setSelectedId(current => (current === id && !desktop ? null : id));
    };

    return (
        <div className="mx-auto max-w-[1440px] px-4 py-5 lg:px-6">
            <Panel as="div" className="grid lg:min-h-[calc(100vh-150px)] lg:grid-cols-[400px_minmax(0,1fr)]">
                <section className="flex flex-col gap-5 border-bronze px-4 py-6 lg:border-r lg:px-6 lg:py-7">
                    <div>
                        <div className="font-display text-[13px] text-gold">{t('hobbies.journal')}</div>
                        <h1 className="m-0 font-serif text-[34px] font-bold text-parchment">{t('hobbies.heading')}</h1>
                    </div>

                    {groups.map(group => (
                        <section key={group} className="flex flex-col gap-1">
                            <div className="mb-1.5 flex items-center gap-3">
                                <h2 className="m-0 font-display text-[13px] font-medium text-gold">{t(`hobbies.group.${group}`)}</h2>
                                <span className="h-px flex-1 bg-bronze-soft" />
                            </div>
                            <ul className="m-0 flex list-none flex-col gap-1.5 p-0">
                                {hobbies
                                    .filter(hobby => hobby.quest === group)
                                    .map(hobby => {
                                        const active = hobby.id === selectedId;
                                        const current = hobby.id === selected.id;
                                        return (
                                            <li
                                                key={hobby.id}
                                                className={`border lg:border-0 ${active ? 'border-bronze-bright bg-night-deep' : 'border-bronze-soft'}`}
                                            >
                                                <button
                                                    type="button"
                                                    onClick={() => select(hobby.id)}
                                                    aria-expanded={active}
                                                    aria-current={current ? 'true' : undefined}
                                                    className={`flex min-h-[50px] w-full items-center gap-3 px-3.5 text-left font-serif text-xl transition-colors lg:min-h-11 lg:border ${
                                                        current
                                                            ? 'text-parchment lg:border-bronze-bright lg:bg-gold-bg'
                                                            : 'text-parchment-soft hover:text-parchment lg:border-transparent'
                                                    }`}
                                                >
                                                    <Diamond filled={active} />
                                                    <span className="flex-1">{hobby.name[language]}</span>
                                                    <span className="text-lg text-parchment-muted lg:hidden" aria-hidden="true">
                                                        {active ? '\u2212' : '+'}
                                                    </span>
                                                </button>
                                                {active && (
                                                    <div className="px-4 pb-[18px] lg:hidden">
                                                        <QuestDetail hobby={hobby} compact />
                                                    </div>
                                                )}
                                            </li>
                                        );
                                    })}
                            </ul>
                        </section>
                    ))}

                    <p className="m-0 mt-auto text-[13px] leading-relaxed text-parchment-muted">{t('hobbies.note')}</p>
                </section>

                <section aria-live="polite" className="hidden flex-col px-16 py-11 lg:flex">
                    <QuestDetail hobby={selected} />
                </section>
            </Panel>
        </div>
    );
}
