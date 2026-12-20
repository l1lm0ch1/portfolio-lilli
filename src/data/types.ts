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

export interface Hobby {
    id: string;
    icon: string;
    name: Localized;
    desc: Localized;
    details: Localized;
}
