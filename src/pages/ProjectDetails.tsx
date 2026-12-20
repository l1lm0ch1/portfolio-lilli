import { Link, useParams } from 'react-router-dom';
import { useTranslation } from '../i18n/translations';
import projectsData from '../data/projects.json';
import type { Project } from '../data/types';
import { categoryRarity, rarityStyles } from '../data/rarity';
import Panel from '../components/ui/Panel';
import OrnamentHeading from '../components/ui/OrnamentHeading';
import ItemSlot from '../components/ui/ItemSlot';
import NotFound from './NotFound';

const projects = projectsData as Project[];

const sameGroup = (a: Project, b: Project) => {
    const group = (project: Project) => (project.category === 'Thesis' ? 'VR' : project.category);
    return group(a) === group(b);
};

function Chevron({ direction }: { direction: 'left' | 'right' }) {
    return (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d={direction === 'left' ? 'M15 5 8 12l7 7' : 'm9 5 7 7-7 7'} />
        </svg>
    );
}

export default function ProjectDetail() {
    const { id } = useParams();
    const { language, t } = useTranslation();

    const index = projects.findIndex(project => project.id === id);
    if (index === -1) {
        return <NotFound />;
    }

    const project = projects[index];
    const previous = projects[(index - 1 + projects.length) % projects.length];
    const next = projects[(index + 1) % projects.length];
    const rarity = categoryRarity[project.category];
    const style = rarityStyles[rarity];
    const similar = projects.filter(other => other.id !== project.id && sameGroup(other, project)).slice(0, 6);

    const linkButton = 'flex h-12 items-center justify-center gap-2.5 border-2 border-gold bg-gold-bg font-display text-sm tracking-wide text-gold-light transition-[filter] hover:brightness-125 hover:text-gold-light';

    return (
        <div className="mx-auto flex max-w-[1440px] flex-col gap-4 px-4 py-4 lg:px-6 lg:py-5">
            <nav className="flex min-h-11 items-center justify-between gap-3" aria-label={t('details.navigation')}>
                <Link to="/" className="flex items-center gap-2.5 font-display text-[13px] tracking-wide text-gold hover:text-gold-light">
                    <Chevron direction="left" />
                    {t('details.back')}
                </Link>
                <div className="flex gap-2.5">
                    <Link
                        to={`/projects/${previous.id}`}
                        aria-label={`${t('details.previous')}: ${previous.title}`}
                        className="flex h-11 min-w-11 items-center justify-center gap-2.5 border border-bronze px-3 text-[13px] text-parchment-muted transition-colors hover:border-gold hover:text-parchment"
                    >
                        <Chevron direction="left" />
                        <span className="hidden max-w-[180px] truncate lg:inline">{previous.title}</span>
                    </Link>
                    <Link
                        to={`/projects/${next.id}`}
                        aria-label={`${t('details.next')}: ${next.title}`}
                        className="flex h-11 min-w-11 items-center justify-center gap-2.5 border border-bronze px-3 text-[13px] text-parchment-muted transition-colors hover:border-gold hover:text-parchment"
                    >
                        <span className="hidden max-w-[180px] truncate lg:inline">{next.title}</span>
                        <Chevron direction="right" />
                    </Link>
                </div>
            </nav>

            <div className="flex flex-col gap-6 lg:grid lg:grid-cols-[minmax(0,1fr)_450px] lg:items-start">
                <Panel as="div" className="p-2.5 lg:col-start-1 lg:row-start-1 lg:p-3">
                    <img src={project.images[0]} alt={project.title} className="aspect-video w-full bg-night-deep object-cover" />
                </Panel>

                <Panel as="aside" borderClassName={style.border} className="flex flex-col gap-3.5 px-5 py-6 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:px-[30px] lg:py-7">
                    <div className="flex items-center gap-4">
                        <span className={`h-16 w-16 shrink-0 overflow-hidden border-2 bg-night-deep ${style.border}`}>
                            <img src={project.thumbnail} alt="" className="h-full w-full object-cover" />
                        </span>
                        <div className="flex min-w-0 flex-col gap-0.5">
                            <span className={`font-display text-xs tracking-wide ${style.text}`}>
                                {t(`rarity.${rarity}`)} · {t(`category.${project.category}`)}
                                {project.badge && ` · ${project.badge[language]}`}
                            </span>
                            <h1 className="m-0 font-serif text-[28px] font-bold leading-tight text-parchment lg:text-[32px]">{project.title}</h1>
                        </div>
                    </div>
                    <p className="m-0 text-[15px] leading-relaxed text-parchment">{project.description[language]}</p>
                    <span className="h-px bg-bronze" />
                    <dl className="m-0 grid grid-cols-[110px_minmax(0,1fr)] gap-x-3.5 gap-y-2.5 text-sm">
                        <dt className="text-parchment-muted">{t('details.role')}</dt>
                        <dd className="m-0 text-parchment">{project.role}</dd>
                        <dt className="text-parchment-muted">{t('details.year')}</dt>
                        <dd className="m-0 text-parchment">{project.year}</dd>
                        <dt className="text-parchment-muted">{t('details.category')}</dt>
                        <dd className="m-0 text-parchment">{t(`category.${project.category}`)}</dd>
                    </dl>
                    <span className="h-px bg-bronze" />
                    <h2 className="m-0 font-display text-[13px] font-medium text-gold">{t('details.properties')}</h2>
                    <ul className="m-0 flex list-none flex-col gap-2 p-0 font-serif text-xl text-parchment-soft">
                        {project.tech.map(tech => (
                            <li key={tech} className="flex items-center gap-2.5">
                                <span className="h-[7px] w-[7px] shrink-0 rotate-45 border border-gold" aria-hidden="true" />
                                {tech}
                            </li>
                        ))}
                    </ul>
                    <span className="text-xs italic text-parchment-muted">{project.tags.join(' · ')}</span>
                    <span className="h-px bg-bronze" />
                    {project.links.itch && (
                        <a href={project.links.itch} target="_blank" rel="noopener noreferrer" className={linkButton}>
                            {t('details.playItch')} ↗
                        </a>
                    )}
                    {project.links.github && (
                        <a href={project.links.github} target="_blank" rel="noopener noreferrer" className={linkButton}>
                            {t('details.viewGithub')} ↗
                        </a>
                    )}
                    {!project.links.itch && !project.links.github && (
                        <span className="flex h-11 items-center justify-center border border-dashed border-bronze font-display text-xs text-parchment-muted">
                            {t('details.noLinks')}
                        </span>
                    )}
                </Panel>

                <section className="flex flex-col gap-3.5 lg:col-start-1 lg:row-start-2">
                    <OrnamentHeading align="start">{t('details.description')}</OrnamentHeading>
                    <p className="m-0 font-serif text-lg leading-relaxed text-parchment lg:text-[22px] lg:leading-normal">
                        {project.longDescription[language]}
                    </p>
                </section>
            </div>

            {similar.length > 0 && (
                <section className="mt-2.5 flex flex-col gap-3.5">
                    <OrnamentHeading align="start" aside={t('details.similarHint')}>
                        {t('details.similar')}
                    </OrnamentHeading>
                    <div className="flex flex-wrap gap-3">
                        {similar.map(other => (
                            <ItemSlot
                                key={other.id}
                                label={other.title}
                                rarity={categoryRarity[other.category]}
                                image={other.thumbnail}
                                to={`/projects/${other.id}`}
                                className="h-16 w-16"
                            />
                        ))}
                    </div>
                </section>
            )}
        </div>
    );
}
