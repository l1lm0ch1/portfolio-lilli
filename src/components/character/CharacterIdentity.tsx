import { useTranslation } from '../../i18n/translations';
import { getAge } from '../../data/profile';
import characterData from '../../data/character.json';
import type { Character } from '../../data/types';

const character = characterData as Character;

export default function CharacterIdentity({ className = '' }: { className?: string }) {
    const { language, t } = useTranslation();

    return (
        <div className={`flex flex-col items-center gap-1.5 text-center ${className}`}>
            <div className="mb-3 mt-2 flex h-12 w-12 rotate-45 items-center justify-center border border-gold bg-gold-bg lg:h-14 lg:w-14">
                <span className="-rotate-45 font-display text-base font-bold text-parchment lg:text-lg">lö</span>
            </div>
            <span className="font-serif text-base text-parchment-soft">{character.subclass[language]}</span>
            <span className="font-serif text-2xl text-parchment">
                {t('character.level')} {getAge()} {character.class[language]}
            </span>
        </div>
    );
}
