import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Github, Calendar, Tag } from 'lucide-react';
import { useTranslation } from '../i18n/translations';
import projectsData from '../data/projects.json';
import type { Project } from '../data/types';
import NotFound from './NotFound';

const projects = projectsData as Project[];

export default function ProjectDetail() {
    const { id } = useParams();
    const { language, t } = useTranslation();

    const project = projects.find(p => p.id === id);

    if (!project) {
        return <NotFound />;
    }

    return (
        <div className="min-h-screen pt-32 pb-20 px-4">
            <div className="max-w-6xl mx-auto">
                <Link
                    to="/projects"
                    className="inline-flex items-center gap-2 text-zinc-400 hover:text-red-400 transition-colors mb-8 group"
                >
                    <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
                    {t('projects.back')}
                </Link>

                <div className="mb-12 animate-fadeIn">
                    <div className="flex flex-wrap items-center gap-4 mb-4">
                        <h1 className="text-5xl md:text-6xl font-bold leading-tight pb-3 bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent">
                            {project.title}
                        </h1>
                        {project.badge && (
                            <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-500/20 border border-red-500/50 rounded-full text-red-400 text-sm">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                                </span>
                                {project.badge[language]}
                            </div>
                        )}
                    </div>

                    <div className="flex flex-wrap items-center gap-6 text-zinc-400 mb-6">
                        <div className="flex items-center gap-2">
                            <Tag size={18} />
                            <span>{project.category}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Calendar size={18} />
                            <span>{project.year}</span>
                        </div>
                    </div>

                    <p className="text-xl text-zinc-300 mb-8 max-w-3xl">
                        {project.description[language]}
                    </p>

                    <div className="flex flex-wrap gap-3">
                        {project.tags.map((tag, i) => (
                            <span key={i} className="px-4 py-2 bg-zinc-800/50 border border-zinc-700 rounded-lg text-zinc-300 text-sm">
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>

                <div className="mb-12 animate-fadeIn" style={{ animationDelay: '0.1s' }}>
                    <div className={`aspect-video bg-zinc-900 rounded-2xl overflow-hidden relative group`}>
                        <div className="absolute inset-0 bg-zinc-900/50 flex items-center justify-center">
                            <img
                                src={project.images[0]}
                                alt={project.title}
                                loading="eager"
                                decoding="async"
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                        </div>
                    </div>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    <div className="md:col-span-2 space-y-8">
                        <div className="bg-zinc-900/50 backdrop-blur-sm border border-zinc-800 rounded-2xl p-8 animate-fadeIn" style={{ animationDelay: '0.2s' }}>
                            <h2 className="text-3xl font-bold text-white mb-6">About This Project</h2>
                            <p className="text-zinc-300 text-lg leading-relaxed">
                                {project.longDescription[language]}
                            </p>
                        </div>

                        <div className="animate-fadeIn" style={{ animationDelay: '0.3s' }}>
                            <h2 className="text-3xl font-bold text-white mb-6">Gallery</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {project.images.map((imgSrc, i) => (
                                    <div
                                        key={imgSrc}
                                        className="aspect-video bg-gradient-to-br from-zinc-800 to-zinc-900 rounded-xl overflow-hidden group cursor-pointer"
                                    >
                                        <img
                                            src={imgSrc}
                                            alt={`${project.title} ${i + 1}`}
                                            loading="lazy"
                                            decoding="async"
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                        />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className="bg-zinc-900/50 backdrop-blur-sm border border-zinc-800 rounded-2xl p-6 animate-fadeIn" style={{ animationDelay: '0.2s' }}>
                            <h3 className="text-xl font-bold text-white mb-4">Tech Stack</h3>
                            <div className="space-y-2">
                                {project.tech.map((tech, i) => (
                                    <div key={i} className="px-4 py-2 bg-zinc-800/50 border border-zinc-700 rounded-lg text-zinc-300 text-sm">
                                        {tech}
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="bg-zinc-900/50 backdrop-blur-sm border border-zinc-800 rounded-2xl p-6 animate-fadeIn" style={{ animationDelay: '0.3s' }}>
                            <h3 className="text-xl font-bold text-white mb-4">Links</h3>
                            <div className="space-y-3">
                                {project.links?.github && (
                                    <a
                                        href={project.links.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-2 text-zinc-300 hover:text-white transition-colors"
                                    >
                                        <Github size={18} />
                                        GitHub
                                    </a>
                                )}
                                {project.links?.itch && (
                                    <a
                                        href={project.links.itch}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-2 text-zinc-300 hover:text-white transition-colors"
                                    >
                                        itch.io
                                    </a>
                                )}
                                {!project.links?.github && !project.links?.itch && (
                                    <span className="text-zinc-500 italic">No links available</span>
                                )}
                            </div>
                        </div>

                        <div className="bg-zinc-900/50 backdrop-blur-sm border border-zinc-800 rounded-2xl p-6 animate-fadeIn" style={{ animationDelay: '0.4s' }}>
                            <h3 className="text-xl font-bold text-white mb-4">Project Info</h3>
                            <div className="space-y-4 text-sm">
                                <div>
                                    <span className="text-zinc-500">Year</span>
                                    <p className="text-zinc-300 font-medium">{project.year}</p>
                                </div>
                                <div>
                                    <span className="text-zinc-500">Category</span>
                                    <p className="text-zinc-300 font-medium">{project.category}</p>
                                </div>
                                <div>
                                    <span className="text-zinc-500">Role</span>
                                    <p className="text-zinc-300 font-medium">{project.role}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
