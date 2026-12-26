import React, { useEffect, useState } from 'react';
import { Cookie, Settings2, ShieldCheck, X } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const CONSENT_STORAGE_KEY = 'animikind_cookie_consent_v1';
const OPEN_SETTINGS_EVENT = 'animikind:open-cookie-settings';

const GTM_ID = 'GTM-KV69V3QS';
const GA4_ID = 'G-GZYXQ7E212';
const METRICOOL_PIXEL_URL = 'https://tracker.metricool.com/c3po.jpg?hash=cb0ea0169a9f8b0126a612c8625b2348';

interface ConsentPreferences {
    essential: true;
    analytics: boolean;
    updatedAt: string;
}

declare global {
    interface Window {
        dataLayer?: Record<string, unknown>[];
        gtag?: (...args: unknown[]) => void;
        __animikindAnalyticsLoaded?: boolean;
    }
}

export const openCookieSettings = () => {
    window.dispatchEvent(new CustomEvent(OPEN_SETTINGS_EVENT));
};

function readStoredConsent(): ConsentPreferences | null {
    try {
        const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        if (typeof parsed?.analytics === 'boolean') {
            return {
                essential: true,
                analytics: parsed.analytics,
                updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : new Date().toISOString(),
            };
        }
    } catch {
        // Ignore storage read errors
    }
    return null;
}

function saveStoredConsent(analytics: boolean): ConsentPreferences {
    const prefs: ConsentPreferences = {
        essential: true,
        analytics,
        updatedAt: new Date().toISOString(),
    };
    try {
        window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(prefs));
    } catch {
        // Ignore storage write errors
    }
    return prefs;
}

function loadOptionalAnalytics() {
    if (typeof window === 'undefined' || window.__animikindAnalyticsLoaded) return;
    window.__animikindAnalyticsLoaded = true;

    // Google Tag Manager
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
    const gtmScript = document.createElement('script');
    gtmScript.async = true;
    gtmScript.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
    document.head.appendChild(gtmScript);

    // Google Analytics 4 (gtag.js)
    const gaScript = document.createElement('script');
    gaScript.async = true;
    gaScript.src = `https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`;
    document.head.appendChild(gaScript);

    window.gtag = function gtag(...args: unknown[]) {
        window.dataLayer?.push(args as unknown as Record<string, unknown>);
    };
    window.gtag('js', new Date());
    window.gtag('config', GA4_ID, { anonymize_ip: true });

    // Metricool analytics pixel
    const pixel = new Image();
    pixel.src = METRICOOL_PIXEL_URL;
    pixel.alt = '';
    pixel.style.display = 'none';
    document.body.appendChild(pixel);
}

const CookieConsentBanner: React.FC = () => {
    const { lang } = useLanguage();
    const es = lang === 'es';

    const [visible, setVisible] = useState(false);
    const [showPreferences, setShowPreferences] = useState(false);
    const [analyticsEnabled, setAnalyticsEnabled] = useState(false);

    useEffect(() => {
        const stored = readStoredConsent();
        if (!stored) {
            setVisible(true);
            setAnalyticsEnabled(false);
        } else {
            setAnalyticsEnabled(stored.analytics);
            if (stored.analytics) {
                loadOptionalAnalytics();
            }
        }

        const handleOpenSettings = () => {
            const latest = readStoredConsent();
            setAnalyticsEnabled(latest ? latest.analytics : false);
            setShowPreferences(true);
            setVisible(true);
        };

        window.addEventListener(OPEN_SETTINGS_EVENT, handleOpenSettings);
        return () => window.removeEventListener(OPEN_SETTINGS_EVENT, handleOpenSettings);
    }, []);

    const handleAcceptAll = () => {
        saveStoredConsent(true);
        setAnalyticsEnabled(true);
        loadOptionalAnalytics();
        setVisible(false);
        setShowPreferences(false);
    };

    const handleRejectNonEssential = () => {
        saveStoredConsent(false);
        setAnalyticsEnabled(false);
        setVisible(false);
        setShowPreferences(false);
    };

    const handleSavePreferences = () => {
        saveStoredConsent(analyticsEnabled);
        if (analyticsEnabled) {
            loadOptionalAnalytics();
        }
        setVisible(false);
        setShowPreferences(false);
    };

    if (!visible) return null;

    return (
        <div
            role="dialog"
            aria-modal="false"
            aria-label={es ? 'Preferencias de cookies' : 'Cookie preferences'}
            className="fixed bottom-4 left-4 right-4 z-50 max-w-4xl mx-auto"
        >
            <div className="bg-white rounded-2xl border-2 border-[#1d4c73]/15 shadow-2xl overflow-hidden">
                <div className="p-5 sm:p-6">
                    <div className="flex items-start justify-between gap-4">
                        <div className="flex items-start gap-3">
                            <div className="w-10 h-10 rounded-xl bg-[#0dc383]/12 border border-[#0dc383]/30 flex items-center justify-center shrink-0 mt-0.5">
                                <Cookie className="w-5 h-5 text-[#0dc383]" aria-hidden="true" />
                            </div>
                            <div>
                                <h2 className="text-base font-extrabold text-[#1e2c29]">
                                    {es ? 'Usamos cookies' : 'We use cookies'}
                                </h2>
                                <p className="mt-1 text-xs sm:text-sm text-[#1d4c73]/80 leading-relaxed">
                                    {es ? (
                                        <>
                                            Utilizamos cookies y almacenamiento local estrictamente necesarios para que esta web funcione (como recordar tu idioma y tu elección de cookies). Solo con tu consentimiento activaremos cookies analíticas opcionales (Google Analytics, Google Tag Manager y Metricool) para entender cómo se visita el sitio. Puedes consultar nuestra{' '}
                                            <a
                                                href="/Legal/cookie-policy.html"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="font-bold text-[#1d4c73] underline decoration-[#0dc383] underline-offset-2 hover:text-[#0dc383]"
                                            >
                                                Política de Cookies
                                            </a>{' '}
                                            y{' '}
                                            <a
                                                href="/Legal/privacy-policy.html"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="font-bold text-[#1d4c73] underline decoration-[#0dc383] underline-offset-2 hover:text-[#0dc383]"
                                            >
                                                Política de Privacidad
                                            </a>
                                            .
                                        </>
                                    ) : (
                                        <>
                                            We use strictly necessary cookies and local storage so this website works properly (such as remembering your language and cookie choice). Only with your consent will we enable optional analytics cookies (Google Analytics, Google Tag Manager, and Metricool) to understand how visitors use the site. Read our{' '}
                                            <a
                                                href="/Legal/cookie-policy.html"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="font-bold text-[#1d4c73] underline decoration-[#0dc383] underline-offset-2 hover:text-[#0dc383]"
                                            >
                                                Cookie Policy
                                            </a>{' '}
                                            and{' '}
                                            <a
                                                href="/Legal/privacy-policy.html"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="font-bold text-[#1d4c73] underline decoration-[#0dc383] underline-offset-2 hover:text-[#0dc383]"
                                            >
                                                Privacy Policy
                                            </a>
                                            .
                                        </>
                                    )}
                                </p>
                            </div>
                        </div>

                        {readStoredConsent() && (
                            <button
                                type="button"
                                onClick={() => {
                                    setVisible(false);
                                    setShowPreferences(false);
                                }}
                                aria-label={es ? 'Cerrar aviso de cookies' : 'Close cookie banner'}
                                className="p-1.5 rounded-lg text-[#1d4c73]/50 hover:text-[#1d4c73] hover:bg-[#f4f7fb] transition-colors shrink-0"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        )}
                    </div>

                    {showPreferences && (
                        <div className="mt-4 pt-4 border-t border-[#e5eaf0] space-y-3">
                            <div className="flex items-start justify-between gap-4 p-3.5 rounded-xl bg-[#f4f7fb] border border-[#e5eaf0]">
                                <div>
                                    <div className="flex items-center gap-2">
                                        <ShieldCheck className="w-4 h-4 text-[#0dc383]" aria-hidden="true" />
                                        <p className="text-sm font-bold text-[#1e2c29]">
                                            {es ? 'Estrictamente necesarias' : 'Strictly necessary'}
                                        </p>
                                    </div>
                                    <p className="mt-1 text-xs text-[#1d4c73]/75 leading-relaxed">
                                        {es
                                            ? 'Necesarias para la seguridad del sitio, el idioma seleccionado y guardar tu preferencia de cookies. Siempre activas.'
                                            : 'Required for site security, language selection, and remembering your cookie choice. Always active.'}
                                    </p>
                                </div>
                                <span className="px-2.5 py-1 rounded-full bg-[#0dc383]/15 text-[#065f46] text-[11px] font-bold shrink-0">
                                    {es ? 'Siempre activas' : 'Always active'}
                                </span>
                            </div>

                            <label className="flex items-start justify-between gap-4 p-3.5 rounded-xl bg-[#f4f7fb] border border-[#e5eaf0] cursor-pointer">
                                <div>
                                    <p className="text-sm font-bold text-[#1e2c29]">
                                        {es ? 'Analítica opcional' : 'Optional analytics'}
                                    </p>
                                    <p className="mt-1 text-xs text-[#1d4c73]/75 leading-relaxed">
                                        {es
                                            ? 'Google Analytics 4, Google Tag Manager y Metricool para medir visitas agregadas y mejorar el sitio. Desactivadas por defecto hasta que aceptes.'
                                            : 'Google Analytics 4, Google Tag Manager, and Metricool to measure aggregate site traffic and improve the website. Disabled by default until you opt in.'}
                                    </p>
                                </div>
                                <input
                                    type="checkbox"
                                    checked={analyticsEnabled}
                                    onChange={(e) => setAnalyticsEnabled(e.target.checked)}
                                    className="mt-1 h-5 w-5 rounded border-[#c8d7e2] text-[#0dc383] focus:ring-[#0dc383] shrink-0"
                                />
                            </label>
                        </div>
                    )}

                    <div className="mt-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-2.5">
                        {!showPreferences ? (
                            <button
                                type="button"
                                onClick={() => setShowPreferences(true)}
                                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#1d4c73]/20 text-[#1d4c73] text-xs sm:text-sm font-bold hover:bg-[#f4f7fb] transition-colors"
                            >
                                <Settings2 className="w-4 h-4" aria-hidden="true" />
                                {es ? 'Configurar' : 'Manage preferences'}
                            </button>
                        ) : (
                            <button
                                type="button"
                                onClick={handleSavePreferences}
                                className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl border border-[#1d4c73] text-[#1d4c73] text-xs sm:text-sm font-bold hover:bg-[#1d4c73] hover:text-white transition-colors"
                            >
                                {es ? 'Guardar preferencias' : 'Save preferences'}
                            </button>
                        )}
                        <button
                            type="button"
                            onClick={handleRejectNonEssential}
                            className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-[#eef3f7] text-[#1d4c73] text-xs sm:text-sm font-bold hover:bg-[#dce6ee] transition-colors"
                        >
                            {es ? 'Rechazar opcionales' : 'Reject non-essential'}
                        </button>
                        <button
                            type="button"
                            onClick={handleAcceptAll}
                            className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-[#0dc383] text-white text-xs sm:text-sm font-bold hover:bg-[#0bb075] shadow-md shadow-[#0dc383]/20 transition-all"
                        >
                            {es ? 'Aceptar todas' : 'Accept all'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CookieConsentBanner;

