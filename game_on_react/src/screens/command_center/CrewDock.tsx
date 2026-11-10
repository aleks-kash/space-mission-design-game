import React from 'react';
import { CrewMember, CrewRole } from './types';

interface CrewDockProps {
  crewList: CrewMember[];
  activeCrewId: CrewRole;
  onSelectCrew: (id: CrewRole) => void;
  radioQuote: string;
  isMinimized: boolean;
  onToggleMinimize: () => void;
  isDark: boolean;
}

export const CrewDock: React.FC<CrewDockProps> = ({
  crewList,
  activeCrewId,
  onSelectCrew,
  radioQuote,
  isMinimized,
  onToggleMinimize,
  isDark,
}) => {
  return (
    <footer
      className={`relative rounded-2xl p-3 shrink-0 shadow-2xl border transition-all ${
        isDark ? 'bg-slate-950/90 border-slate-700/80 text-slate-100' : 'bg-white/95 border-slate-200 text-slate-800'
      }`}
    >
      {/* Radio stream top ticker */}
      <div
        className={`mb-2.5 pb-2 border-b flex items-center justify-between text-xs font-mono transition-colors ${
          isDark ? 'border-slate-800' : 'border-slate-200'
        }`}
      >
        <div className="flex items-center gap-2 overflow-hidden min-w-0">
          <span
            className={`px-2 py-0.5 rounded text-[10px] font-bold border shrink-0 ${
              isDark
                ? 'bg-blue-500/20 text-blue-300 border-blue-500/40'
                : 'bg-blue-100 text-blue-700 border-blue-300'
            }`}
          >
            РАДИОЭФИР // {activeCrewId.toUpperCase()}
          </span>
          <p className="truncate text-[11px] italic text-slate-400">
            {radioQuote}
          </p>
        </div>

        <div className="flex items-center gap-1.5 shrink-0 pl-3">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-[10px] text-emerald-500 font-bold uppercase tracking-wider">
            Связь стабильна
          </span>
        </div>
      </div>

      {/* Crew Grid + Minimize Button */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 sm:gap-3 flex-1 overflow-x-auto">
          {crewList.map((member) => {
            const isActive = member.id === activeCrewId;
            return (
              <button
                key={member.id}
                onClick={() => onSelectCrew(member.id)}
                className="flex-1 text-left cursor-pointer group active:scale-[0.98] transition-transform min-w-[100px]"
              >
                <div
                  className={`rounded-xl transition-all border-2 ${
                    isMinimized ? 'p-1.5' : 'p-2'
                  } ${
                    isActive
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
                      className={`w-full h-20 sm:h-24 rounded-lg bg-gradient-to-b ${member.accentBg} border border-white/20 flex flex-col items-center justify-center overflow-hidden mb-2 relative group-hover:scale-[1.01] transition-transform`}
                    >
                      <div className="w-10 sm:w-12 h-10 sm:h-12 rounded-full border border-dashed border-white/40 flex items-center justify-center bg-white/10 text-white font-bold text-base sm:text-lg">
                        👤
                      </div>
                      <span className="text-[9px] font-mono tracking-widest text-white/80 mt-1 uppercase font-bold">
                        {member.number}
                      </span>
                      {isActive && (
                        <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full animate-pulse ring-2 bg-blue-400 ring-blue-600" />
                      )}
                    </div>
                  )}

                  {/* Role Name pill */}
                  <div
                    className={`py-1 px-1.5 rounded-md text-center font-mono text-[11px] font-bold uppercase tracking-wider transition-colors ${
                      isActive
                        ? 'bg-blue-600 text-white shadow-xs'
                        : isDark
                          ? 'bg-slate-800 text-slate-300'
                          : 'bg-slate-200 text-slate-700'
                    }`}
                  >
                    {member.name}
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
            title={isMinimized ? 'Развернуть карточки экипажа' : 'Свернуть карточки экипажа'}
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
            ЭКИПАЖ
          </span>
        </div>
      </div>
    </footer>
  );
};

