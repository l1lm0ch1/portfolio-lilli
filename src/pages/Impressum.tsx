import { useTranslation } from '../i18n/translations';
import legalData from '../data/legal.json';
import type { LegalInfo } from '../data/types';
import Panel from '../components/ui/Panel';
import OrnamentHeading from '../components/ui/OrnamentHeading';

const legal = legalData as LegalInfo;

export default function Impressum() {
    const { language, t } = useTranslation();

    const rows = [
        { label: t('legal.owner'), value: legal.name },
        { label: t('legal.place'), value: legal.place[language] },
        {
            label: t('legal.contact'),
            value: (
                <a href={`mailto:${legal.email}`} className="text-gold hover:text-gold-light">
                    {legal.email}
                </a>
            ),
        },
        { label: t('legal.direction'), value: legal.direction[language] },
    ];

    return (
        <div className="mx-auto max-w-[1440px] px-4 py-5 lg:px-6">
            <Panel as="article" className="mx-auto flex max-w-[820px] flex-col gap-7 p-5 lg:p-10">
                <header className="flex flex-col gap-2">
                    <span className="font-display text-[13px] tracking-[0.15em] text-parchment-muted">{t('legal.kicker')}</span>
                    <h1 className="m-0 font-serif text-[34px] font-bold leading-tight text-parchment lg:text-[46px]">{t('legal.title')}</h1>
                </header>

                <section className="flex flex-col gap-4">
                    <OrnamentHeading align="start">{t('legal.disclosure')}</OrnamentHeading>
                    <dl className="m-0 flex flex-col">
                        {rows.map(row => (
                            <div key={row.label} className="flex flex-col gap-1 border-b border-bronze-soft py-3 sm:flex-row sm:gap-6">
                                <dt className="font-display text-[13px] tracking-wide text-parchment-muted sm:w-[190px] sm:shrink-0 sm:pt-0.5">{row.label}</dt>
                                <dd className="m-0 text-base leading-relaxed text-parchment">{row.value}</dd>
                            </div>
                        ))}
                    </dl>
                </section>

                <section className="flex flex-col gap-4">
                    <OrnamentHeading align="start">{t('legal.privacy')}</OrnamentHeading>
                    <p className="m-0 text-base leading-relaxed text-[#c9bba0]">{legal.hosting[language]}</p>
                    <a href={legal.hostingPolicy} target="_blank" rel="noopener noreferrer" className="self-start text-gold hover:text-gold-light">
                        {t('legal.policy')}
                    </a>
                </section>
            </Panel>
        </div>
    );
}
