import React from 'react';
import { CrewMember, CrewRole } from './types';

interface CrewDockProps {
  crewList: CrewMember[];
  activeCrewId: CrewRole;
  onSelectCrew: (id: CrewRole) => void;
  isMinimized: boolean;
  onToggleMinimize: () => void;
  isDark: boolean;
}

export const CrewDock: React.FC<CrewDockProps> = ({
  crewList,
  activeCrewId,
  onSelectCrew,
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
      {/* Crew Grid + Minimize Button */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center justify-center gap-2 sm:gap-3 flex-1 overflow-x-auto">
          {crewList.map((member) => {
            const isActive = member.id === activeCrewId;
            return (
              <button
                key={member.id}
                onClick={() => onSelectCrew(member.id)}
                className={`text-left cursor-pointer group active:scale-[0.98] transition-transform shrink-0 w-[162px] ${
                  isMinimized ? 'h-auto' : 'h-[120px]'
                }`}
              >
                <div
                  className={`w-full h-full rounded-xl transition-all border-2 flex flex-col justify-between ${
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
                      className={`w-full flex-1 rounded-lg bg-gradient-to-b ${member.accentBg} border border-white/20 flex flex-col items-center justify-center overflow-hidden mb-1.5 relative group-hover:scale-[1.01] transition-transform`}
                    >
                      <div className="w-8 h-8 rounded-full border border-dashed border-white/40 flex items-center justify-center bg-white/10 text-white font-bold text-sm">
                        👤
                      </div>
                      <span className="text-[9px] font-mono tracking-widest text-white/80 mt-0.5 uppercase font-bold leading-none">
                        {member.number}
                      </span>
                      {isActive && (
                        <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full animate-pulse ring-2 bg-blue-400 ring-blue-600" />
                      )}
                    </div>
                  )}

                  {/* Role Name pill */}
                  <div
                    className={`py-1 px-1.5 rounded-md text-center font-mono text-xs sm:text-sm font-black uppercase tracking-wider transition-colors shrink-0 ${
                      isActive
                        ? 'bg-blue-600 text-white shadow-xs'
                        : isDark
                          ? 'bg-slate-800 text-slate-200'
                          : 'bg-slate-200 text-slate-800'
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

