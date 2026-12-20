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
