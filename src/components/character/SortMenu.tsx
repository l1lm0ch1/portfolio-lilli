import { useEffect, useRef, useState } from 'react';
import { useTranslation } from '../../i18n/translations';

export type SortOrder = 'type' | 'newest' | 'oldest' | 'name';

const options: SortOrder[] = ['type', 'newest', 'oldest', 'name'];

interface SortMenuProps {
    value: SortOrder;
    onChange: (value: SortOrder) => void;
}

export default function SortMenu({ value, onChange }: SortMenuProps) {
    const { t } = useTranslation();
    const [open, setOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);
    const buttonRef = useRef<HTMLButtonElement>(null);
    const menuRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!open) return;

        menuRef.current?.querySelector<HTMLButtonElement>('[aria-checked="true"]')?.focus();

        const handlePointer = (event: MouseEvent) => {
            if (!containerRef.current?.contains(event.target as Node)) setOpen(false);
        };
        const handleKey = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setOpen(false);
                buttonRef.current?.focus();
            }
        };

        document.addEventListener('mousedown', handlePointer);
        document.addEventListener('keydown', handleKey);
        return () => {
            document.removeEventListener('mousedown', handlePointer);
            document.removeEventListener('keydown', handleKey);
        };
    }, [open]);

    const select = (option: SortOrder) => {
        onChange(option);
        setOpen(false);
        buttonRef.current?.focus();
    };

    return (
        <div ref={containerRef} className="relative shrink-0">
            <button
                ref={buttonRef}
                type="button"
                onClick={() => setOpen(current => !current)}
                aria-haspopup="menu"
                aria-expanded={open}
                aria-label={`${t('inventory.sort')}: ${t(`inventory.sort.${value}`)}`}
                className={`flex h-[42px] w-[42px] items-center justify-center rounded-full border-2 bg-night-raised shadow-[0_0_0_2px_#16110e,0_0_0_3px_#4a3a28] transition-colors ${
                    open ? 'border-gold text-gold-light' : 'border-bronze-bright text-gold hover:border-gold'
                }`}
            >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
                    <path d="M4 6h11M4 12h8M4 18h5M18 5v14M15 16l3 3 3-3" />
                </svg>
            </button>

            {open && (
                <div
                    ref={menuRef}
                    role="menu"
                    aria-label={t('inventory.sortBy')}
                    className="absolute left-0 top-full z-30 mt-2.5 flex w-[220px] flex-col border border-bronze-bright bg-night-raised p-1.5 outline outline-1 -outline-offset-[5px] outline-bronze-soft"
                >
                    <span className="px-3 pb-1.5 pt-2 font-display text-xs tracking-wide text-parchment-muted">{t('inventory.sortBy')}</span>
                    {options.map(option => (
                        <button
                            key={option}
                            type="button"
                            role="menuitemradio"
                            aria-checked={value === option}
                            onClick={() => select(option)}
                            className={`flex items-center gap-2.5 px-3 py-2 text-left font-serif text-[15px] transition-colors focus:bg-gold-bg ${
                                value === option ? 'text-gold-light' : 'text-parchment hover:bg-night-panel'
                            }`}
                        >
                            <span className={`h-1.5 w-1.5 rotate-45 border ${value === option ? 'border-gold bg-gold' : 'border-bronze-bright'}`} aria-hidden="true" />
                            {t(`inventory.sort.${option}`)}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
