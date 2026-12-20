import { createContext, useContext, useState, type ReactNode } from "react";

export type Language = "de" | "en";

export const translations = {
    de: {
        'nav.hobbies': 'Hobbies',
        'nav.contact': 'Kontakt',
        'nav.inventory': 'Inventar',
        'nav.main': 'Hauptmenü',
        'nav.language': 'Sprache',
        'nav.legal': 'Impressum',
        'legal.kicker': 'Rechtliches',
        'legal.title': 'Impressum',
        'legal.disclosure': 'Offenlegung gemäß § 25 MedienG',
        'legal.owner': 'Medieninhaberin',
        'legal.place': 'Wohnort',
        'legal.contact': 'Kontakt',
        'legal.direction': 'Grundlegende Richtung',
        'legal.privacy': 'Hosting und Datenschutz',
        'legal.policy': 'Datenschutzerklärung von GitHub',
        'stats.projects': 'Projekte',
        'stats.internships': 'Praktika',
        'stats.degrees': 'Abschlüsse',
        'rarity.uncommon': 'Ungewöhnlich',
        'rarity.rare': 'Selten',
        'rarity.very-rare': 'Sehr selten',
        'rarity.legendary': 'Legendär',
        'character.level': 'Stufe',
        'character.conditions': 'Zustände',
        'character.resistances': 'Resistenzen',
        'character.features': 'Merkmale',
        'notFound.check': 'Fehler 404 · Wahrnehmung · SG 404',
        'notFound.natural': 'Natürliche 1',
        'notFound.title': 'Du bist vom Weg abgekommen.',
        'notFound.text': 'Diese Seite existiert nicht. Oder sie hat sich sehr gut versteckt. So oder so, hier gibt es nichts zu looten.',
        'notFound.home': 'Zurück zum Inventar',
        'notFound.back': 'Letzten Spielstand laden',
        'contact.party': 'Gruppe',
        'contact.freeSlot': 'Freier Platz',
        'contact.join': 'Gruppe beitreten',
        'contact.status': 'Status',
        'hobbies.journal': 'Tagebuch',
        'hobbies.heading': 'Hobbies',
        'hobbies.group.active': 'Aktive Quests',
        'hobbies.group.seasonal': 'Saisonal',
        'hobbies.group.side': 'Nebenquests',
        'hobbies.state.active': 'Aktive Quest',
        'hobbies.state.seasonal': 'Saisonale Quest',
        'hobbies.state.side': 'Nebenquest',
        'hobbies.goals': 'Ziele',
        'hobbies.done': 'erledigt',
        'hobbies.open': 'offen',
        'hobbies.reward': 'Belohnung',
        'hobbies.gameDev': 'Für Game Dev',
        'hobbies.note': 'Alle meine Hobbies fließen auf die eine oder andere Weise in meine Game-Development-Arbeit ein.',
        'details.navigation': 'Projektnavigation',
        'details.back': 'Zurück zum Inventar',
        'details.previous': 'Vorheriges Projekt',
        'details.next': 'Nächstes Projekt',
        'details.role': 'Rolle',
        'details.year': 'Jahr',
        'details.category': 'Kategorie',
        'details.properties': 'Eigenschaften',
        'details.description': 'Beschreibung',
        'details.similar': 'Ähnliche Gegenstände',
        'details.similarHint': 'aus derselben Kategorie',
        'details.playItch': 'Auf itch.io spielen',
        'details.viewGithub': 'Code auf GitHub',
        'details.noLinks': 'Keine Links vorhanden',
        'details.image': 'Bild',
        'details.showImage': 'Bild anzeigen',
        'journey.title': 'Werdegang',
        'journey.questlog': 'Questlog',
        'journey.open': 'Werdegang öffnen',
        'journey.openMobile': 'Questlog öffnen',
        'journey.education': 'Bildung',
        'journey.work': 'Erfahrung',
        'journey.now': 'jetzt',
        'journey.close': 'Schließen',
        'character.stage': 'Charakter und Ausrüstung',
        'character.mainHand': 'Haupthand',
        'character.ranged': 'Fernkampf',
        'character.levelShort': 'Lv',
        'inventory.all': 'Alle',
        'inventory.games': 'Games',
        'inventory.vr': 'VR',
        'inventory.3d': '3D',
        'inventory.filter': 'Inventar filtern',
        'inventory.examine': 'Untersuchen',
        'inventory.sort': 'Sortieren',
        'inventory.sortBy': 'Sortieren nach',
        'inventory.sort.type': 'Typ',
        'inventory.sort.newest': 'Neueste zuerst',
        'inventory.sort.oldest': 'Älteste zuerst',
        'inventory.sort.name': 'Name A–Z',
        'category.Game': 'Game',
        'category.VR': 'VR',
        'category.3D': '3D',
        'category.Thesis': 'Bachelorarbeit',
        'contact.title': 'Lass uns connecten',
    },
    en: {
        'nav.hobbies': 'Hobbies',
        'nav.contact': 'Contact',
        'nav.inventory': 'Inventory',
        'nav.main': 'Main menu',
        'nav.language': 'Language',
        'nav.legal': 'Legal notice',
        'legal.kicker': 'Legal',
        'legal.title': 'Legal notice',
        'legal.disclosure': 'Disclosure pursuant to § 25 Austrian Media Act',
        'legal.owner': 'Media owner',
        'legal.place': 'Place of residence',
        'legal.contact': 'Contact',
        'legal.direction': 'Basic orientation',
        'legal.privacy': 'Hosting and privacy',
        'legal.policy': 'GitHub privacy statement',
        'stats.projects': 'Projects',
        'stats.internships': 'Internships',
        'stats.degrees': 'Degrees',
        'rarity.uncommon': 'Uncommon',
        'rarity.rare': 'Rare',
        'rarity.very-rare': 'Very rare',
        'rarity.legendary': 'Legendary',
        'character.level': 'Level',
        'character.conditions': 'Conditions',
        'character.resistances': 'Resistances',
        'character.features': 'Notable Features',
        'notFound.check': 'Error 404 · Perception · DC 404',
        'notFound.natural': 'Natural 1',
        'notFound.title': 'You have strayed from the path.',
        'notFound.text': 'This page does not exist. Or it is very good at hiding. Either way, there is nothing to loot here.',
        'notFound.home': 'Back to inventory',
        'notFound.back': 'Load last save',
        'contact.party': 'Party',
        'contact.freeSlot': 'Free slot',
        'contact.join': 'Join the party',
        'contact.status': 'Status',
        'hobbies.journal': 'Journal',
        'hobbies.heading': 'Hobbies',
        'hobbies.group.active': 'Active Quests',
        'hobbies.group.seasonal': 'Seasonal',
        'hobbies.group.side': 'Side Quests',
        'hobbies.state.active': 'Active Quest',
        'hobbies.state.seasonal': 'Seasonal Quest',
        'hobbies.state.side': 'Side Quest',
        'hobbies.goals': 'Objectives',
        'hobbies.done': 'completed',
        'hobbies.open': 'open',
        'hobbies.reward': 'Reward',
        'hobbies.gameDev': 'For game dev',
        'hobbies.note': 'All my hobbies find their way into my game development work in one way or another.',
        'details.navigation': 'Project navigation',
        'details.back': 'Back to inventory',
        'details.previous': 'Previous project',
        'details.next': 'Next project',
        'details.role': 'Role',
        'details.year': 'Year',
        'details.category': 'Category',
        'details.properties': 'Properties',
        'details.description': 'Description',
        'details.similar': 'Similar Items',
        'details.similarHint': 'from the same category',
        'details.playItch': 'Play on itch.io',
        'details.viewGithub': 'Code on GitHub',
        'details.noLinks': 'No links available',
        'details.image': 'Image',
        'details.showImage': 'Show image',
        'journey.title': 'Journey',
        'journey.questlog': 'Quest Log',
        'journey.open': 'Open journey',
        'journey.openMobile': 'Open quest log',
        'journey.education': 'Education',
        'journey.work': 'Experience',
        'journey.now': 'now',
        'journey.close': 'Close',
        'character.stage': 'Character and equipment',
        'character.mainHand': 'Main Hand',
        'character.ranged': 'Ranged',
        'character.levelShort': 'Lv',
        'inventory.all': 'All',
        'inventory.games': 'Games',
        'inventory.vr': 'VR',
        'inventory.3d': '3D',
        'inventory.filter': 'Filter inventory',
        'inventory.examine': 'Examine',
        'inventory.sort': 'Sort',
        'inventory.sortBy': 'Sort by',
        'inventory.sort.type': 'Type',
        'inventory.sort.newest': 'Newest first',
        'inventory.sort.oldest': 'Oldest first',
        'inventory.sort.name': 'Name A–Z',
        'category.Game': 'Game',
        'category.VR': 'VR',
        'category.3D': '3D',
        'category.Thesis': 'Bachelor Thesis',
        'contact.title': 'Let\'s connect',
    },
} as const;

export type TranslationKeys = keyof typeof translations["de"];

type TranslationParams = Record<string, string | number>;

interface TranslationContextType {
    language: Language;
    setLanguage: (lang: Language) => void;
    t: (key: string, params?: TranslationParams) => string;
}

const TranslationContext = createContext<TranslationContextType | undefined>(undefined);

interface TranslationProviderProps {
    children: ReactNode;
}

export function TranslationProvider({ children }: TranslationProviderProps) {
    const [language, setLanguage] = useState<Language>("de");

    const t = (key: string, params?: TranslationParams): string => {
        const text: string = translations[language][key as TranslationKeys] ?? key;
        if (!params) return text;
        return Object.entries(params).reduce(
            (result, [name, value]) => result.split(`{${name}}`).join(String(value)),
            text,
        );
    };

    return (
        <TranslationContext.Provider value={{ language, setLanguage, t }}>
            {children}
        </TranslationContext.Provider>
    );
}

export function useTranslation(): TranslationContextType {
    const context = useContext(TranslationContext);
    if (!context) {
        throw new Error("useTranslation must be used within a TranslationProvider");
    }
    return context;
}
