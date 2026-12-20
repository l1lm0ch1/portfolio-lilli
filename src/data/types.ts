export interface Localized {
    de: string;
    en: string;
}

export type ProjectCategory = 'VR' | 'Game' | '3D' | 'Thesis';

export interface ProjectLinks {
    github?: string;
    itch?: string;
}

export interface Project {
    id: string;
    title: string;
    category: ProjectCategory;
    year: string;
    role: string;
    thumbnail: string;
    images: string[];
    summary: Localized;
    description: Localized;
    longDescription: Localized;
    tags: string[];
    tech: string[];
    links: ProjectLinks;
    badge?: Localized;
}

export interface JourneyEntry {
    id: string;
    title: string;
    short?: string;
    org: string;
    location: string;
    start: string;
    end?: string;
    recurring?: boolean;
    description: Localized;
    thesis?: Localized;
    tags?: string[];
}

export interface Journey {
    education: JourneyEntry[];
    work: JourneyEntry[];
}

export type QuestKind = 'active' | 'seasonal' | 'side';

export interface Hobby {
    id: string;
    quest: QuestKind;
    name: Localized;
    place: Localized;
    details: Localized;
    goals: { text: Localized; done: boolean }[];
    reward: Localized;
    gameDev: Localized;
}

export interface Attribute {
    id: string;
    label: Localized;
    value: number;
    highlight?: boolean;
}

export interface CharacterTrait {
    id: string;
    icon: 'leaf' | 'star' | 'merge' | 'spark';
    rarity: 'uncommon' | 'rare' | 'very-rare' | 'legendary';
    text: Localized;
}

export interface Character {
    subclass: Localized;
    class: Localized;
    attributes: Attribute[];
    conditions: CharacterTrait[];
    resistances: CharacterTrait[];
    features: Localized[];
    gear: {
        left: GearItem[];
        right: GearItem[];
    };
    weapons: {
        main: string;
        ranged: string;
    };
}

export interface GearItem {
    id: string;
    short: string;
    name: string;
    rarity: 'common' | 'uncommon' | 'rare' | 'very-rare' | 'legendary';
}

export interface ContactChannel {
    id: string;
    icon: 'mail' | 'briefcase' | 'code' | 'gamepad' | 'chat';
    name: string;
    handle: string;
    href: string;
    cta: Localized;
}

export interface ContactInfo {
    location: string;
    portrait: string;
    intro: Localized;
    status: Localized;
    openTo: Localized;
    channels: ContactChannel[];
}

export interface LegalInfo {
    name: string;
    place: Localized;
    email: string;
    direction: Localized;
    hosting: Localized;
    hostingPolicy: string;
}
