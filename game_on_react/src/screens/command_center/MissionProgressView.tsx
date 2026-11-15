import React from 'react';
import { CrewRole, CrewTaskState, EquipmentSpec } from './types';
import { Language, translations } from './i18n';

interface MissionProgressViewProps {
  isDark: boolean;
  acceptedMissionTitle: string | null;
  onGoToSelectMission: () => void;
  acceptedPayload: EquipmentSpec | null;
  acceptedSatellite: EquipmentSpec | null;
  acceptedRocket: EquipmentSpec | null;
  crewTasks: Record<CrewRole, CrewTaskState>;
  onOpenSciMenu: () => void;
  onGoToAlerts: () => void;
  hasPendingReportForCategory: (cat: 'payload' | 'satellite' | 'rocket') => boolean;
  language?: Language;
}

export const MissionProgressView: React.FC<MissionProgressViewProps> = ({
  isDark,
  acceptedMissionTitle,
  onGoToSelectMission,
  acceptedPayload,
  acceptedSatellite,
  acceptedRocket,
  crewTasks,
  onOpenSciMenu,
  onGoToAlerts,
  hasPendingReportForCategory,
  language = 'en',
}) => {
  const t = translations[language];

  // Состояние 1: Миссия не выбрана
  if (!acceptedMissionTitle) {
    return (
      <div
        className={`relative flex-1 w-full h-full rounded-2xl border overflow-hidden flex flex-col transition-colors shadow-2xl ${
          isDark ? 'bg-slate-900/95 border-slate-700/80 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
        }`}
      >
        <header
          style={{
            paddingTop: '20px',
            paddingBottom: '20px',
            paddingLeft: '32px',
            paddingRight: '32px',
          }}
          className={`border-b flex items-center justify-between shrink-0 z-20 ${
            isDark ? 'bg-slate-950/80 border-slate-800' : 'bg-slate-50 border-slate-200'
          }`}
        >
          <div className="flex items-center" style={{ gap: '16px' }}>
            <span
              style={{
                width: '14px',
                height: '14px',
                borderRadius: '50%',
                backgroundColor: '#94a3b8',
                display: 'inline-block',
                flexShrink: 0,
              }}
            />
            <h1
              style={{ fontSize: '18px', letterSpacing: '0.05em', lineHeight: 1.2 }}
              className="font-mono font-bold text-slate-400 uppercase"
            >
              {t.missionProgressHeader}
            </h1>
          </div>
        </header>

        <div
          style={{ padding: '40px' }}
          className="flex-1 flex flex-col items-center justify-center text-center"
        >
          <div
            style={{
              width: '84px',
              height: '84px',
              borderRadius: '24px',
              marginBottom: '24px',
            }}
            className={`flex items-center justify-center border-2 border-dashed ${
              isDark ? 'border-slate-700 bg-slate-950/60 text-slate-500' : 'border-slate-300 bg-slate-100 text-slate-400'
            }`}
          >
            <svg style={{ width: '40px', height: '40px' }} fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
              <polygon points="12 2 2 7 12 12 22 7 12 12" />
              <polyline points="2 17 12 22 22 17" />
              <polyline points="2 12 12 17 22 12" />
            </svg>
          </div>

          <h2
            style={{ fontSize: '26px', fontWeight: 800, marginBottom: '12px' }}
            className={`font-sans tracking-wide ${isDark ? 'text-slate-200' : 'text-slate-800'}`}
          >
            {t.emptyMissionTitle}
          </h2>
          <p
            style={{ fontSize: '16px', maxWidth: '480px', lineHeight: 1.6, marginBottom: '28px' }}
            className="text-slate-400 font-sans"
          >
            {t.emptyMissionDesc}
          </p>

          <button
            type="button"
            onClick={onGoToSelectMission}
            style={{
              padding: '14px 32px',
              borderRadius: '12px',
              fontSize: '15px',
            }}
            className="font-mono font-bold tracking-wider bg-cyan-500 hover:bg-cyan-400 text-slate-950 transition-all cursor-pointer shadow-lg shadow-cyan-500/25 active:scale-95"
          >
            {t.goToSelectMissionBtn}
          </button>
        </div>
      </div>
    );
  }

  // Подсчет прогресса (0/3, 1/3, 2/3, 3/3)
  const completedCount =
    (acceptedPayload ? 1 : 0) + (acceptedSatellite ? 1 : 0) + (acceptedRocket ? 1 : 0);
  const progressPercent = Math.round((completedCount / 3) * 100);

  const totalMassKg = +(
    (acceptedPayload?.massKg || 0) + (acceptedSatellite?.massKg || 0)
  ).toFixed(1);

  return (
    <div
      className={`relative flex-1 w-full h-full rounded-2xl border overflow-hidden flex flex-col transition-colors shadow-2xl ${
        isDark ? 'bg-slate-900/95 border-slate-700/80 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
      }`}
    >
      {/* Шапка экрана прогресса */}
      <header
        style={{
          paddingTop: '20px',
          paddingBottom: '20px',
          paddingLeft: '32px',
          paddingRight: '32px',
        }}
        className={`border-b flex flex-wrap items-center justify-between gap-4 shrink-0 z-20 ${
          isDark ? 'bg-slate-950/80 border-slate-800' : 'bg-slate-50 border-slate-200'
        }`}
      >
        <div className="flex items-center" style={{ gap: '16px' }}>
          <span
            style={{
              width: '14px',
              height: '14px',
              borderRadius: '50%',
              backgroundColor: completedCount === 3 ? '#10b981' : '#22d3ee',
              boxShadow: '0 0 12px rgba(34, 211, 238, 0.8)',
              display: 'inline-block',
              flexShrink: 0,
            }}
          />
          <div>
            <h1
              style={{ fontSize: '18px', letterSpacing: '0.05em', lineHeight: 1.2 }}
              className="font-mono font-bold text-cyan-400 uppercase"
            >
              {t.missionProgressHeader} // {acceptedMissionTitle}
            </h1>
          </div>
        </div>

        <div className="flex items-center font-mono" style={{ gap: '12px' }}>
          <span className="text-xs text-slate-400">{t.progressReadinessLabel}</span>
          <span
            style={{
              paddingLeft: '14px',
              paddingRight: '14px',
              paddingTop: '5px',
              paddingBottom: '5px',
              fontSize: '14px',
              borderRadius: '8px',
            }}
            className={`font-bold border ${
              completedCount === 3
                ? 'bg-emerald-950/80 text-emerald-300 border-emerald-500/60'
                : 'bg-cyan-950/60 text-cyan-300 border-cyan-500/50'
            }`}
          >
            {progressPercent}% ({completedCount} / 3)
          </span>
        </div>
      </header>

      {/* Основная область со сводкой и 3 этапами */}
      <div
        style={{
          paddingTop: '28px',
          paddingBottom: '28px',
          paddingLeft: '36px',
          paddingRight: '36px',
          gap: '22px',
        }}
        className="flex-1 overflow-y-auto flex flex-col justify-between"
      >
        <div className="flex flex-col w-full max-w-5xl" style={{ gap: '18px' }}>
          {/* Верхняя карточка сводки миссии */}
          <div
            style={{
              padding: '22px 28px',
              borderRadius: '16px',
              gap: '18px',
            }}
            className={`border flex flex-col md:flex-row items-start md:items-center justify-between ${
              isDark ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'
            }`}
          >
            <div className="flex-1">
              <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-widest block mb-1">
                {t.currentProgramLabel}
              </span>
              <h2 style={{ fontSize: '22px', fontWeight: 700 }} className="font-sans mb-1">
                {acceptedMissionTitle}
              </h2>
              <p style={{ fontSize: '14px', lineHeight: 1.5 }} className="text-slate-400 font-sans max-w-2xl">
                {language === 'ru'
                  ? 'Последовательность разработки: 1) Ученый подбирает научный прибор → 2) Инженер строит спутниковую платформу → 3) Баллистик рассчитывает ракету-носитель.'
                  : 'Design sequence: 1) Scientist selects scientific instrument → 2) Flight Engineer designs spacecraft bus → 3) Navigator calculates launch vehicle & orbital staging.'}
              </p>
            </div>

            <div className="flex items-center gap-6 font-mono text-xs shrink-0">
              <div className="flex flex-col">
                <span className="text-slate-500">{t.targetOrbitLabel}</span>
                <span className="font-bold text-cyan-400 text-sm mt-0.5">
                  {acceptedRocket?.orbitSpec || '30°–35° LEO'}
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-slate-500">{t.vehicleMassLabel}</span>
                <span className="font-bold text-slate-200 text-sm mt-0.5">
                  {totalMassKg > 0 ? `${totalMassKg} ${t.massUnit}` : t.massNotDefined}
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-slate-500">{t.dataQualityLabel}</span>
                <span className="font-bold text-emerald-400 text-sm mt-0.5">
                  {acceptedPayload ? `${acceptedPayload.researchQuality}%` : '—'}
                </span>
              </div>
            </div>
          </div>

          {/* ШАГ 01: НАУЧНЫЙ ПРИБОР (УЧЕНЫЙ // SCI) */}
          <div
            style={{ padding: '24px 28px', borderRadius: '16px', gap: '20px' }}
            className={`border-2 transition-all flex flex-col md:flex-row items-start md:items-center justify-between ${
              acceptedPayload
                ? isDark
                  ? 'border-emerald-500/60 bg-emerald-950/15'
                  : 'border-emerald-500 bg-emerald-50/50'
                : isDark
                  ? 'border-slate-800 bg-slate-950/40'
                  : 'border-slate-200 bg-slate-50'
            }`}
          >
            <div className="flex-1" style={{ paddingRight: '16px' }}>
              <div className="flex items-center" style={{ gap: '10px', marginBottom: '8px' }}>
                <span
                  style={{ padding: '3px 8px', borderRadius: '6px', fontSize: '11px' }}
                  className="font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                >
                  {t.step01Title}
                </span>
                <span className="font-mono text-xs font-bold text-emerald-400 tracking-wider">
                  {t.step01Category}
                </span>
              </div>

              {acceptedPayload ? (
                <>
                  <h3 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '6px' }} className="font-sans text-emerald-300">
                    ✓ {acceptedPayload.name}
                  </h3>
                  <p style={{ fontSize: '14px', lineHeight: 1.5 }} className="font-sans text-slate-300 mb-3">
                    {acceptedPayload.summary}
                  </p>
                  <div className="flex flex-wrap gap-4 font-mono text-xs text-slate-300">
                    <span>{t.alertMassLabel} <strong className="text-white">{acceptedPayload.massKg} {t.massUnit}</strong></span>
                    <span>{t.alertVolumeLabel} <strong className="text-cyan-300">{acceptedPayload.volumeU}</strong></span>
                    <span>{t.alertPowerLabel} <strong className="text-amber-300">{acceptedPayload.powerW} {t.powerUnit}</strong></span>
                    <span>{t.alertQualityLabel} <strong className="text-emerald-400">{acceptedPayload.researchQuality}%</strong></span>
                  </div>
                </>
              ) : (
                <>
                  <h3 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '6px' }} className="font-sans">
                    {t.step01EmptyTitle}
                  </h3>
                  <p style={{ fontSize: '15px', lineHeight: 1.5 }} className="font-sans text-slate-400 max-w-2xl">
                    {t.step01EmptyDesc}
                  </p>
                </>
              )}
            </div>

            <div className="shrink-0 w-full md:w-auto flex flex-col items-end gap-2">
              {acceptedPayload ? (
                <span
                  style={{ padding: '6px 14px', borderRadius: '8px', fontSize: '12px' }}
                  className="font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                >
                  {t.completedBadge}
                </span>
              ) : crewTasks.sci.isWorking ? (
                <div
                  style={{ padding: '12px 20px', borderRadius: '10px' }}
                  className="flex items-center gap-3 bg-emerald-950/40 border border-emerald-500/50 text-emerald-300 font-mono text-xs font-bold"
                >
                  <div className="w-4 h-4 border-2 border-emerald-400 border-t-transparent rounded-full animate-spin" />
                  <span>
                    {language === 'ru'
                      ? `Расчет Ученого: ${crewTasks.sci.remainingSec} сек...`
                      : `Scientist computing: ${crewTasks.sci.remainingSec}s...`}
                  </span>
                </div>
              ) : hasPendingReportForCategory('payload') ? (
                <button
                  type="button"
                  onClick={onGoToAlerts}
                  style={{ padding: '12px 24px', borderRadius: '10px', fontSize: '13px' }}
                  className="font-mono font-bold bg-amber-500 hover:bg-amber-400 text-slate-950 cursor-pointer transition-all shadow-md"
                >
                  {t.openReportAlertsBtn}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onOpenSciMenu}
                  style={{ padding: '12px 24px', borderRadius: '10px', fontSize: '13px' }}
                  className="font-mono font-bold bg-emerald-600 hover:bg-emerald-500 text-white cursor-pointer transition-all shadow-md"
                >
                  {t.step01AssignBtn}
                </button>
              )}
            </div>
          </div>

          {/* ШАГ 02: СПУТНИКОВАЯ ПЛАТФОРМА (ИНЖЕНЕР // ENG) */}
          <div
            style={{ padding: '24px 28px', borderRadius: '16px', gap: '20px' }}
            className={`border-2 transition-all flex flex-col md:flex-row items-start md:items-center justify-between ${
              acceptedSatellite
                ? isDark
                  ? 'border-emerald-500/60 bg-emerald-950/15'
                  : 'border-emerald-500 bg-emerald-50/50'
                : !acceptedPayload
                  ? 'opacity-50 border-dashed border-slate-800 bg-slate-950/20'
                  : isDark
                    ? 'border-amber-500/50 bg-slate-950/50'
                    : 'border-amber-400 bg-amber-50/30'
            }`}
          >
            <div className="flex-1" style={{ paddingRight: '16px' }}>
              <div className="flex items-center" style={{ gap: '10px', marginBottom: '8px' }}>
                <span
                  style={{ padding: '3px 8px', borderRadius: '6px', fontSize: '11px' }}
                  className="font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40"
                >
                  {t.step02Title}
                </span>
                <span className="font-mono text-xs font-bold text-amber-400 tracking-wider">
                  {t.step02Category}
                </span>
              </div>

              {acceptedSatellite ? (
                <>
                  <h3 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '6px' }} className="font-sans text-emerald-300">
                    ✓ {acceptedSatellite.name}
                  </h3>
                  <p style={{ fontSize: '14px', lineHeight: 1.5 }} className="font-sans text-slate-300 mb-3">
                    {acceptedSatellite.summary}
                  </p>
                  <div className="flex flex-wrap gap-4 font-mono text-xs text-slate-300">
                    <span>{t.alertMassLabel} <strong className="text-white">{acceptedSatellite.massKg} {t.massUnit}</strong></span>
                    <span>{t.alertVolumeLabel} <strong className="text-cyan-300">{acceptedSatellite.volumeU}</strong></span>
                    <span>{t.alertPowerLabel} <strong className="text-amber-300">{acceptedSatellite.powerW} {t.powerUnit}</strong></span>
                  </div>
                </>
              ) : (
                <>
                  <h3 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '6px' }} className="font-sans">
                    {t.step02EmptyTitle}
                  </h3>
                  <p style={{ fontSize: '15px', lineHeight: 1.5 }} className="font-sans text-slate-400 max-w-2xl">
                    {!acceptedPayload ? t.step02EmptyDescWaiting : t.step02EmptyDescActive}
                  </p>
                </>
              )}
            </div>

            <div className="shrink-0 w-full md:w-auto flex flex-col items-end gap-2">
              {acceptedSatellite ? (
                <span
                  style={{ padding: '6px 14px', borderRadius: '8px', fontSize: '12px' }}
                  className="font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                >
                  {t.completedBadge}
                </span>
              ) : crewTasks.eng.isWorking ? (
                <div
                  style={{ padding: '12px 20px', borderRadius: '10px' }}
                  className="flex items-center gap-3 bg-amber-950/40 border border-amber-500/50 text-amber-300 font-mono text-xs font-bold"
                >
                  <div className="w-4 h-4 border-2 border-amber-400 border-t-transparent rounded-full animate-spin" />
                  <span>
                    {language === 'ru'
                      ? `Расчет Инженера: ${crewTasks.eng.remainingSec} сек...`
                      : `Engineer sizing bus: ${crewTasks.eng.remainingSec}s...`}
                  </span>
                </div>
              ) : hasPendingReportForCategory('satellite') ? (
                <button
                  type="button"
                  onClick={onGoToAlerts}
                  style={{ padding: '12px 24px', borderRadius: '10px', fontSize: '13px' }}
                  className="font-mono font-bold bg-amber-500 hover:bg-amber-400 text-slate-950 cursor-pointer transition-all shadow-md"
                >
                  {t.openReportAlertsBtn}
                </button>
              ) : (
                <span
                  style={{ padding: '6px 12px', borderRadius: '6px', fontSize: '11px' }}
                  className="font-mono text-slate-500 border border-slate-800"
                >
                  {t.step02WaitingStep1}
                </span>
              )}
            </div>
          </div>

          {/* ШАГ 03: РАКЕТА-НОСИТЕЛЬ (БАЛЛИСТИК // NAV) */}
          <div
            style={{ padding: '24px 28px', borderRadius: '16px', gap: '20px' }}
            className={`border-2 transition-all flex flex-col md:flex-row items-start md:items-center justify-between ${
              acceptedRocket
                ? isDark
                  ? 'border-emerald-500/60 bg-emerald-950/15'
                  : 'border-emerald-500 bg-emerald-50/50'
                : !acceptedSatellite
                  ? 'opacity-50 border-dashed border-slate-800 bg-slate-950/20'
                  : isDark
                    ? 'border-purple-500/50 bg-slate-950/50'
                    : 'border-purple-400 bg-purple-50/30'
            }`}
          >
            <div className="flex-1" style={{ paddingRight: '16px' }}>
              <div className="flex items-center" style={{ gap: '10px', marginBottom: '8px' }}>
                <span
                  style={{ padding: '3px 8px', borderRadius: '6px', fontSize: '11px' }}
                  className="font-mono font-bold bg-purple-500/20 text-purple-300 border border-purple-500/40"
                >
                  {t.step03Title}
                </span>
                <span className="font-mono text-xs font-bold text-purple-400 tracking-wider">
                  {t.step03Category}
                </span>
              </div>

              {acceptedRocket ? (
                <>
                  <h3 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '6px' }} className="font-sans text-emerald-300">
                    ✓ {acceptedRocket.name}
                  </h3>
                  <p style={{ fontSize: '14px', lineHeight: 1.5 }} className="font-sans text-slate-300 mb-3">
                    {acceptedRocket.summary}
                  </p>
                  <div className="flex flex-wrap gap-4 font-mono text-xs text-slate-300">
                    <span>{t.alertMassLabel} <strong className="text-white">{acceptedRocket.massKg} {t.massUnit}</strong></span>
                    <span>{t.targetOrbitLabel}: <strong className="text-cyan-300">{acceptedRocket.orbitSpec}</strong></span>
                  </div>
                </>
              ) : (
                <>
                  <h3 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '6px' }} className="font-sans">
                    {t.step03EmptyTitle}
                  </h3>
                  <p style={{ fontSize: '15px', lineHeight: 1.5 }} className="font-sans text-slate-400 max-w-2xl">
                    {!acceptedSatellite ? t.step03EmptyDescWaiting : t.step03EmptyDescActive}
                  </p>
                </>
              )}
            </div>

            <div className="shrink-0 w-full md:w-auto flex flex-col items-end gap-2">
              {acceptedRocket ? (
                <span
                  style={{ padding: '6px 14px', borderRadius: '8px', fontSize: '12px' }}
                  className="font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                >
                  {t.completedBadge}
                </span>
              ) : crewTasks.nav.isWorking ? (
                <div
                  style={{ padding: '12px 20px', borderRadius: '10px' }}
                  className="flex items-center gap-3 bg-purple-950/40 border border-purple-500/50 text-purple-300 font-mono text-xs font-bold"
                >
                  <div className="w-4 h-4 border-2 border-purple-400 border-t-transparent rounded-full animate-spin" />
                  <span>
                    {language === 'ru'
                      ? `Расчет Баллистика: ${crewTasks.nav.remainingSec} сек...`
                      : `Navigator trajectory: ${crewTasks.nav.remainingSec}s...`}
                  </span>
                </div>
              ) : hasPendingReportForCategory('rocket') ? (
                <button
                  type="button"
                  onClick={onGoToAlerts}
                  style={{ padding: '12px 24px', borderRadius: '10px', fontSize: '13px' }}
                  className="font-mono font-bold bg-amber-500 hover:bg-amber-400 text-slate-950 cursor-pointer transition-all shadow-md"
                >
                  {t.openReportAlertsBtn}
                </button>
              ) : (
                <span
                  style={{ padding: '6px 12px', borderRadius: '6px', fontSize: '11px' }}
                  className="font-mono text-slate-500 border border-slate-800"
                >
                  {t.step03WaitingStep2}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
