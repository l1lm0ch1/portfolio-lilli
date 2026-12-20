import { GraduationCap, Briefcase, MapPin } from 'lucide-react';
import { useTranslation, type Language } from '../i18n/translations';
import { formatPeriod, isOngoing } from '../data/profile';
import journeyData from '../data/journey.json';
import type { Journey, JourneyEntry } from '../data/types';

const { education, work } = journeyData as Journey;

interface TimelineItemProps {
    entry: JourneyEntry;
    lang: Language;
    isLast: boolean;
}

function TimelineItem({ entry, lang, isLast }: TimelineItemProps) {
    const current = !entry.recurring && isOngoing(entry.end);

    return (
        <div className={`relative pl-8 ${isLast ? '' : 'pb-6'}`}>
            <div
                className={`absolute left-[5px] top-4 bottom-0 w-px ${isLast ? 'hidden' : 'block'} bg-zinc-800`}
            />
            <div
                className={`absolute left-0 top-1.5 w-3 h-3 rounded-full border-2 z-10 ${
                    current
                        ? 'bg-red-500 border-red-500 shadow-[0_0_8px_rgba(239,68,68,0.4)]'
                        : 'bg-zinc-950 border-zinc-600'
                }`}
            />
            <div className="bg-zinc-900/50 backdrop-blur-sm border border-zinc-800 rounded-2xl p-5 hover:border-zinc-700 transition-colors duration-200">
                <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
                    <h3 className="text-white font-medium text-base leading-snug">{entry.title}</h3>
                    <span
                        className={`text-xs px-2.5 py-0.5 rounded-full border shrink-0 ${
                            current
                                ? 'text-red-400 border-red-500/30 bg-red-500/10'
                                : 'text-zinc-500 border-zinc-700 bg-zinc-900'
                        }`}
                    >
                        {formatPeriod(lang, entry.start, entry.end, entry.recurring)}
                    </span>
                </div>
                <p className="text-zinc-400 text-sm mb-1">{entry.org}</p>
                <p className="text-zinc-600 text-xs flex items-center gap-1 mb-3">
                    <MapPin size={11} />
                    {entry.location}
                </p>
                <p className="text-zinc-400 text-sm leading-relaxed">{entry.description[lang]}</p>
                {entry.thesis && (
                    <p className="mt-3 text-xs text-zinc-500 italic border-l-2 border-red-500/40 pl-3 leading-relaxed">
                        {entry.thesis[lang]}
                    </p>
                )}
                {entry.tags && entry.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-3">
                        {entry.tags.map((tag) => (
                            <span key={tag} className="text-xs px-2 py-0.5 bg-zinc-800 text-zinc-400 rounded">
                                {tag}
                            </span>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default function Journey() {
    const { language: lang } = useTranslation();

    return (
        <section className="min-h-screen py-20 px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-16">
                    <p className="text-red-500 text-xs uppercase tracking-widest mb-3">
                        {lang === 'de' ? 'Wer ich bin & wo ich war' : 'Who I am & where I\'ve been'}
                    </p>
                    <h1 className="text-5xl md:text-7xl font-bold leading-tight pb-3 mb-3 bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent">
                        {lang === 'de' ? 'Werdegang' : 'Journey'}
                    </h1>
                    <div className="w-12 h-0.5 bg-red-500 mx-auto" />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
                    <div>
                        <div className="flex items-center gap-3 mb-8">
                            <GraduationCap size={16} className="text-red-500 shrink-0" />
                            <span className="text-xs uppercase tracking-widest text-zinc-400">
                                {lang === 'de' ? 'Bildung' : 'Education'}
                            </span>
                            <div className="flex-1 h-px bg-zinc-800" />
                        </div>
                        <div>
                            {education.map((entry, i) => (
                                <TimelineItem
                                    key={entry.title}
                                    entry={entry}
                                    lang={lang}
                                    isLast={i === education.length - 1}
                                />
                            ))}
                        </div>
                    </div>

                    <div>
                        <div className="flex items-center gap-3 mb-8">
                            <Briefcase size={16} className="text-red-500 shrink-0" />
                            <span className="text-xs uppercase tracking-widest text-zinc-400">
                                {lang === 'de' ? 'Erfahrung' : 'Experience'}
                            </span>
                            <div className="flex-1 h-px bg-zinc-800" />
                        </div>
                        <div>
                            {work.map((entry, i) => (
                                <TimelineItem
                                    key={entry.title + entry.org}
                                    entry={entry}
                                    lang={lang}
                                    isLast={i === work.length - 1}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
