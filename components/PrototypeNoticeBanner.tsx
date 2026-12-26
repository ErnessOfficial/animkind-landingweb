import React from 'react';
import { AlertTriangle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const PrototypeNoticeBanner: React.FC = () => {
    const { lang } = useLanguage();
    const es = lang === 'es';

    return (
        <div
            role="status"
            aria-label={es ? 'Aviso de prototipo funcional' : 'Working prototype notice'}
            className="w-full bg-gradient-to-r from-[#fff8e1] via-[#fef3c7] to-[#fff8e1] border-y-2 border-[#eec843] shadow-sm relative z-20"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
                <div className="flex flex-col lg:flex-row items-center justify-center gap-2.5 lg:gap-4 text-center lg:text-left">
                    <span className="inline-flex items-center justify-center gap-2 px-3.5 py-1 rounded-full bg-[#0b2340] text-[#eec843] text-[11px] sm:text-xs font-extrabold tracking-widest uppercase shrink-0 shadow-sm">
                        <AlertTriangle className="w-3.5 h-3.5 text-[#eec843] shrink-0" aria-hidden="true" />
                        {es
                            ? 'PROTOTIPO FUNCIONAL · PREPARÁNDOSE PARA PILOTO'
                            : 'WORKING PROTOTYPE · PREPARING FOR PILOT'}
                    </span>
                    <p className="text-xs sm:text-sm font-semibold text-[#1e2c29] leading-snug">
                        {es
                            ? 'AnimiKind todavía no está disponible comercialmente. Esta web presenta el proyecto, su enfoque y el ecosistema que actualmente se está preparando para su prueba piloto y optimización.'
                            : 'AnimiKind is not yet commercially available. This website presents the project, its approach and the ecosystem currently being prepared for pilot testing and optimisation.'}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default PrototypeNoticeBanner;

