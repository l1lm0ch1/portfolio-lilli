import { Link, useLocation } from 'react-router-dom';
import { useTranslation, type Language } from '../i18n/translations';
import Medallion from './ui/Medallion';
import projects from '../data/projects.json';
import journey from '../data/journey.json';
import { isOngoing } from '../data/profile';

const icons = {
    inventory: (
        <>
            <path d="M6 8h12l-1 12H7L6 8Z" />
            <path d="M9 8V6a3 3 0 0 1 6 0v2" />
        </>
    ),
    hobbies: (
        <>
            <path d="M12 2 21 7v10l-9 5-9-5V7l9-5Z" />
            <path d="M12 2v6M3 7l9 1 9-1M12 8l-5 9h10l-5-9Z" />
        </>
    ),
    contact: (
        <>
            <path d="M7 4h11a2 2 0 0 1 0 4H7" />
            <path d="M7 4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8" />
            <path d="M9 12h6M9 15h4" />
        </>
    ),
};

const navItems = [
    { to: '/', label: 'nav.inventory', icon: icons.inventory, match: (path: string) => path === '/' || path.startsWith('/projects') },
    { to: '/hobbies', label: 'nav.hobbies', icon: icons.hobbies, match: (path: string) => path.startsWith('/hobbies') },
    { to: '/contact', label: 'nav.contact', icon: icons.contact, match: (path: string) => path.startsWith('/contact') },
];

const stats = [
    { label: 'stats.projects', value: projects.length },
    { label: 'stats.internships', value: journey.work.filter(entry => /intern/i.test(entry.title)).length },
    { label: 'stats.degrees', value: journey.education.filter(entry => 'thesis' in entry && !isOngoing(entry.end)).length },
];

const languages: Language[] = ['de', 'en'];

function LanguageToggle() {
    const { language, setLanguage, t } = useTranslation();

    return (
        <div role="group" aria-label={t('nav.language')} className="flex rounded-full border border-bronze p-[3px]">
            {languages.map(lang => (
                <button
                    key={lang}
                    type="button"
                    onClick={() => setLanguage(lang)}
                    aria-pressed={language === lang}
                    className={`h-[34px] min-w-[44px] rounded-full font-display text-[13px] transition-colors ${
                        language === lang ? 'bg-gold-bg text-parchment' : 'text-parchment-muted hover:text-parchment'
                    }`}
                >
                    {lang}
                </button>
            ))}
        </div>
    );
}

function LegalLink({ active }: { active: boolean }) {
    const { t } = useTranslation();

    return (
        <Link
            to="/impressum"
            aria-current={active ? 'page' : undefined}
            className={`font-display text-[12px] tracking-wide transition-colors ${active ? 'text-gold' : 'text-parchment-muted hover:text-parchment'}`}
        >
            {t('nav.legal')}
        </Link>
    );
}

export default function Navbar() {
    const { t } = useTranslation();
    const { pathname } = useLocation();

    return (
        <header className="sticky top-0 z-50 border-b border-bronze bg-night">
            <div className="mx-auto flex max-w-[1440px] flex-col gap-2.5 px-4 py-3 lg:flex-row lg:items-center lg:gap-6 lg:px-8">
                <div className="flex items-center justify-between lg:flex-1">
                    <Link to="/" className="flex items-baseline gap-3.5 text-parchment hover:text-parchment">
                        <span className="font-serif text-[23px] font-bold lg:text-[32px]">Lilli Ölsinger</span>
                        <span className="hidden text-[13px] text-parchment-muted lg:inline">aka Mochi</span>
                    </Link>
                    <div className="flex items-center gap-3.5 lg:hidden">
                        <LegalLink active={pathname === '/impressum'} />
                        <LanguageToggle />
                    </div>
                </div>

                <div className="flex items-center justify-between lg:contents">
                    <nav aria-label={t('nav.main')} className="flex gap-0.5 lg:gap-2.5">
                        {navItems.map(item => (
                            <Medallion key={item.to} to={item.to} label={t(item.label)} active={item.match(pathname)}>
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                                    {item.icon}
                                </svg>
                            </Medallion>
                        ))}
                    </nav>

                    <div className="flex items-center gap-2 lg:flex-1 lg:justify-end lg:gap-[18px]">
                        {stats.map(stat => (
                            <span key={stat.label} className="flex flex-col items-center lg:flex-row lg:items-baseline lg:gap-1.5">
                                <span className="font-serif text-[19px] leading-tight text-parchment lg:text-[22px]">{stat.value}</span>
                                <span className="font-display text-[10px] text-parchment-muted lg:text-[11px] lg:tracking-wide">{t(stat.label)}</span>
                            </span>
                        ))}
                        <div className="hidden lg:ml-2 lg:flex lg:items-center lg:gap-[18px]">
                            <LegalLink active={pathname === '/impressum'} />
                            <LanguageToggle />
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
}
