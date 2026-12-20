import { Link } from 'react-router-dom';
import { rarityStyles, type Rarity } from '../../data/rarity';

interface ItemSlotProps {
    label: string;
    rarity: Rarity;
    glyph?: string;
    image?: string;
    corner?: string;
    selected?: boolean;
    to?: string;
    onClick?: () => void;
    className?: string;
}

export default function ItemSlot({ label, rarity, glyph, image, corner, selected = false, to, onClick, className = 'h-[60px] w-[60px]' }: ItemSlotProps) {
    const style = rarityStyles[rarity];
    const classes = `relative flex shrink-0 items-center justify-center overflow-hidden bg-night-deep transition-[filter] hover:brightness-125 ${
        selected ? `border-2 ${style.border} ${style.glow}` : `border ${style.border}`
    } ${className}`;

    const content = (
        <>
            {image ? (
                <img src={image} alt="" className="h-full w-full object-cover" />
            ) : (
                <span className={`font-display text-base font-bold ${style.text}`}>{glyph}</span>
            )}
            {corner && (
                <span className="absolute bottom-0.5 right-1 text-[10px] text-parchment-muted">{corner}</span>
            )}
        </>
    );

    if (to) {
        return (
            <Link to={to} aria-label={label} className={classes}>
                {content}
            </Link>
        );
    }

    return (
        <button type="button" onClick={onClick} aria-label={label} aria-pressed={selected} className={classes}>
            {content}
        </button>
    );
}
