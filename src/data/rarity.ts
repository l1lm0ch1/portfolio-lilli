import type { ProjectCategory } from './types';

export type Rarity = 'uncommon' | 'rare' | 'very-rare' | 'legendary';

export const categoryRarity: Record<ProjectCategory, Rarity> = {
    '3D': 'uncommon',
    Game: 'rare',
    VR: 'very-rare',
    Thesis: 'legendary',
};

export const rarityStyles: Record<Rarity, { border: string; text: string; glow: string }> = {
    uncommon: {
        border: 'border-rarity-uncommon',
        text: 'text-rarity-uncommon',
        glow: 'shadow-[0_0_14px_rgba(60,199,100,0.4)]',
    },
    rare: {
        border: 'border-rarity-rare',
        text: 'text-rarity-rare',
        glow: 'shadow-[0_0_14px_rgba(51,180,240,0.4)]',
    },
    'very-rare': {
        border: 'border-rarity-very-rare',
        text: 'text-rarity-very-rare',
        glow: 'shadow-[0_0_14px_rgba(224,57,154,0.4)]',
    },
    legendary: {
        border: 'border-rarity-legendary',
        text: 'text-rarity-legendary',
        glow: 'shadow-[0_0_14px_rgba(210,157,47,0.4)]',
    },
};
