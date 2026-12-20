import type { ReactNode } from 'react';

interface PanelProps {
    children: ReactNode;
    as?: 'section' | 'div' | 'aside' | 'article';
    borderClassName?: string;
    className?: string;
}

export default function Panel({ children, as: Tag = 'section', borderClassName = 'border-bronze', className = '' }: PanelProps) {
    return (
        <Tag className={`border bg-night-panel outline outline-1 -outline-offset-[6px] outline-bronze-soft ${borderClassName} ${className}`}>
            {children}
        </Tag>
    );
}
