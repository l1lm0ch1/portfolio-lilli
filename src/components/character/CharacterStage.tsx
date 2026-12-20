import { useState } from 'react';
import { useTranslation } from '../../i18n/translations';
import { getAge } from '../../data/profile';
import characterData from '../../data/character.json';
import type { Character, GearItem } from '../../data/types';
import { rarityStyles } from '../../data/rarity';

const character = characterData as Character;

const gearColor = (item: GearItem) =>
    item.rarity === 'common'
        ? 'border-parchment-muted text-parchment-muted'
        : `${rarityStyles[item.rarity].border} ${rarityStyles[item.rarity].text}`;

function GearColumn({ items, className = '' }: { items: GearItem[]; className?: string }) {
    return (
        <ul className={`m-0 list-none p-0 ${className}`}>
            {items.map(item => (
                <li
                    key={item.id}
                    title={item.name}
                    className={`flex h-14 w-14 items-center justify-center border bg-night-panel font-display text-[13px] ${gearColor(item)}`}
                >
                    <span aria-hidden="true">{item.short}</span>
                    <span className="sr-only">{item.name}</span>
                </li>
            ))}
        </ul>
    );
}

function Portrait() {
    const [missing, setMissing] = useState(false);

    if (missing) {
        return (
            <div className="flex h-full w-full items-center justify-center border border-dashed border-bronze bg-night-deep" aria-hidden="true">
                <svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#4a3a28" strokeWidth="1">
                    <circle cx="12" cy="7" r="4" />
                    <path d="M4 22c0-5 3.6-8 8-8s8 3 8 8" />
                </svg>
            </div>
        );
    }

    return (
        <img
            src="images/character.png"
            alt="Lilli Ölsinger"
            onError={() => setMissing(true)}
            className="relative h-full w-full object-contain object-bottom"
        />
    );
}

export default function CharacterStage() {
    const { t } = useTranslation();

    return (
        <section aria-label={t('character.stage')} className="flex w-full min-w-0 flex-col gap-3">
            <div className="flex flex-col gap-3.5 xl:grid xl:min-h-0 xl:flex-1 xl:grid-cols-[56px_minmax(0,1fr)_56px] xl:items-start xl:gap-4">
                <GearColumn items={character.gear.left} className="hidden flex-col gap-3 xl:flex" />
                <div className="flex h-[420px] items-end justify-center [container-type:size] xl:h-full xl:min-h-[520px]">
                    <div className="relative aspect-[9/16] w-[min(100cqw,56.25cqh)]">
                        <div className="absolute bottom-1 left-[6%] right-[6%] h-12 rounded-[50%] bg-gold/10" aria-hidden="true" />
                        <Portrait />
                    </div>
                </div>
                <GearColumn items={character.gear.right} className="hidden flex-col gap-3 xl:flex" />
                <GearColumn items={[...character.gear.left, ...character.gear.right]} className="grid grid-cols-[repeat(5,56px)] justify-center gap-3 xl:hidden" />
            </div>

            <div className="grid grid-cols-[1fr_70px_1fr] items-center border-t border-bronze pt-3 text-center xl:grid-cols-[1fr_90px_1fr]">
                <div>
                    <div className="font-display text-xs text-parchment-muted">{t('character.mainHand')}</div>
                    <div className="font-serif text-[17px] text-parchment xl:text-xl">{character.weapons.main}</div>
                </div>
                <div className="relative mx-auto h-[58px] w-[52px] xl:h-[72px] xl:w-16">
                    <svg viewBox="0 0 64 72" className="h-full w-full" fill="#16110e" stroke="#a8977a" strokeWidth="1.5" aria-hidden="true">
                        <path d="M32 3 59 12v22c0 18-12 29-27 35C17 63 5 52 5 34V12L32 3Z" />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="font-display text-[11px] text-parchment-muted">{t('character.levelShort')}</span>
                        <span className="font-serif text-[22px] leading-none text-parchment xl:text-[28px]">{getAge()}</span>
                    </div>
                </div>
                <div>
                    <div className="font-display text-xs text-parchment-muted">{t('character.ranged')}</div>
                    <div className="font-serif text-[17px] text-parchment xl:text-xl">{character.weapons.ranged}</div>
                </div>
            </div>
        </section>
    );
}
