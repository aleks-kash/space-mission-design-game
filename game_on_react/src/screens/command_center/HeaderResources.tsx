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

