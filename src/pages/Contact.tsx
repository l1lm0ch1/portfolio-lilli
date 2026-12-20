import { useTranslation } from '../i18n/translations';
import contactData from '../data/contact.json';
import characterData from '../data/character.json';
import type { Character, ContactChannel, ContactInfo } from '../data/types';
import { getAge } from '../data/profile';
import Panel from '../components/ui/Panel';

const contact = contactData as ContactInfo;
const character = characterData as Character;
const FREE_SLOTS = 3;
const email = contact.channels.find(channel => channel.id === 'email')?.href ?? '';

const channelIcons: Record<ContactChannel['icon'], string> = {
    mail: 'M3 5h18v14H3z M3 7l9 6 9-6',
    briefcase: 'M4 8h16v12H4z M9 8V5h6v3 M4 13h16',
    code: 'M8 7 3 12l5 5 M16 7l5 5-5 5 M14 4l-4 16',
    gamepad: 'M7 8h10a4 4 0 0 1 4 4v2a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4v-2a4 4 0 0 1 4-4Z M8 11v4 M6 13h4 M16 12h.01 M18 14h.01',
    chat: 'M4 5h16v11H9l-5 4z M9 10h.01 M15 10h.01',
};

function ChannelIcon({ icon }: { icon: ContactChannel['icon'] }) {
    return (
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-bronze-bright bg-night-raised text-gold shadow-[0_0_0_3px_#16110e,0_0_0_4px_#4a3a28] lg:h-[50px] lg:w-[50px]">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d={channelIcons[icon]} />
            </svg>
        </span>
    );
}

export default function Contact() {
    const { language, t } = useTranslation();

    return (
        <div className="mx-auto max-w-[1440px] px-4 py-5 lg:px-6">
            <div className="flex flex-col gap-5 lg:grid lg:grid-cols-[340px_minmax(0,1fr)]">
                <Panel as="section" className="order-2 flex flex-col gap-3.5 p-4 lg:order-1 lg:p-6" >
                    <div className="hidden items-center gap-3 lg:flex">
                        <h2 className="m-0 font-display text-[15px] font-medium text-parchment">{t('contact.party')}</h2>
                        <span className="h-px flex-1 bg-bronze" />
                        <span className="text-xs text-parchment-muted">1 / {FREE_SLOTS + 1}</span>
                    </div>

                    <div className="flex items-center gap-3.5 border border-bronze-bright bg-night-deep p-2.5">
                        <img
                            src={contact.portrait}
                            alt="Lilli Ölsinger"
                            className="h-[88px] w-[72px] shrink-0 border-2 border-gold object-cover lg:h-[116px] lg:w-24"
                        />
                        <div className="flex flex-1 flex-col gap-1.5">
                            <span className="font-serif text-[21px] font-bold text-parchment lg:text-2xl">Lilli</span>
                            <span className="text-sm text-parchment-soft lg:text-xs">
                                {t('character.level')} {getAge()} {character.class[language]}
                            </span>
                            <span className="h-1.5 bg-rarity-uncommon" aria-hidden="true" />
                            <span className="text-xs text-parchment-muted">{contact.location}</span>
                        </div>
                    </div>

                    <ul className="m-0 grid list-none grid-cols-3 gap-2 p-0 lg:grid-cols-1 lg:gap-3.5">
                        {Array.from({ length: FREE_SLOTS }, (_, index) => (
                            <li key={index}>
                                <a
                                    href={email}
                                    className="flex h-16 flex-col items-center justify-center gap-0.5 border border-dashed border-bronze text-[13px] text-parchment-muted transition-colors hover:border-gold hover:text-parchment lg:h-[136px] lg:flex-row lg:gap-3 lg:font-serif lg:text-xl"
                                >
                                    <span className="flex h-8 w-8 items-center justify-center rounded-full text-xl text-gold lg:border lg:border-bronze-bright" aria-hidden="true">+</span>
                                    {t('contact.freeSlot')}
                                </a>
                            </li>
                        ))}
                    </ul>
                </Panel>

                <Panel as="section" className="order-1 flex min-w-0 flex-col gap-[18px] px-4 py-6 lg:order-2 lg:px-11 lg:py-9">
                    <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
                        <div className="flex max-w-[600px] flex-col gap-2">
                            <span className="font-display text-[13px] tracking-[0.1em] text-gold">{t('contact.join')}</span>
                            <h1 className="m-0 font-serif text-[34px] font-bold leading-none text-parchment lg:text-[46px]">{t('contact.title')}</h1>
                            <p className="m-0 mt-1 text-base leading-relaxed text-parchment">{contact.intro[language]}</p>
                        </div>
                        <div className="flex min-w-[250px] flex-col gap-1.5 border border-bronze bg-night-deep px-[18px] py-3.5">
                            <span className="font-display text-[11px] text-parchment-muted">{t('contact.status')}</span>
                            <span className="flex items-center gap-2 font-serif text-xl text-parchment">
                                <span className="h-[9px] w-[9px] rounded-full bg-rarity-uncommon" aria-hidden="true" />
                                {contact.status[language]}
                            </span>
                            <span className="text-xs text-parchment-soft">{contact.openTo[language]}</span>
                        </div>
                    </div>

                    <span className="h-px bg-bronze" />

                    <ul className="m-0 flex list-none flex-col p-0">
                        {contact.channels.map(channel => (
                            <li key={channel.id}>
                                <a
                                    href={channel.href}
                                    target={channel.href.startsWith('mailto:') ? undefined : '_blank'}
                                    rel="noopener noreferrer"
                                    className="group flex min-h-16 items-center gap-3.5 border-b border-bronze-soft py-2 text-parchment hover:text-parchment lg:grid lg:min-h-[70px] lg:grid-cols-[56px_minmax(0,1fr)_160px] lg:gap-5"
                                >
                                    <ChannelIcon icon={channel.icon} />
                                    <span className="flex min-w-0 flex-1 flex-col">
                                        <span className="font-serif text-xl font-bold lg:text-2xl">{channel.name}</span>
                                        <span className="truncate text-sm lining-nums text-parchment-muted">{channel.handle}</span>
                                    </span>
                                    <span className="font-display text-[13px] tracking-wide text-gold lg:flex lg:h-11 lg:items-center lg:justify-center lg:border lg:border-gold lg:bg-gold-bg lg:text-gold-light lg:transition-[filter] lg:group-hover:brightness-125">
                                        {channel.cta[language]} ↗
                                    </span>
                                </a>
                            </li>
                        ))}
                    </ul>

                    <span className="text-[13px] text-parchment-muted lg:hidden">{contact.location}</span>
                </Panel>
            </div>
        </div>
    );
}
