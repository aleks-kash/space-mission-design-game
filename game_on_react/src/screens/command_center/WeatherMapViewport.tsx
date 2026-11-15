import React from 'react';
import { MapLayer, MapProbeTelemetry } from './types';
import { Language } from './i18n';

interface WeatherMapViewportProps {
  activeLayer: MapLayer;
  onSelectLayer: (layer: MapLayer) => void;
  telemetry: MapProbeTelemetry;
  isDark: boolean;
  language?: Language;
}

export const WeatherMapViewport: React.FC<WeatherMapViewportProps> = ({
  activeLayer,
  onSelectLayer,
  telemetry,
  isDark,
  language = 'en',
}) => {
  const isRu = language === 'ru';
  // Calculate base speed from telemetry
  const baseSpeed = parseFloat(telemetry.windSpeed) || 12.4;
  const stormSpeed = parseFloat(telemetry.windShear.replace(/[^0-9.]/g, '')) || 34;

  const calculateDuration = (speed: number) => {
    const clamped = Math.max(2, Math.min(60, speed));
    return `${(160 / clamped).toFixed(2)}s`;
  };

  const normalWindDuration = calculateDuration(baseSpeed);
  const fastWindDuration = calculateDuration(baseSpeed * 1.5);
  const stormWindDuration = calculateDuration(stormSpeed);
  const calmWindDuration = calculateDuration(4.8);

  return (
    <div
      className={`relative flex-1 w-full h-full rounded-2xl border overflow-hidden flex flex-col transition-colors shadow-2xl ${
        isDark ? 'bg-slate-900/95 border-slate-700/80' : 'bg-white border-slate-200'
      }`}
    >
      {/* Header with layer selector */}
      <header
        className={`h-14 border-b px-4 flex items-center justify-between shrink-0 z-20 transition-colors ${
          isDark ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50 border-slate-200'
        }`}
      >
        <div className="flex items-center gap-3">
          <span className="h-3 w-3 bg-cyan-400 rounded-xs" />
          <div>
            <h1 className="text-sm font-mono font-bold tracking-wider text-cyan-500 uppercase">
              {isRu ? 'Метеослужба и зондирование // Сектор Аврора-7' : 'Meteorology & Sounding Radar // Sector Aurora-7'}
            </h1>
            <p className="text-[11px] text-slate-400 font-mono">
              {isRu ? 'ДИСТАНЦИОННОЕ СПЕКТРАЛЬНОЕ ЗОНДИРОВАНИЕ ПЛОТНОСТИ ЛЬДА И ИОНОВ' : 'REMOTE MULTI-SPECTRAL SOUNDING OF ICE DENSITY & ATMOSPHERIC IONS'}
            </p>
          </div>
        </div>

        <div
          className={`flex items-center p-1 rounded-lg gap-1 font-mono text-xs border ${
            isDark ? 'bg-slate-900 border-slate-700/90' : 'bg-white border-slate-200 shadow-xs'
          }`}
        >
          <button
            onClick={() => onSelectLayer('isotopes')}
            className={`px-3 py-1.5 rounded font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
              activeLayer === 'isotopes'
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
              <path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2" />
              <path d="M9.6 4.6A2 2 0 1 1 11 8H2" />
              <path d="M12.6 19.4A2 2 0 1 0 14 16H2" />
            </svg>
            <span>{isRu ? 'Концентрация изотопов' : 'Isotope Concentration'}</span>
          </button>

          <button
            onClick={() => onSelectLayer('spectrum')}
            className={`px-3 py-1.5 rounded font-medium flex items-center gap-1.5 transition-all cursor-pointer ${
              activeLayer === 'spectrum'
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <svg className="w-3.5 h-3.5 text-amber-400" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
              <path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z" />
            </svg>
            <span>{isRu ? 'Спектр отражения' : 'Reflectance Spectrum'}</span>
          </button>

          <button
            onClick={() => onSelectLayer('ions')}
            className={`px-3 py-1.5 rounded font-medium flex items-center gap-1.5 transition-all cursor-pointer ${
              activeLayer === 'ions'
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <svg className="w-3.5 h-3.5 text-purple-400" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 6v6l4 2" />
            </svg>
            <span>{isRu ? 'Ионная плотность' : 'Ion Density'}</span>
          </button>
        </div>
      </header>

      {/* Map Interactive Canvas */}
      <div
        className={`relative flex-1 w-full h-full overflow-hidden transition-colors ${
          isDark ? 'bg-[#070e1c]' : 'bg-[#e2e8f0]/40'
        }`}
      >
        {/* Grid and Topography SVG */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          preserveAspectRatio="none"
          viewBox="0 0 1000 600"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g stroke={isDark ? '#1a2538' : '#cbd5e1'} strokeDasharray="3 6" strokeWidth="1">
            <line x1="20%" x2="20%" y1="0" y2="100%" />
            <line x1="40%" x2="40%" y1="0" y2="100%" />
            <line x1="60%" x2="60%" y1="0" y2="100%" />
            <line x1="80%" x2="80%" y1="0" y2="100%" />
            <line x1="0" x2="100%" y1="30%" y2="30%" />
            <line x1="0" x2="100%" y1="65%" y2="65%" />
          </g>

          <g fill="none" opacity="0.6" stroke={isDark ? '#2a3850' : '#94a3b8'} strokeWidth="1.5">
            <ellipse cx="280" cy="220" rx="140" ry="90" />
            <ellipse cx="280" cy="220" rx="90" ry="55" stroke="#38bdf8" strokeOpacity="0.4" />
            <ellipse cx="280" cy="220" fill="#0369a1" fillOpacity="0.12" rx="45" ry="25" stroke="#38bdf8" />
            <path d="M 40,490 Q 230,430 380,510 T 720,460 T 1000,520" stroke={isDark ? '#334155' : '#94a3b8'} strokeWidth="2" />
            <path d="M 460,120 Q 580,210 730,160 T 960,210" stroke="#0ea5e9" strokeOpacity="0.35" strokeWidth="1.8" />
          </g>

          <polygon
            fill="#0284c7"
            fillOpacity="0.08"
            points="500,160 770,130 900,280 750,340 530,290"
            stroke="#38bdf8"
            strokeDasharray="4 4"
            strokeWidth="1.2"
          />

          {/* Landing site marker */}
          <g transform="translate(340, 250)">
            <circle cx="0" cy="0" fill="#22c55e" opacity="0.35" r="18" className="animate-ping" />
            <circle cx="0" cy="0" fill="#22c55e" r="7" />
          </g>

          {/* Hazard storm marker */}
          <g transform="translate(800, 290)">
            <circle cx="0" cy="0" fill="#ef4444" opacity="0.3" r="22" className="animate-ping" />
            <circle cx="0" cy="0" fill="#ef4444" r="7" />
          </g>
        </svg>

        {/* Layer 1: Wind Streams (Isotopes) */}
        {activeLayer === 'isotopes' && (
          <div className="absolute inset-0 w-full h-full pointer-events-none">
            <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 1000 600" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="streamGrad" x1="0%" x2="100%" y1="0%" y2="0%">
                  <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.2" />
                  <stop offset="60%" stopColor="#38bdf8" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#67e8f9" stopOpacity="0.3" />
                </linearGradient>
                <linearGradient id="stormGrad" x1="0%" x2="100%" y1="0%" y2="100%">
                  <stop offset="0%" stopColor="#f87171" stopOpacity="0.2" />
                  <stop offset="60%" stopColor="#ef4444" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#fbbf24" stopOpacity="0.3" />
                </linearGradient>
              </defs>
              <g fill="none">
                <path
                  d="M -20,130 Q 180,100 360,180 T 740,160 T 1050,130"
                  stroke="url(#streamGrad)"
                  strokeDasharray="10 14"
                  strokeLinecap="round"
                  strokeWidth="3"
                  className="wind-stream-flow-24"
                  style={{ '--wind-duration': calmWindDuration } as React.CSSProperties}
                />
                <path
                  d="M -10,190 Q 220,160 420,250 T 800,220 T 1050,230"
                  stroke="url(#streamGrad)"
                  strokeDasharray="8 12"
                  strokeLinecap="round"
                  strokeWidth="2.5"
                  className="wind-stream-flow-20"
                  style={{ '--wind-duration': normalWindDuration } as React.CSSProperties}
                />
                <path
                  d="M 20,370 Q 300,320 500,400 T 900,350 T 1050,380"
                  stroke="url(#streamGrad)"
                  strokeDasharray="12 16"
                  strokeLinecap="round"
                  strokeWidth="2"
                  className="wind-stream-flow-28"
                  style={{ '--wind-duration': fastWindDuration } as React.CSSProperties}
                />
                <path
                  d="M 640,190 C 840,170 940,310 820,340 C 720,360 700,270 800,250"
                  stroke="url(#stormGrad)"
                  strokeDasharray="8 10"
                  strokeLinecap="round"
                  strokeWidth="3.5"
                  className="wind-stream-flow-18"
                  style={{ '--wind-duration': stormWindDuration } as React.CSSProperties}
                />
              </g>
            </svg>
          </div>
        )}

        {/* Layer 2: Reflection Spectrum */}
        {activeLayer === 'spectrum' && (
          <div className="absolute inset-0 w-full h-full pointer-events-none">
            <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 1000 600" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <radialGradient cx="28%" cy="38%" id="coldSpot" r="35%">
                  <stop offset="0%" stopColor="#0284c7" stopOpacity="0.45" />
                  <stop offset="70%" stopColor="#1e3a8a" stopOpacity="0.15" />
                  <stop offset="100%" stopColor="#0f172a" stopOpacity="0.5" />
                </radialGradient>
                <radialGradient cx="78%" cy="50%" id="warmSpot" r="32%">
                  <stop offset="0%" stopColor="#f97316" stopOpacity="0.4" />
                  <stop offset="60%" stopColor="#eab308" stopOpacity="0.15" />
                  <stop offset="100%" stopColor="#0f172a" stopOpacity="0.5" />
                </radialGradient>
              </defs>
              <rect fill="url(#coldSpot)" height="100%" width="100%" />
              <rect fill="url(#warmSpot)" height="100%" width="100%" />
              <g fill="none" fontFamily="monospace" fontSize="11" fontWeight="bold">
                <path d="M 80,210 Q 250,120 420,210 T 480,350" stroke="#38bdf8" strokeDasharray="5 3" strokeWidth="2" />
                <text fill="#38bdf8" x="220" y="160">{isRu ? '-70°C [КРИО-ПЛАТО]' : '-70°C [CRYO-PLATEAU]'}</text>
                <path d="M 520,140 Q 660,210 720,320 T 890,370" stroke="#facc15" strokeDasharray="5 3" strokeWidth="2" />
                <text fill="#facc15" x="650" y="240">-35°C</text>
                <ellipse cx="800" cy="270" rx="90" ry="55" stroke="#f97316" strokeWidth="2" />
                <text fill="#fb923c" x="770" y="300">{isRu ? '-18°C [ТЕПЛОВОЙ ВСПЛЕСК]' : '-18°C [THERMAL ANOMALY]'}</text>
              </g>
            </svg>
          </div>
        )}

        {/* Layer 3: Ion Density */}
        {activeLayer === 'ions' && (
          <div className="absolute inset-0 w-full h-full pointer-events-none">
            <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 1000 600" xmlns="http://www.w3.org/2000/svg">
              <g fill="none" fontFamily="monospace">
                <g stroke="#ec4899" strokeOpacity="0.8" strokeWidth="1.5">
                  <ellipse cx="800" cy="270" rx="130" ry="85" strokeDasharray="4 3" />
                  <ellipse cx="800" cy="270" rx="95" ry="60" />
                  <ellipse cx="800" cy="270" rx="60" ry="40" strokeWidth="2" />
                </g>
                <circle cx="800" cy="270" fill="#ec4899" fillOpacity="0.25" r="16" />
                <text fill="#f43f5e" fontSize="13" fontWeight="bold" textAnchor="middle" x="800" y="275">{isRu ? 'Н' : 'L'}</text>
                <text fill="#f472b6" fontSize="10" x="845" y="240">{isRu ? '88.6 кПа' : '88.6 kPa'}</text>

                <g stroke="#a855f7" strokeOpacity="0.8" strokeWidth="1.5">
                  <ellipse cx="280" cy="200" rx="140" ry="90" />
                  <ellipse cx="280" cy="200" rx="95" ry="60" strokeDasharray="5 3" />
                </g>
                <circle cx="280" cy="200" fill="#a855f7" fillOpacity="0.25" r="16" />
                <text fill="#c084fc" fontSize="13" fontWeight="bold" textAnchor="middle" x="280" y="205">{isRu ? 'В' : 'H'}</text>
                <text fill="#c084fc" fontSize="10" x="335" y="170">{isRu ? '104.1 кПа' : '104.1 kPa'}</text>
              </g>
            </svg>
          </div>
        )}

        {/* Sector C-2: Safe Landing */}
        <div
          className={`absolute left-32 md:left-64 top-40 rounded px-2.5 py-1.5 shadow-lg backdrop-blur border transition-all ${
            isDark ? 'bg-slate-900/90 border-emerald-500/80 text-slate-200' : 'bg-white/95 border-emerald-500 text-slate-800'
          }`}
        >
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span className="font-mono text-xs font-bold text-emerald-500">
              {isRu ? 'СЕКТОР C-2 [ЗОНА ПОСАДКИ]' : 'SECTOR C-2 [LANDING ZONE]'}
            </span>
          </div>
          <p className="text-[10px] text-slate-400 font-mono mt-0.5">
            {isRu ? 'Ветер: 4.8 м/с • Турбулентность: НИЗКАЯ' : 'Wind: 4.8 m/s • Turbulence: LOW'}
          </p>
        </div>

        {/* Sector A-1: Hazard */}
        <div
          className={`absolute right-20 md:right-48 top-52 rounded px-2.5 py-1.5 shadow-lg backdrop-blur border transition-all ${
            isDark ? 'bg-slate-900/90 border-red-500/80 text-slate-200' : 'bg-white/95 border-red-500 text-slate-800'
          }`}
        >
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
            <span className="font-mono text-xs font-bold text-red-500">
              {isRu ? 'СЕКТОР A-1 [ОПАСНОСТЬ]' : 'SECTOR A-1 [HAZARD]'}
            </span>
          </div>
          <p className="text-[10px] text-slate-400 font-mono mt-0.5">
            {isRu ? 'Ветровой сдвиг: 34 м/с • Грозовой фронт' : 'Wind Shear: 34 m/s • Squall Front'}
          </p>
        </div>

        {/* Ice Subsurface Target */}
        <div
          className={`hidden md:block absolute right-72 top-16 rounded px-2.5 py-1 font-mono text-[11px] border backdrop-blur ${
            isDark ? 'bg-blue-950/85 border-cyan-400/70 text-cyan-200' : 'bg-blue-50 border-cyan-500 text-blue-900 shadow-sm'
          }`}
        >
          <div className="flex items-center gap-1 font-bold">
            <span>{isRu ? '🎯 ЦЕЛЬ: ПОДПОВЕРХНОСТНЫЙ ЛЕД' : '🎯 TARGET: SUBSURFACE ICE'}</span>
          </div>
          <span className="text-[9px] text-slate-400 block">
            {isRu ? 'Глубина залегания: ~3.8 м • Чистота 94%' : 'Deposition Depth: ~3.8 m • Purity 94%'}
          </span>
        </div>

        {/* Dynamic Telemetry Box (Top Right) */}
        <div
          className={`absolute top-4 right-4 rounded-xl p-3 font-mono text-xs shadow-xl w-60 border backdrop-blur z-20 ${
            isDark ? 'bg-slate-950/85 border-slate-700/80 text-slate-300' : 'bg-white/95 border-slate-300 text-slate-800'
          }`}
        >
          <div
            className={`text-[11px] font-bold pb-1.5 mb-2 flex justify-between items-center border-b ${
              isDark ? 'text-cyan-400 border-slate-800' : 'text-blue-600 border-slate-200'
            }`}
          >
            <span>{isRu ? 'ПОКАЗАТЕЛИ ЗОНДА' : 'PROBE TELEMETRY'}</span>
            <span className="text-emerald-500 text-[10px] px-1 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30 font-bold">
              {isRu ? 'АКТИВЕН' : 'ONLINE'}
            </span>
          </div>
          <div className="space-y-1.5">
            <div className="flex justify-between">
              <span className="text-slate-400">{isRu ? 'Скорость ветра:' : 'Wind Velocity:'}</span>
              <span className="font-semibold">{telemetry.windSpeed}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">{isRu ? 'Турбулентность:' : 'Turbulence:'}</span>
              <span className="text-emerald-500 font-semibold">{telemetry.turbulence}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">{isRu ? 'Ветровой сдвиг:' : 'Wind Shear:'}</span>
              <span className="text-amber-500 font-semibold">{telemetry.windShear}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">{isRu ? 'Плотность ионов:' : 'Ion Density:'}</span>
              <span className="text-purple-400 font-semibold">{telemetry.ionDensity}</span>
            </div>
          </div>
        </div>

        {/* Legend Scale (Bottom Left) */}
        <div
          className={`absolute bottom-4 left-4 rounded-lg p-2.5 font-mono text-[11px] shadow-lg backdrop-blur z-20 border ${
            isDark ? 'bg-slate-950/85 border-slate-700/80 text-slate-300' : 'bg-white/95 border-slate-300 text-slate-700'
          }`}
        >
          <span className="text-slate-400 block mb-1 text-[10px] uppercase font-bold tracking-wider">
            {isRu ? 'ГРАДИЕНТ ВОЗДУШНЫХ ПОТОКОВ' : 'AIRFLOW GRADIENT'}
          </span>
          <div className="flex items-center gap-2">
            <span className="text-cyan-500 font-bold">{isRu ? '0 м/с' : '0 m/s'}</span>
            <div className="w-28 h-2 rounded bg-gradient-to-r from-blue-600 via-cyan-400 to-amber-500" />
            <span className="text-amber-500 font-bold">{isRu ? '40 м/с' : '40 m/s'}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
