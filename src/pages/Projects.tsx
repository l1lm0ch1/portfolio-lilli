import {useState} from 'react';
import {Link} from 'react-router-dom';
import {ExternalLink, Filter} from 'lucide-react';
import {useTranslation} from '../i18n/translations';
import projectsData from '../data/projects.json';
import type {Project, ProjectCategory} from '../data/types';

const projects = projectsData as Project[];

const EAGER_IMAGE_COUNT = 3;

export default function Projects() {
    const {language, t} = useTranslation();
    const [filter, setFilter] = useState<'all' | ProjectCategory>('all');

    const filteredProjects = filter === 'all'
        ? projects
        : projects.filter(p => p.category === filter || (filter === 'VR' && p.category === 'Thesis'));

    return (
        <div className="min-h-screen pt-32 pb-20 px-4">
            <div className="max-w-7xl mx-auto">
                <div className="mb-16 text-center animate-fadeIn">
                    <h1 className="inline-block text-5xl md:text-7xl font-bold leading-tight pb-3 mb-3 bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent antialiased">
                        {t('projects.title')}
                    </h1>
                    <p className="text-zinc-400 text-xl max-w-2xl mx-auto mb-8">{t('projects.subtitle')}</p>
                    <div className="w-20 h-1 bg-gradient-to-r from-red-500 to-pink-500 mx-auto rounded-full"></div>
                </div>

                <div className="mb-12 flex justify-center animate-fadeIn overflow-x-auto px-4 scrollbar-none" style={{animationDelay: '0.1s'}}>
                    <div
                        className="inline-flex items-center gap-2 sm:gap-4 bg-zinc-900/50 backdrop-blur-sm border border-zinc-800 rounded-xl p-2 min-w-max">
                        <Filter size={20} className="text-zinc-400 ml-2"/>
                        {[
                            {value: 'all', label: t('projects.all')},
                            {value: 'VR', label: t('projects.vr')},
                            {value: 'Game', label: t('projects.games')},
                            {value: '3D', label: t('projects.modelling')},
                        ].map((option) => (
                            <button
                                key={option.value}
                                onClick={() => setFilter(option.value as any)}
                                className={`px-6 py-2 rounded-lg transition-all duration-300 ${
                                    filter === option.value
                                        ? 'bg-red-500 text-white shadow-lg shadow-red-500/50'
                                        : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
                                }`}
                            >
                                {option.label}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredProjects.map((project, index) => (
                        <Link
                            key={project.id}
                            to={`/projects/${project.id}`}
                            className="group relative bg-zinc-900/50 backdrop-blur-sm border border-zinc-800 rounded-2xl overflow-hidden hover:border-red-500/50 transition-all duration-500 hover:transform hover:scale-105 hover:shadow-2xl hover:shadow-red-500/20 animate-fadeIn"
                            style={{animationDelay: `${0.1 + index * 0.05}s`}}
                        >

                            <div className="relative z-10 p-6">
                                {project.badge && (
                                    <div
                                        className="inline-flex items-center gap-2 px-3 py-1 bg-red-500/20 border border-red-500/50 rounded-full text-red-400 text-xs mb-4">
                                        <span className="relative flex h-2 w-2">
                                            <span
                                                className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                                            <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                                        </span>
                                        {project.badge[language]}
                                    </div>
                                )}

                                <div
                                    className="aspect-video bg-gradient-to-br from-zinc-800 to-zinc-900 rounded-xl mb-6 flex items-center justify-center overflow-hidden">
                                    <img
                                        src={project.thumbnail}
                                        alt={project.title}
                                        loading={index < EAGER_IMAGE_COUNT ? 'eager' : 'lazy'}
                                        decoding="async"
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                </div>

                                <div className="mb-4">
                                    <h3 className="text-2xl font-bold text-white group-hover:text-red-400 transition-colors mb-2">
                                        {project.title}
                                    </h3>
                                    <p className="text-sm text-red-400 font-medium mb-3">{project.category}</p>
                                    <p className="text-zinc-400 mb-4 leading-relaxed">
                                        {project.summary[language]}
                                    </p>
                                </div>

                                <div className="flex flex-wrap gap-2 mb-4">
                                    {project.tags.map((tag, i) => (
                                        <span
                                            key={i}
                                            className="text-xs px-2 py-1 bg-zinc-800/50 border border-zinc-700 rounded text-zinc-400"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                <div className="flex items-center justify-between">
                                    <span className="text-xs text-zinc-500 font-mono">{project.year}</span>
                                    <span
                                        className="text-red-400 hover:text-red-300 transition-colors flex items-center gap-2 text-sm">
                                        {t('projects.view')}
                                        <ExternalLink size={14}/>
                                    </span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}
