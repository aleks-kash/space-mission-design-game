import React, { useState } from 'react';
import { CrewRole, FolderId, MapLayer } from './types';
import { CREW_MEMBERS } from './gameData';
import { HeaderResources } from './HeaderResources';
import { SidebarFolders } from './SidebarFolders';
import { WeatherMapViewport } from './WeatherMapViewport';
import { AlertsView } from './AlertsView';
import { MissionView } from './MissionView';
import { ConflictView } from './ConflictView';
import { CrewDock } from './CrewDock';

interface CommandCenterScreenProps {
  onBackToMenu: () => void;
}

export const CommandCenterScreen: React.FC<CommandCenterScreenProps> = ({ onBackToMenu }) => {
  const [activeCrewId, setActiveCrewId] = useState<CrewRole>('cmd');
  const [activeFolder, setActiveFolder] = useState<FolderId>('weather');
  const [activeMapLayer, setActiveMapLayer] = useState<MapLayer>('isotopes');
  const [isDarkTheme, setIsDarkTheme] = useState<boolean>(true); // Тёмная тема по умолчанию (с возможностью переключения)
  const [activePopoverSlot, setActivePopoverSlot] = useState<number | null>(null);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(false);
  const [isCrewMinimized, setIsCrewMinimized] = useState<boolean>(false);

  const currentCrew = CREW_MEMBERS[activeCrewId];

  const handleTogglePopover = (slotIndex: number) => {
    setActivePopoverSlot(prev => (prev === slotIndex ? null : slotIndex));
  };

  return (
    <div
      className={`w-full h-full flex flex-col font-sans transition-colors duration-200 select-none overflow-hidden ${
        isDarkTheme ? 'bg-[#070b14] text-slate-100' : 'bg-[#f1f5f9] text-slate-900'
      }`}
      style={{
        backgroundImage: isDarkTheme
          ? 'linear-gradient(to right, rgba(56, 189, 248, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(56, 189, 248, 0.04) 1px, transparent 1px)'
          : 'linear-gradient(to right, rgba(14, 116, 144, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(14, 116, 144, 0.08) 1px, transparent 1px)',
        backgroundSize: '24px 24px',
      }}
    >
      {/* 1. Верхняя статусная панель ресурсов и переключатель темы */}
      <HeaderResources
        missionName="АВРОРА-7: АРКТИЧЕСКИЙ ГОРИЗОНТ"
        badgeText={currentCrew.badge}
        resources={currentCrew.resources}
        activePopoverSlot={activePopoverSlot}
        onTogglePopover={handleTogglePopover}
        onClosePopover={() => setActivePopoverSlot(null)}
        isDark={isDarkTheme}
        onToggleTheme={() => setIsDarkTheme(!isDarkTheme)}
        onBackToMenu={onBackToMenu}
      />

      {/* 2. Центральная рабочая область */}
      <div
        className="flex-1 flex overflow-hidden gap-4"
        style={{
          paddingLeft: '20px',
          paddingRight: '20px',
          paddingBottom: '20px',
          paddingTop: '20px',
        }}
      >
        {/* Боковые вкладки категорий */}
        <SidebarFolders
          activeFolder={activeFolder}
          onSelectFolder={setActiveFolder}
          isCollapsed={isSidebarCollapsed}
          onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
          isDark={isDarkTheme}
        />

        {/* Основной контент выбранной категории */}
        <main className="flex-1 flex flex-col gap-3 min-w-0 overflow-hidden">
          {activeFolder === 'weather' && (
            <WeatherMapViewport
              activeLayer={activeMapLayer}
              onSelectLayer={setActiveMapLayer}
              telemetry={{
                windSpeed: '12.4 м/с [СЗ]',
                turbulence: 'НИЗКАЯ / 4.8%',
                windShear: 'Сектор А-1: 34 м/с',
                ionDensity: '1.42 × 10⁸',
              }}
              isDark={isDarkTheme}
            />
          )}

          {activeFolder === 'alerts' && <AlertsView isDark={isDarkTheme} />}

          {activeFolder === 'mission' && <MissionView isDark={isDarkTheme} />}

          {activeFolder === 'conflict' && <ConflictView isDark={isDarkTheme} />}

          {/* 3. Нижний док экипажа */}
          <CrewDock
            crewList={Object.values(CREW_MEMBERS)}
            activeCrewId={activeCrewId}
            onSelectCrew={(id) => {
              setActiveCrewId(id);
              setActivePopoverSlot(null);
            }}
            radioQuote={currentCrew.quote}
            isMinimized={isCrewMinimized}
            onToggleMinimize={() => setIsCrewMinimized(!isCrewMinimized)}
            isDark={isDarkTheme}
          />
        </main>
      </div>
    </div>
  );
};

export default CommandCenterScreen;

