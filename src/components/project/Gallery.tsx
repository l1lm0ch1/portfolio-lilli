import { useState } from 'react';
import { useTranslation } from '../../i18n/translations';
import Panel from '../ui/Panel';

interface GalleryProps {
    images: string[];
    title: string;
}

export default function Gallery({ images, title }: GalleryProps) {
    const { t } = useTranslation();
    const [active, setActive] = useState(0);

    return (
        <div className="flex flex-col gap-3">
            <Panel as="div" className="p-2.5 lg:p-3">
                <img
                    src={images[active]}
                    alt={`${title}, ${t('details.image')} ${active + 1} / ${images.length}`}
                    className="aspect-video w-full bg-night-deep object-cover"
                />
            </Panel>
            {images.length > 1 && (
                <ul className="m-0 grid list-none grid-cols-4 gap-2 p-0 lg:gap-3">
                    {images.map((src, index) => (
                        <li key={src}>
                            <button
                                type="button"
                                onClick={() => setActive(index)}
                                aria-label={`${t('details.showImage')} ${index + 1}`}
                                aria-pressed={index === active}
                                className={`block w-full overflow-hidden bg-night-deep transition-[filter] hover:brightness-125 ${
                                    index === active ? 'border-2 border-gold' : 'border border-bronze'
                                }`}
                            >
                                <img src={src} alt="" loading="lazy" className="aspect-video w-full object-cover" />
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
