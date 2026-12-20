import { Link } from 'react-router-dom';
import { useTranslation } from '../../i18n/translations';
import type { Project } from '../../data/types';
import { categoryRarity, rarityStyles } from '../../data/rarity';

export default function ItemTooltip({ project }: { project: Project }) {
    const { language, t } = useTranslation();
    const rarity = categoryRarity[project.category];

    return (
        <div aria-live="polite" className="flex min-h-0 flex-col gap-2 overflow-hidden border border-bronze bg-night-deep px-5 py-[18px] xl:h-[300px] xl:shrink-0">
            <span className={`font-display text-xs tracking-wide ${rarityStyles[rarity].text}`}>
                {t(`rarity.${rarity}`)} · {t(`category.${project.category}`)}
            </span>
            <h3 className="m-0 font-serif text-[26px] font-bold leading-tight text-parchment xl:line-clamp-3">{project.title}</h3>
            <span className="text-xs text-parchment-muted">{project.year}</span>
            <p className="m-0 mt-1 text-sm leading-relaxed text-parchment xl:line-clamp-3">{project.summary[language]}</p>
            <span className="text-xs italic text-parchment-muted xl:truncate">{project.tags.slice(0, 4).join(' · ')}</span>
            <Link
                to={`/projects/${project.id}`}
                className="mt-auto pt-2 font-display text-[13px] text-gold hover:text-gold-light"
            >
                {t('inventory.examine')} →
            </Link>
        </div>
    );
}
