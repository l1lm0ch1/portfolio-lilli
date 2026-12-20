import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from '../i18n/translations';

export default function NotFound() {
    const { t } = useTranslation();
    const navigate = useNavigate();

    const loadLastSave = () => {
        if (window.history.length > 1) {
            navigate(-1);
        } else {
            navigate('/');
        }
    };

    return (
        <div className="mx-auto max-w-[1440px] px-4 py-5 lg:px-6">
            <section className="flex min-h-[calc(100vh-180px)] flex-col items-center justify-center gap-3.5 border border-bronze-soft bg-[#0f0c0a] px-5 py-10 text-center lg:gap-[18px]">
                <span className="font-display text-[13px] tracking-[0.15em] text-parchment-muted">{t('notFound.check')}</span>
                <div className="relative h-[142px] w-[130px] lg:h-[196px] lg:w-[180px]" aria-hidden="true">
                    <svg viewBox="0 0 220 240" className="h-full w-full">
                        <path d="M110 6 206 62v116l-96 56-96-56V62L110 6Z" fill="#16110e" stroke="#b33a2e" strokeWidth="3" />
                        <path
                            d="M110 6 50 150h120L110 6ZM14 62l36 88M206 62l-36 88M50 150l60 84 60-84M14 178l36-28M206 178l-36-28"
                            fill="none"
                            stroke="#5a2a22"
                            strokeWidth="1.5"
                        />
                    </svg>
                    <span className="absolute inset-x-0 top-[36px] font-display text-[42px] font-bold text-[#e2574a] lg:top-[52px] lg:text-[56px]">1</span>
                </div>
                <span className="font-display text-sm tracking-[0.1em] text-[#e2574a]">{t('notFound.natural')}</span>
                <h1 className="m-0 font-serif text-[34px] font-bold leading-tight text-parchment lg:text-[58px]">{t('notFound.title')}</h1>
                <p className="m-0 max-w-[560px] text-base leading-relaxed text-[#c9bba0]">{t('notFound.text')}</p>
                <div className="mt-3 flex w-full flex-col gap-3.5 sm:w-auto sm:flex-row">
                    <Link
                        to="/"
                        className="flex h-[50px] items-center justify-center border-2 border-gold bg-gold-bg px-8 font-display text-[15px] tracking-wide text-gold-light transition-[filter] hover:brightness-125 hover:text-gold-light sm:min-w-[240px]"
                    >
                        {t('notFound.home')}
                    </Link>
                    <button
                        type="button"
                        onClick={loadLastSave}
                        className="flex h-[50px] items-center justify-center border border-bronze px-8 font-display text-[15px] tracking-wide text-parchment-muted transition-colors hover:border-gold hover:text-parchment sm:min-w-[240px]"
                    >
                        {t('notFound.back')}
                    </button>
                </div>
            </section>
        </div>
    );
}
