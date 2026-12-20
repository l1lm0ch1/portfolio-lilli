import { useState } from 'react';
import { useTranslation } from '../../i18n/translations';
import projectsData from '../../data/projects.json';
import type { Project, ProjectCategory } from '../../data/types';
import { categoryRarity, rarityStyles, type Rarity } from '../../data/rarity';
import Panel from '../ui/Panel';
import ItemSlot from '../ui/ItemSlot';
import ItemTooltip from './ItemTooltip';
import SortMenu, { type SortOrder } from './SortMenu';

const projects = projectsData as Project[];
const SLOT_COUNT = 28;

type Filter = 'all' | Exclude<ProjectCategory, 'Thesis'>;

const filters: { value: Filter; label: string }[] = [
    { value: 'all', label: 'inventory.all' },
    { value: 'Game', label: 'inventory.games' },
    { value: 'VR', label: 'inventory.vr' },
    { value: '3D', label: 'inventory.3d' },
];

const legend: Rarity[] = ['rare', 'very-rare', 'uncommon', 'legendary'];

const typeOrder: ProjectCategory[] = ['Thesis', 'VR', 'Game', '3D'];

const sorters: Record<SortOrder, (a: Project, b: Project) => number> = {
    type: (a, b) => typeOrder.indexOf(a.category) - typeOrder.indexOf(b.category) || Number(b.year) - Number(a.year),
    newest: (a, b) => Number(b.year) - Number(a.year),
    oldest: (a, b) => Number(a.year) - Number(b.year),
    name: (a, b) => a.title.localeCompare(b.title),
};

function matches(project: Project, filter: Filter) {
    if (filter === 'all') return true;
    if (filter === 'VR') return project.category === 'VR' || project.category === 'Thesis';
    return project.category === filter;
}

export default function InventoryPanel() {
    const { t } = useTranslation();
    const [filter, setFilter] = useState<Filter>('all');
    const [sort, setSort] = useState<SortOrder>('newest');
    const [selectedId, setSelectedId] = useState('approaches-to-enhancing-immersion');

    const visible = projects.filter(project => matches(project, filter)).sort(sorters[sort]);
    const selected = projects.find(project => project.id === selectedId) ?? projects[0];
    const emptySlots = Math.max(0, SLOT_COUNT - visible.length);

    return (
        <Panel className="flex flex-col gap-3.5 px-4 py-[18px]">
            <h2 className="m-0 font-display text-xl font-medium text-parchment lg:sr-only">{t('nav.inventory')}</h2>

            <div className="flex items-center gap-3">
                <SortMenu value={sort} onChange={setSort} />
                <div role="group" aria-label={t('inventory.filter')} className="flex flex-1 gap-1 rounded-full border border-bronze p-1">
                    {filters.map(option => (
                        <button
                            key={option.value}
                            type="button"
                            onClick={() => setFilter(option.value)}
                            aria-pressed={filter === option.value}
                            className={`h-[34px] flex-1 rounded-full font-display text-[13px] transition-colors ${
                                filter === option.value ? 'bg-gold-bg text-parchment' : 'text-parchment-muted hover:text-parchment'
                            }`}
                        >
                            {t(option.label)}
                        </button>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-5 gap-2 lg:grid-cols-[repeat(7,60px)] lg:justify-center">
                {visible.map(project => (
                    <ItemSlot
                        key={project.id}
                        label={project.title}
                        rarity={categoryRarity[project.category]}
                        image={project.thumbnail}
                        corner={project.year.slice(2)}
                        selected={project.id === selected.id}
                        onClick={() => setSelectedId(project.id)}
                        className="aspect-square w-full lg:h-[60px] lg:w-[60px]"
                    />
                ))}
                {Array.from({ length: emptySlots }, (_, index) => (
                    <div key={index} aria-hidden="true" className="hidden h-[60px] w-[60px] border border-bronze-soft bg-night-deep lg:block" />
                ))}
            </div>

            <ItemTooltip project={selected} />

            <ul className="m-0 flex list-none flex-wrap gap-x-3.5 gap-y-1 p-0 text-[11px] text-parchment-muted">
                {legend.map(rarity => (
                    <li key={rarity} className="flex items-center gap-1.5">
                        <span className={`h-2.5 w-2.5 border ${rarityStyles[rarity].border}`} aria-hidden="true" />
                        {t(`rarity.${rarity}`)}
                    </li>
                ))}
            </ul>
        </Panel>
    );
}
