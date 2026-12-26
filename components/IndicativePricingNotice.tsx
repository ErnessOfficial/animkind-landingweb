import React from 'react';
import { Info } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface IndicativePricingNoticeProps {
    variant?: 'light' | 'dark';
    className?: string;
}

const IndicativePricingNotice: React.FC<IndicativePricingNoticeProps> = ({
    variant = 'light',
    className = '',
}) => {
    const { lang } = useLanguage();
    const es = lang === 'es';

    const title = es ? 'Modelo piloto indicativo' : 'Indicative pilot model';
    const body = es
        ? 'Las cifras mostradas son indicativas para la futura planificación del piloto y no constituyen una oferta comercial actual.'
        : 'The figures shown are indicative for future pilot planning and do not constitute a current commercial offer.';

    if (variant === 'dark') {
        return (
            <div
                role="note"
                className={`mx-auto max-w-xl rounded-xl bg-[#eec843]/15 border border-[#eec843]/45 px-4 py-3 text-left backdrop-blur-sm ${className}`}
            >
                <div className="flex items-start gap-2.5">
                    <Info className="w-4 h-4 text-[#eec843] shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="text-xs sm:text-sm leading-snug">
                        <p className="font-extrabold text-[#eec843] uppercase tracking-wider text-[11px] mb-0.5">
                            {title}
                        </p>
                        <p className="text-white/90 font-medium">{body}</p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div
            role="note"
            className={`rounded-xl bg-[#fff8e1] border border-[#eec843] px-4 py-3 text-left ${className}`}
        >
            <div className="flex items-start gap-2.5">
                <Info className="w-4 h-4 text-[#b07d1f] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="text-xs sm:text-sm leading-snug">
                    <p className="font-extrabold text-[#b07d1f] uppercase tracking-wider text-[11px] mb-0.5">
                        {title}
                    </p>
                    <p className="text-[#1e2c29]/90 font-medium">{body}</p>
                </div>
            </div>
        </div>
    );
};

export default IndicativePricingNotice;

