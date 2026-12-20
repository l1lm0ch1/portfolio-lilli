import { useTranslation } from '../../i18n/translations';
import characterData from '../../data/character.json';
import type { Character, CharacterTrait } from '../../data/types';
import { rarityStyles } from '../../data/rarity';
import Panel from '../ui/Panel';
import OrnamentHeading from '../ui/OrnamentHeading';
import CharacterIdentity from './CharacterIdentity';

const character = characterData as Character;

const traitIcons: Record<CharacterTrait['icon'], JSX.Element> = {
    leaf: (
        <>
            <path d="M4 20c0-9 6-15 16-16-1 10-7 16-16 16Z" />
            <path d="M4 20 13 11" />
        </>
    ),
    star: <path d="m12 3 2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7L12 3Z" />,
    merge: (
        <>
            <circle cx="6" cy="6" r="2" />
            <circle cx="6" cy="18" r="2" />
            <circle cx="18" cy="12" r="2" />
            <path d="M6 8v8M8 6c6 0 8 2 8 4" />
        </>
    ),
    spark: <path d="M12 3v18M3 12h18M6 6l12 12M18 6 6 18" />,
};

function TraitIcon({ trait, size }: { trait: CharacterTrait; size: number }) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            aria-hidden="true"
            className={`shrink-0 ${rarityStyles[trait.rarity].text}`}
        >
            {traitIcons[trait.icon]}
        </svg>
    );
}

export default function AttributesPanel() {
    const { language, t } = useTranslation();

    return (
        <Panel className="flex flex-col gap-4 px-6 py-6 xl:px-7">
            <CharacterIdentity className="hidden xl:flex" />

            <dl className="m-0 grid grid-cols-6 text-center">
                {character.attributes.map(attribute => (
                    <div key={attribute.id} className="flex flex-col items-center gap-0.5">
                        <dt className="font-display text-[11px] text-parchment-muted">{attribute.label[language]}</dt>
                        <dd
                            className={`m-0 flex h-[42px] items-center justify-center font-serif text-[26px] text-parchment ${
                                attribute.highlight ? 'w-[42px] border border-gold bg-gold-bg' : ''
                            }`}
                        >
                            {attribute.value}
                        </dd>
                    </div>
                ))}
            </dl>

            <OrnamentHeading as="h3">{t('character.conditions')}</OrnamentHeading>
            <ul className="m-0 flex list-none flex-col gap-2 p-0">
                {character.conditions.map(condition => (
                    <li key={condition.id} className="flex items-center gap-2.5 font-serif text-[17px] text-parchment-soft">
                        <TraitIcon trait={condition} size={18} />
                        {condition.text[language]}
                    </li>
                ))}
            </ul>

            <OrnamentHeading as="h3">{t('character.resistances')}</OrnamentHeading>
            <ul className="m-0 flex list-none justify-center gap-9 p-0 text-center text-xs text-parchment-muted">
                {character.resistances.map(resistance => (
                    <li key={resistance.id} className="flex flex-col items-center gap-1">
                        <TraitIcon trait={resistance} size={26} />
                        {resistance.text[language]}
                    </li>
                ))}
            </ul>

            <OrnamentHeading as="h3">{t('character.features')}</OrnamentHeading>
            <ul className="m-0 flex list-none flex-col gap-1.5 p-0 font-serif text-base text-parchment-soft">
                {character.features.map(feature => (
                    <li key={feature.en} className="flex items-center gap-2.5">
                        <span className="h-[7px] w-[7px] shrink-0 rotate-45 border border-gold" aria-hidden="true" />
                        {feature[language]}
                    </li>
                ))}
            </ul>
        </Panel>
    );
}
