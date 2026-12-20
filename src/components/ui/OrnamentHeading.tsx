import type { ReactNode } from 'react';

interface OrnamentHeadingProps {
    children: ReactNode;
    as?: 'h2' | 'h3' | 'span';
    align?: 'center' | 'start';
    aside?: ReactNode;
    className?: string;
}

export default function OrnamentHeading({ children, as: Tag = 'h2', align = 'center', aside, className = '' }: OrnamentHeadingProps) {
    return (
        <div className={`flex items-center gap-3 ${className}`}>
            {align === 'center' && <span className="h-px flex-1 bg-bronze" />}
            <Tag className="m-0 font-display text-sm font-medium text-parchment">{children}</Tag>
            {aside && <span className="text-xs text-parchment-muted">{aside}</span>}
            <span className="h-px flex-1 bg-bronze" />
        </div>
    );
}
