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
                            ? 'PLATAFORMA LISTA PARA PILOTO · RESERVAS PÚBLICAS AÚN NO ABIERTAS'
                            : 'PILOT-READY PLATFORM · PUBLIC BOOKING NOT YET OPEN'}
                    </span>
                    <p className="text-xs sm:text-sm font-semibold text-[#1e2c29] leading-snug">
                        {es
                            ? 'AnimiKind ha completado la investigación, el desarrollo y las pruebas internas y ahora se prepara para su validación piloto. Todavía no está disponible comercialmente, y los datos de impacto en el mundo real se recopilarán durante la fase piloto.'
                            : 'AnimiKind has completed research, development and internal testing and is now preparing for pilot validation. It is not yet commercially available, and real-world impact data will be gathered during the pilot phase.'}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default PrototypeNoticeBanner;

