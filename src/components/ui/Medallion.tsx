import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

interface MedallionProps {
    to: string;
    label: string;
    active: boolean;
    children: ReactNode;
}

export default function Medallion({ to, label, active, children }: MedallionProps) {
    return (
        <Link
            to={to}
            aria-current={active ? 'page' : undefined}
            className="group flex min-w-14 flex-col items-center gap-1 lg:min-w-[76px]"
        >
            <span
                className={`flex h-10 w-10 items-center justify-center rounded-full border-2 shadow-[0_0_0_3px_#0c0a09,0_0_0_4px_#4a3a28] transition-colors lg:h-[46px] lg:w-[46px] ${
                    active
                        ? 'border-gold bg-arcane text-parchment'
                        : 'border-bronze-bright bg-night-raised text-gold group-hover:border-gold'
                }`}
            >
                {children}
            </span>
            <span
                className={`font-display text-[11px] tracking-wide transition-colors ${
                    active ? 'text-parchment' : 'text-parchment-muted group-hover:text-parchment'
                }`}
            >
                {label}
            </span>
        </Link>
    );
}
