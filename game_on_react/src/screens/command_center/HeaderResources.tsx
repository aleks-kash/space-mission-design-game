import React from 'react';
import { ResourceItem } from './types';

interface HeaderResourcesProps {
  missionName: string;
  badgeText: string;
  resources: ResourceItem[];
  activePopoverSlot: number | null;
  onTogglePopover: (index: number) => void;
  onClosePopover: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
  onBackToMenu: () => void;
}

export const HeaderResources: React.FC<HeaderResourcesProps> = ({
  missionName,
  badgeText,
  resources,
  activePopoverSlot,
  onTogglePopover,
  onClosePopover,
  isDark,
  onToggleTheme,
  onBackToMenu,
}) => {
  const activeResource = activePopoverSlot !== null ? resources[activePopoverSlot] : null;

  return (
    <header
      className={`h-16 flex items-center justify-between shrink-0 z-30 border-b backdrop-blur-md transition-colors ${
        isDark ? 'bg-slate-950/90 border-slate-800 text-slate-100' : 'bg-white/95 border-slate-200 text-slate-800 shadow-sm'
      }`}
      style={{
        paddingLeft: '20px',
        paddingRight: '20px',
      }}
    >
      {/* Left: Back button + Mission Title & Phase */}
      <div className="flex items-center gap-3.5">
        <button
          onClick={onBackToMenu}
          className={`h-11 rounded-xl border text-base font-mono font-black flex items-center justify-center transition-all cursor-pointer shadow-md hover:scale-[1.03] active:scale-95 ${
            isDark
              ? 'bg-gradient-to-r from-blue-900/70 to-cyan-900/50 border-cyan-400 text-cyan-200 hover:text-white hover:border-cyan-300 hover:shadow-lg hover:shadow-cyan-500/25'
              : 'bg-white border-blue-500 text-blue-900 hover:border-blue-600 hover:bg-blue-50 shadow-md shadow-blue-100'
          }`}
          style={{ paddingLeft: '10px', paddingRight: '10px' }}
          title="Вернуться в меню"
        >
          <span className="tracking-widest uppercase">МЕНЮ</span>
        </button>

        <div className="flex items-center gap-2">
          <span className="text-sm font-black font-mono tracking-wide">
            {missionName}
          </span>
          <span
            className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold uppercase tracking-wider border ${
              isDark
                ? 'bg-blue-500/10 border-blue-400/40 text-blue-300'
                : 'bg-blue-50 border-blue-300 text-blue-700'
            }`}
          >
            {badgeText}
          </span>
        </div>
      </div>

      {/* Center / Right: Dynamic Hero Resources Bar + Theme Toggle */}
      <div className="flex items-center gap-3 relative">
        <div className="hidden lg:flex items-center gap-2">
          {resources.map((res, idx) => {
            const isActive = activePopoverSlot === idx;
            return (
              <button
                key={res.id}
                onClick={() => onTogglePopover(idx)}
                className={`text-left rounded-lg px-3 py-1 font-mono flex flex-col justify-center min-w-[125px] border transition-all cursor-pointer select-none ${
                  isActive
                    ? isDark
                      ? 'bg-slate-800 border-cyan-400 ring-2 ring-cyan-500/30'
                      : 'bg-white border-blue-500 ring-2 ring-blue-500/20 shadow-sm'
                    : isDark
                      ? 'bg-slate-900/90 border-slate-800 hover:border-slate-600'
                      : 'bg-slate-50 border-slate-200 hover:border-slate-300 shadow-xs'
                }`}
              >
                <div className="text-[9px] uppercase tracking-wider text-slate-400 flex items-center justify-between">
                  <span>{res.label}</span>
                  {res.subValue && (
                    <span
                      className={`font-bold text-[8px] ${
                        res.isWarning
                          ? 'text-amber-500'
                          : res.isPositive
                            ? 'text-emerald-500'
                            : 'text-rose-500'
                      }`}
                    >
                      {res.subValue}
                    </span>
                  )}
                </div>
                <div className="text-xs font-bold font-mono tracking-wide">
                  {res.value}
                </div>
              </button>
            );
          })}
        </div>

        {/* Theme toggle button */}
        <div className={`pl-2 border-l flex items-center ${isDark ? 'border-slate-800' : 'border-slate-300'}`}>
          <button
            onClick={onToggleTheme}
            className={`h-9 px-3 rounded-lg border font-mono text-xs flex items-center gap-2 transition-all cursor-pointer active:scale-95 ${
              isDark
                ? 'bg-slate-900 border-slate-700 text-slate-200 hover:border-cyan-400'
                : 'bg-white border-slate-200 text-slate-700 hover:border-blue-400 shadow-xs'
            }`}
            title="Переключить тему (Тёмная / Светлая)"
          >
            <span className="flex items-center justify-center">
              {isDark ? (
                <svg className="w-4 h-4 text-amber-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="5" />
                  <line x1="12" x2="12" y1="1" y2="3" />
                  <line x1="12" x2="12" y1="21" y2="23" />
                  <line x1="4.22" x2="5.64" y1="4.22" y2="5.64" />
                  <line x1="18.36" x2="19.78" y1="18.36" y2="19.78" />
                  <line x1="1" x2="3" y1="12" y2="12" />
                  <line x1="21" x2="23" y1="12" y2="12" />
                  <line x1="4.22" x2="5.64" y1="19.78" y2="18.36" />
                  <line x1="18.36" x2="19.78" y1="5.64" y2="4.22" />
                </svg>
              ) : (
                <svg className="w-4 h-4 text-slate-700" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              )}
            </span>
            <div className="flex flex-col text-left leading-none">
              <span className="text-[8px] uppercase tracking-wider text-slate-400 font-semibold">ТЕМА</span>
              <span className="text-[10px] font-bold">{isDark ? 'ТЁМНАЯ' : 'СВЕТЛАЯ'}</span>
            </div>
          </button>
        </div>

        {/* Tactical Popover */}
        {activeResource && (
          <div
            className={`fixed top-16 right-4 z-50 w-80 sm:w-96 rounded-xl border-2 shadow-2xl backdrop-blur-md font-mono text-xs transition-all ${
              isDark
                ? 'bg-slate-900/95 border-emerald-500/80 text-slate-200'
                : 'bg-white/95 border-blue-500 text-slate-800'
            }`}
          >
            <div
              className={`px-4 py-2.5 border-b flex items-center justify-between rounded-t-xl ${
                isDark ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-100 border-slate-200'
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs font-bold tracking-wider uppercase text-emerald-500">
                  {activeResource.popoverTitle}
                </span>
              </div>
              <button
                onClick={onClosePopover}
                className="text-slate-400 hover:text-slate-200 p-1 rounded hover:bg-slate-800/50 transition-colors"
                title="Закрыть"
              >
                ✕
              </button>
            </div>
            <div className="p-4 space-y-3">
              <div
                className={`p-2.5 rounded-lg border flex justify-between items-center ${
                  isDark ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'
                }`}
              >
                <span className="text-slate-400 text-[11px]">{activeResource.label}:</span>
                <span className="text-sm font-bold text-emerald-500 font-mono">
                  {activeResource.value}
                </span>
              </div>

              <div className="space-y-1.5 text-[11px]">
                {activeResource.popoverDetails.map((item, i) => (
                  <div key={i} className="flex justify-between items-center px-1">
                    <span className="text-slate-400">{item.label}</span>
                    <span className={`font-bold ${item.color || 'text-slate-200'}`}>{item.value}</span>
                  </div>
                ))}
              </div>

              {activeResource.popoverNote && (
                <div
                  className={`border-t pt-2 text-[10px] italic leading-tight ${
                    isDark ? 'border-slate-800 text-slate-400' : 'border-slate-200 text-slate-500'
                  }`}
                >
                  {activeResource.popoverNote}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

