import React, { useEffect, useState } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import PrototypeNoticeBanner from '../../components/PrototypeNoticeBanner';
import { cloudinaryMedia } from '../../data/cloudinaryMedia';

const HITL_ILLUSTRATION_URL =
    'https://res.cloudinary.com/djybwowo6/image/upload/f_auto,q_auto,w_1400/v1798596813/Gemini_Generated_Image_88909086af281233_rzrl6x.jpg';

const HumanInTheLoopPage: React.FC = () => {
    const { lang } = useLanguage();
    const es = lang === 'es';
    const [imgSrc, setImgSrc] = useState(HITL_ILLUSTRATION_URL);

    useEffect(() => { document.title = es ? 'Human-in-the-Loop – AnImiKind' : 'Human-in-the-Loop – AnImiKind'; }, [lang]);
    const steps = es ? [
        ['1. Señal débil','La IA detecta cambios de tono y señales tempranas de riesgo.'],
        ['2. Triaje con nivel de riesgo','La señal se clasifica y se presenta al profesional designado, anonimizada por Case ID.'],
        ['3. Borrador de alerta o plan','La IA propone un borrador de alerta, email o plan de intervención. Nada se envía todavía.'],
        ['4. Revisión y aprobación humana','El DSL o profesional designado revisa, edita y aprueba — o decide no actuar y documenta por qué.'],
        ['5. Envío y registro de auditoría','Solo tras la aprobación se envía, registrando quién aprobó, cuándo y qué cambió.'],
    ] : [
        ['1. Weak signal','The AI detects tone shifts and early risk signals.'],
        ['2. Risk-level triage','The signal is classified and shown to the designated professional, anonymised by Case ID.'],
        ['3. Draft alert or plan','The AI proposes a draft alert, email or intervention plan. Nothing is sent yet.'],
        ['4. Human review and approval','The DSL or designated professional reviews, edits and approves — or decides not to act and documents why.'],
        ['5. Sending and audit record','Only after approval is anything sent, recording who approved, when, and what changed.'],
    ];
    return (
        <div className="pt-16">
            <PrototypeNoticeBanner />
            <section className="max-w-4xl mx-auto px-6 py-16">
                <h1 className="text-4xl font-extrabold text-[#1d4c73] mb-6">Human-in-the-Loop</h1>
                <p className="text-lg text-[#1d4c73]/80 leading-relaxed mb-10">{es ? 'La IA detecta y propone; la persona decide. Nada se envía a la familia ni a la escuela sin aprobación humana.' : 'The AI detects and proposes; the person decides. Nothing is sent to families or schools without human approval.'}</p>
                <figure className="mb-12 rounded-3xl overflow-hidden bg-[#0b2340] border border-[#e5eaf0] shadow-lg">
                    <div className="aspect-[16/9] w-full overflow-hidden">
                        <img
                            src={imgSrc}
                            alt={es ? 'Ilustración del flujo Human-in-the-Loop: la IA detecta y propone, el profesional revisa y aprueba antes de enviar' : 'Illustration of the Human-in-the-Loop flow: the AI detects and proposes, the professional reviews and approves before anything is sent'}
                            loading="eager"
                            decoding="async"
                            fetchPriority="high"
                            onError={() => {
                                if (imgSrc !== cloudinaryMedia.ecosystem.emotionalAiInterfacePrimary) {
                                    setImgSrc(cloudinaryMedia.ecosystem.emotionalAiInterfacePrimary);
                                }
                            }}
                            className="w-full h-full object-cover"
                        />
                    </div>
                </figure>
                <div className="space-y-4 mb-12">
                    {steps.map(([t,b]) => (
                        <div key={t} className="p-5 rounded-2xl bg-[#f4f7fb] border border-[#e5eaf0]">
                            <h2 className="font-bold text-[#1d4c73] mb-1">{t}</h2>
                            <p className="text-[#1d4c73]/75">{b}</p>
                        </div>
                    ))}
                </div>
                <h2 className="text-2xl font-bold text-[#1d4c73] mb-3">{es ? 'Salvaguardas' : 'Safeguards'}</h2>
                <p className="text-[#1d4c73]/80 leading-relaxed mb-8">{es ? 'Umbrales de riesgo, escalado urgente, registro de auditoría, anonimización por Case ID y derecho a no actuar documentando el motivo.' : 'Risk thresholds, urgent escalation, an audit record, anonymisation by Case ID, and the right not to act while documenting why.'}</p>
                <h2 className="text-2xl font-bold text-[#1d4c73] mb-3">{es ? 'Lo que la IA nunca hace' : 'What the AI never does'}</h2>
                <p className="text-[#1d4c73]/80 leading-relaxed mb-8">{es ? 'No diagnostica, no sanciona y no contacta directamente con familias o escuelas sin aprobación humana.' : 'It does not diagnose, does not sanction, and never contacts families or schools directly without human approval.'}</p>
                <p className="text-sm text-[#1d4c73]/60">{es ? 'Estado: prototipo listo para demo guiada y piloto; las cifras mostradas en esta web son estimaciones ilustrativas por validar.' : 'Status: prototype ready for guided demo and pilot; figures shown on this website are illustrative estimates to be validated.'}</p>
            </section>
        </div>
    );
};
export default HumanInTheLoopPage;
