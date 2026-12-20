import { useTranslation } from '../i18n/translations';
import hobbies from '../data/hobbies.json';
import type { Hobby } from '../data/types';

const hobbiesData = hobbies as Hobby[];

export default function Hobbies() {
    const { language, t } = useTranslation();

    return (
        <div className="min-h-screen pt-32 pb-20 px-4">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="mb-16 text-center animate-fadeIn">
                    <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent">
                        {t('hobbies.title')}
                    </h1>
                    <p className="text-zinc-400 text-xl max-w-2xl mx-auto mb-8">{t('hobbies.subtitle')}</p>
                    <div className="w-20 h-1 bg-gradient-to-r from-red-500 to-pink-500 mx-auto rounded-full"></div>
                </div>

                {/* Hobbies Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
                    {hobbiesData.map((hobby, i) => (
                        <div
                            key={i}
                            className="group relative bg-zinc-900/50 backdrop-blur-sm border border-zinc-800 rounded-2xl p-8 hover:border-red-500/50 transition-all duration-500 hover:transform hover:scale-105 animate-fadeIn"
                            style={{ animationDelay: `${i * 0.1}s` }}
                        >
                            <div className="relative z-10">
                                <div className="flex items-start gap-6 mb-4">
                                    <div className={`w-20 h-20 bg-zinc-800 rounded-2xl flex items-center justify-center text-4xl group-hover:scale-110 transition-transform duration-300 flex-shrink-0`}>
                                        {hobby.icon}
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-red-400 transition-colors">
                                            {hobby.name[language]}
                                        </h3>
                                        <p className="text-red-400 text-sm font-medium">{hobby.desc[language]}</p>
                                    </div>
                                </div>
                                <p className="text-zinc-400 leading-relaxed">{hobby.details[language]}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Personal Note */}
                <div className="bg-gradient-to-br from-red-500/10 to-pink-500/10 backdrop-blur-sm border border-red-500/20 rounded-3xl p-12 text-center animate-fadeIn" style={{ animationDelay: '0.5s' }}>
                    <h2 className="text-3xl font-bold text-white mb-6">{t('hobbies.passion')}</h2>
                    <p className="text-zinc-300 text-lg max-w-3xl mx-auto leading-relaxed">
                        {language === 'de'
                            ? 'Alle meine Hobbies fließen auf die eine oder andere Weise in meine Game Development Arbeit ein. Sie halten mich kreativ, inspiriert und ausgeglichen.'
                            : 'All my hobbies flow into my game development work in one way or another. They keep me creative, inspired, and balanced.'
                        }
                    </p>
                </div>
            </div>
        </div>
    );
}