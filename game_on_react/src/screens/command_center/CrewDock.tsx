import React from 'react';
import { CrewMember, CrewRole, CrewTaskState, SciPriorityId } from './types';
import { Language, translations } from './i18n';

interface CrewDockProps {
  crewList: CrewMember[];
  activeCrewId: CrewRole;
  onSelectCrew: (id: CrewRole) => void;
  isMinimized: boolean;
  onToggleMinimize: () => void;
  isDark: boolean;
  acceptedMissionTitle: string | null;
  crewTasks: Record<CrewRole, CrewTaskState>;
  isSciSelectOpen: boolean;
  onToggleSciSelect: () => void;
  onAssignSciPriority: (priority: SciPriorityId) => void;
  hasAcceptedPayload: boolean;
  hasPendingSciReport: boolean;
  language?: Language;
}

export const CrewDock: React.FC<CrewDockProps> = ({
  crewList,
  activeCrewId,
  onSelectCrew,
  isMinimized,
  onToggleMinimize,
  isDark,
  acceptedMissionTitle,
  crewTasks,
  isSciSelectOpen,
  onToggleSciSelect,
  onAssignSciPriority,
  hasAcceptedPayload,
  hasPendingSciReport,
  language = 'en',
}) => {
  const t = translations[language];

  const sciPriorities: { id: SciPriorityId; title: string; subtitle: string; tag: string }[] = [
    {
      id: 'accuracy',
      title: t.sciPriorityAccuracyTitle,
      subtitle: t.sciPriorityAccuracyDesc,
      tag: t.sciPriorityAccuracyTag,
    },
    {
      id: 'compact',
      title: t.sciPriorityCompactTitle,
      subtitle: t.sciPriorityCompactDesc,
      tag: t.sciPriorityCompactTag,
    },
    {
      id: 'balance',
      title: t.sciPriorityBalanceTitle,
      subtitle: t.sciPriorityBalanceDesc,
      tag: t.sciPriorityBalanceTag,
    },
  ];

  const getMemberDisplayName = (role: CrewRole) => {
    switch (role) {
      case 'cmd':
        return t.crewCmd;
      case 'sci':
        return t.crewSci;
      case 'nav':
        return t.crewNav;
      case 'eng':
        return t.crewEng;
      default:
        return role;
    }
  };

  return (
    <footer
      className={`relative rounded-2xl p-3 shrink-0 shadow-2xl border transition-all ${
        isDark ? 'bg-slate-950/90 border-slate-700/80 text-slate-100' : 'bg-white/95 border-slate-200 text-slate-800'
      }`}
    >
      {/* Всплывающий селект заданий для Ученого (открывается над доком экипажа без переключения вкладки) */}
      {isSciSelectOpen && (
        <div
          style={{
            bottom: 'calc(100% + 12px)',
            left: '50%',
            transform: 'translateX(-50%)',
            width: 'min(620px, 94vw)',
            padding: '22px 26px',
            borderRadius: '18px',
          }}
          className={`absolute z-50 border-2 shadow-2xl transition-all ${
            isDark
              ? 'bg-slate-950/98 border-emerald-500/70 text-slate-100 shadow-[0_0_40px_rgba(16,185,129,0.25)]'
              : 'bg-white border-emerald-600 text-slate-900 shadow-2xl'
          }`}
        >
          <div className="flex items-center justify-between border-b pb-3 mb-4" style={{ borderColor: isDark ? '#1e293b' : '#e2e8f0' }}>
            <div className="flex items-center" style={{ gap: '12px' }}>
              <span className="px-2.5 py-1 rounded text-xs font-mono font-black bg-emerald-500/20 text-emerald-400 border border-emerald-500/40">
                02 // SCI • УЧЕНЫЙ
              </span>
              <div>
                <h3 style={{ fontSize: '16px', fontWeight: 700 }} className="font-sans">
                  {t.sciPopupTitle}
                </h3>
                <p style={{ fontSize: '12px' }} className="text-slate-400 font-mono">
                  {acceptedMissionTitle ? `${t.currentProgramLabel}: «${acceptedMissionTitle}»` : t.sciPopupSubtitleNoMission}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onToggleSciSelect}
              style={{ padding: '4px 10px', borderRadius: '8px', fontSize: '12px' }}
              className={`font-mono font-bold cursor-pointer border ${
                isDark
                  ? 'border-slate-800 bg-slate-900 text-slate-400 hover:text-white'
                  : 'border-slate-200 bg-slate-100 text-slate-600 hover:text-slate-900'
              }`}
            >
              {t.closeButton}
            </button>
          </div>

          {!acceptedMissionTitle ? (
            <div style={{ padding: '16px' }} className="rounded-xl border border-dashed border-slate-700 text-center">
              <p style={{ fontSize: '14px' }} className="text-slate-400 font-sans">
                {language === 'ru'
                  ? 'Сначала примите миссию во вкладке «Выбор миссии», чтобы Ученый знал параметры целевого исследования.'
                  : 'Please accept a mission in the «Select Mission» tab first so the Scientist knows target mission parameters.'}
              </p>
            </div>
          ) : crewTasks.sci.isWorking ? (
            <div style={{ padding: '20px' }} className="rounded-xl border border-emerald-500/40 bg-emerald-950/20 flex items-center justify-between">
              <div className="flex items-center" style={{ gap: '14px' }}>
                <div className="w-6 h-6 border-2 border-emerald-400 border-t-transparent rounded-full animate-spin shrink-0" />
                <div>
                  <div style={{ fontSize: '15px', fontWeight: 700 }} className="text-emerald-300">
                    {t.sciPopupWorking}
                  </div>
                  <div style={{ fontSize: '13px' }} className="text-slate-400 font-mono">
                    {t.sciPopupWorkingHint.replace('{sec}', crewTasks.sci.remainingSec.toString())}
                  </div>
                </div>
              </div>
            </div>
          ) : hasAcceptedPayload ? (
            <div style={{ padding: '16px' }} className="rounded-xl border border-emerald-500/40 bg-emerald-950/20 text-center">
              <p style={{ fontSize: '14px' }} className="text-emerald-300 font-mono font-bold">
                {t.sciPopupAlreadyAccepted}
              </p>
            </div>
          ) : (
            <div className="flex flex-col" style={{ gap: '10px' }}>
              <p style={{ fontSize: '13px', marginBottom: '4px' }} className="text-slate-400 font-sans">
                {t.sciPopupChoosePrompt}
              </p>
              {sciPriorities.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onAssignSciPriority(item.id)}
                  style={{
                    padding: '14px 18px',
                    borderRadius: '12px',
                    gap: '14px',
                  }}
                  className={`text-left border transition-all flex items-center justify-between cursor-pointer group ${
                    isDark
                      ? 'bg-slate-900/90 border-slate-800 hover:border-emerald-500 hover:bg-emerald-950/30'
                      : 'bg-slate-50 border-slate-200 hover:border-emerald-500 hover:bg-emerald-50'
                  }`}
                >
                  <div className="flex-1 pr-3">
                    <div style={{ fontSize: '15px', fontWeight: 700, marginBottom: '4px' }} className="font-sans group-hover:text-emerald-400 transition-colors">
                      {item.title}
                    </div>
                    <div style={{ fontSize: '13px', lineHeight: 1.45 }} className="text-slate-400 font-sans">
                      {item.subtitle}
                    </div>
                  </div>
                  <div className="shrink-0 flex flex-col items-end" style={{ gap: '6px' }}>
                    <span
                      style={{ padding: '3px 8px', borderRadius: '6px', fontSize: '11px' }}
                      className="font-mono font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30"
                    >
                      {item.tag}
                    </span>
                    <span className="text-xs font-mono text-emerald-400 font-bold">
                      {t.assignButton}
                    </span>
                  </div>
                </button>
              ))}
              {hasPendingSciReport && (
                <div style={{ marginTop: '4px', fontSize: '12px' }} className="text-amber-400 font-mono text-center">
                  {t.sciReplacePendingWarning}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Crew Grid + Minimize Button */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center justify-center gap-2 sm:gap-3 flex-1 overflow-x-auto">
          {crewList.map((member) => {
            const isActive = member.id === activeCrewId;
            const taskState = crewTasks[member.id];
            const isSciMenuTarget = member.id === 'sci' && isSciSelectOpen;

            return (
              <button
                key={member.id}
                onClick={() => {
                  if (member.id === 'sci') {
                    onToggleSciSelect();
                  } else {
                    onSelectCrew(member.id);
                  }
                }}
                className={`text-left cursor-pointer group active:scale-[0.98] transition-transform shrink-0 w-[172px] ${
                  isMinimized ? 'h-auto' : 'h-[124px]'
                }`}
              >
                <div
                  className={`w-full h-full rounded-xl transition-all border-2 flex flex-col justify-between relative ${
                    isMinimized ? 'p-1.5' : 'p-2'
                  } ${
                    isSciMenuTarget
                      ? 'border-emerald-400 bg-slate-900 ring-2 ring-emerald-500/40 shadow-lg'
                      : isActive
                        ? isDark
                          ? 'border-blue-500 bg-slate-900 ring-2 ring-blue-500/40 shadow-lg'
                          : 'border-blue-500 bg-blue-50/80 ring-2 ring-blue-500/30 shadow-md'
                        : isDark
                          ? 'border-slate-800 bg-slate-900/60 hover:border-slate-700'
                          : 'border-slate-200 bg-slate-50 hover:border-slate-300 shadow-xs'
                  }`}
                >
                  {/* Avatar graphic window (hidden when minimized) */}
                  {!isMinimized && (
                    <div
                      className={`w-full flex-1 rounded-lg bg-gradient-to-b ${member.accentBg} border border-white/20 flex flex-col items-center justify-center overflow-hidden mb-1.5 relative group-hover:scale-[1.01] transition-transform`}
                    >
                      {taskState?.isWorking ? (
                        <div className="flex flex-col items-center justify-center">
                          <div className="w-7 h-7 rounded-full border-2 border-white border-t-transparent animate-spin mb-1" />
                          <span className="text-[10px] font-mono font-bold text-white bg-black/50 px-2 py-0.5 rounded">
                            ⏳ {taskState.remainingSec}с
                          </span>
                        </div>
                      ) : (
                        <>
                          <div className="w-8 h-8 rounded-full border border-dashed border-white/40 flex items-center justify-center bg-white/10 text-white font-bold text-sm">
                            👤
                          </div>
                          <span className="text-[9px] font-mono tracking-widest text-white/80 mt-0.5 uppercase font-bold leading-none">
                            {member.number}
                          </span>
                        </>
                      )}

                      {isActive && !taskState?.isWorking && (
                        <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full animate-pulse ring-2 bg-blue-400 ring-blue-600" />
                      )}
                    </div>
                  )}

                  {/* Role Name pill */}
                  <div
                    className={`py-1 px-1.5 rounded-md text-center font-mono text-xs sm:text-sm font-black uppercase tracking-wider transition-colors shrink-0 flex items-center justify-center gap-1.5 ${
                      taskState?.isWorking
                        ? 'bg-amber-500 text-slate-950 animate-pulse'
                        : isSciMenuTarget
                          ? 'bg-emerald-600 text-white'
                          : isActive
                            ? 'bg-blue-600 text-white shadow-xs'
                            : isDark
                              ? 'bg-slate-800 text-slate-200'
                              : 'bg-slate-200 text-slate-800'
                    }`}
                  >
                    <span>{getMemberDisplayName(member.id)}</span>
                    {member.id === 'sci' && !taskState?.isWorking && (
                      <span className="text-[10px] opacity-80">▲</span>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Minimize / expand dock toggle */}
        <div className={`shrink-0 pl-2 pr-1 border-l flex flex-col items-center justify-center gap-1 ${isDark ? 'border-slate-800' : 'border-slate-300'}`}>
          <button
            onClick={onToggleMinimize}
            className={`p-2 rounded-lg border transition-all flex items-center justify-center cursor-pointer ${
              isDark
                ? 'bg-slate-900 border-slate-700 text-slate-300 hover:border-cyan-400 hover:text-white'
                : 'bg-white border-slate-200 text-slate-700 hover:border-blue-400 shadow-xs'
            }`}
            title={isMinimized ? t.crewDockToggleExpand : t.crewDockToggleCollapse}
          >
            <svg
              className={`w-4 h-4 transition-transform duration-200 ${isMinimized ? 'rotate-180' : ''}`}
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              viewBox="0 0 24 24"
            >
              <path d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          <span className="text-[8px] font-mono text-slate-400 uppercase tracking-wider font-bold">
            {t.crewPill}
          </span>
        </div>
      </div>
    </footer>
  );
};
