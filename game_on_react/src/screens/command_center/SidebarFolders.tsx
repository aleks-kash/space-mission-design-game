import React from 'react';
import { FolderId } from './types';

interface SidebarFoldersProps {
  activeFolder: FolderId;
  onSelectFolder: (id: FolderId) => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
  isDark: boolean;
  radioFeedNode?: React.ReactNode;
}

export const SidebarFolders: React.FC<SidebarFoldersProps> = ({
  activeFolder,
  onSelectFolder,
  isCollapsed,
  onToggleCollapse,
  isDark,
  radioFeedNode,
}) => {
  const folders: {
    id: FolderId;
    code: string;
    title: string;
    subtitle?: string;
    count?: number;
    badge?: string;
    iconSvg: React.ReactNode;
  }[] = [
    {
      id: 'alerts',
      code: 'ALERT // 01',
      title: 'Оповещения',
      count: 3,
      iconSvg: (
        <svg className="w-5 h-5 text-amber-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
          <path d="M13.73 21a2 2 0 0 1-3.46 0" />
        </svg>
      ),
    },
    {
      id: 'weather',
      code: 'METEO // 02',
      title: 'Погода',
      badge: 'АКТИВЕН',
      iconSvg: (
        <svg className="w-5 h-5 text-cyan-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2" />
          <path d="M9.6 4.6A2 2 0 1 1 11 8H2" />
          <path d="M12.6 19.4A2 2 0 1 0 14 16H2" />
        </svg>
      ),
    },
    {
      id: 'mission',
      code: 'CLASS // 03',
      title: 'Миссия',
      subtitle: 'Класс миссии',
      badge: 'ВЫБОР',
      iconSvg: (
        <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <polygon points="12 2 2 7 12 12 22 7 12 12" />
          <polyline points="2 17 12 22 22 17" />
          <polyline points="2 12 12 17 22 12" />
        </svg>
      ),
    },
    {
      id: 'conflict',
      code: 'ALERT // 04',
      title: 'Конфликт',
      count: 1,
      iconSvg: (
        <svg className="w-5 h-5 text-rose-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <polygon points="7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2" />
          <line x1="12" y1="8" x2="12" y2="12" />
          <line x1="12" y1="16" x2="12.01" y2="16" />
        </svg>
      ),
    },
  ];

  return (
    <aside
      className={`transition-all duration-200 flex flex-col justify-between shrink-0 p-3 select-none ${
        isCollapsed ? 'w-20' : 'w-64'
      }`}
    >
      <div className="flex flex-col">
        {/* Toggle button */}
        <div className="flex items-center justify-end px-1 pb-2 mb-2 border-b border-slate-800/40">
          <button
            onClick={onToggleCollapse}
            className={`p-1.5 rounded-lg border transition-all flex items-center justify-center cursor-pointer ${
              isDark
                ? 'bg-slate-900 border-slate-700 text-slate-300 hover:border-cyan-400 hover:text-white'
                : 'bg-white border-slate-200 text-slate-700 hover:border-blue-400 shadow-xs'
            }`}
            title={isCollapsed ? 'Развернуть меню' : 'Свернуть меню'}
          >
            <svg
              className={`w-4 h-4 transition-transform duration-200 ${isCollapsed ? 'rotate-180' : ''}`}
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              viewBox="0 0 24 24"
            >
              <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
            </svg>
          </button>
        </div>

        {/* Folders navigation */}
        <nav className="flex flex-col gap-5 pt-2 pb-2 font-mono">
          {folders.map((folder) => {
            const isActive = activeFolder === folder.id;

            if (isCollapsed) {
              return (
                <button
                  key={folder.id}
                  onClick={() => onSelectFolder(folder.id)}
                  className={`p-3 rounded-xl border-2 flex flex-col items-center justify-center relative transition-all cursor-pointer ${
                    isActive
                      ? isDark
                        ? 'bg-blue-950/60 border-blue-500 shadow-md ring-2 ring-blue-500/30'
                        : 'bg-blue-100 border-blue-500 shadow-md ring-2 ring-blue-500/20'
                      : isDark
                        ? 'bg-slate-900/70 border-slate-800 hover:border-slate-600'
                        : 'bg-white border-slate-200 hover:border-slate-300 shadow-xs'
                  }`}
                  title={folder.title}
                >
                  {folder.iconSvg}
                  {folder.count !== undefined && (
                    <span className="mt-1 px-1.5 py-0.2 rounded-full bg-red-600 text-white font-black text-[9px]">
                      {folder.count}
                    </span>
                  )}
                  {folder.badge && (
                    <span className="w-2 h-2 mt-1 rounded-full bg-blue-500" />
                  )}
                </button>
              );
            }

            return (
              <button
                key={folder.id}
                onClick={() => onSelectFolder(folder.id)}
                className={`group relative w-full text-left transition-all active:scale-[0.98] cursor-pointer`}
              >
                <div
                  className={`relative rounded-xl border-2 p-3 pt-3.5 transition-all ${
                    isActive
                      ? isDark
                        ? 'bg-blue-950/40 border-blue-500 ring-2 ring-blue-500/30 shadow-lg'
                        : 'bg-blue-100/90 border-blue-600 ring-2 ring-blue-500/20 shadow-md'
                      : isDark
                        ? 'bg-[#ffedd5]/10 hover:bg-[#ffedd5]/20 text-slate-100 border-amber-600/50 hover:border-amber-500'
                        : 'bg-[#ffedd5] hover:bg-[#fed7aa] text-slate-900 border-[#ea580c]/80 shadow-xs'
                  }`}
                >
                  {/* Folder tag */}
                  <div
                    className={`absolute -top-3 left-3 border-t-2 border-l-2 border-r-2 rounded-t-md px-2 py-0.2 text-[9px] font-bold ${
                      isActive
                        ? isDark
                          ? 'bg-blue-950 text-blue-300 border-blue-500'
                          : 'bg-blue-100 text-blue-900 border-blue-600'
                        : isDark
                          ? 'bg-slate-900 text-amber-300 border-amber-600/50'
                          : 'bg-[#ffedd5] text-slate-700 border-[#ea580c]/80'
                    }`}
                  >
                    {folder.code}
                  </div>

                  <div className="flex items-center justify-between mt-0.5">
                    <div>
                      <span
                        className={`text-lg font-black tracking-wide block ${
                          isActive
                            ? isDark
                              ? 'text-blue-300'
                              : 'text-blue-950'
                            : isDark
                              ? 'text-slate-100'
                              : 'text-slate-950'
                        }`}
                      >
                        {folder.title}
                      </span>
                      {folder.subtitle && (
                        <span className="text-[10px] text-slate-400 font-bold -mt-0.5 block">
                          {folder.subtitle}
                        </span>
                      )}
                    </div>

                    {folder.count !== undefined && (
                      <span className="w-6 h-6 rounded-full bg-red-600 text-white font-black text-xs flex items-center justify-center border-2 border-white shadow">
                        {folder.count}
                      </span>
                    )}

                    {folder.badge && (
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          isActive
                            ? 'bg-blue-600 text-white shadow-xs'
                            : isDark
                              ? 'bg-amber-900/60 text-amber-300 border border-amber-600/40'
                              : 'bg-amber-200 text-amber-950 border border-amber-600/30'
                        }`}
                      >
                        {folder.badge}
                      </span>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Блок радиоэфира внизу левой колонки */}
      {radioFeedNode && (
        <div className="mt-3">
          {radioFeedNode}
        </div>
      )}
    </aside>
  );
};

