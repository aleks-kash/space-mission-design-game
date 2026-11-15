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
import { RadioFeedBlock, RadioMessage } from './RadioFeedBlock';

interface CommandCenterScreenProps {
  onBackToMenu: () => void;
  isDarkTheme: boolean;
}

const INITIAL_RADIO_MESSAGES: RadioMessage[] = [
  {
    id: 'msg-1',
    senderRole: 'CMD',
    senderName: 'Руководитель',
    text: 'Посадочный коридор С-2 утвержден. Ожидается телеметрия с метеозонда.',
    time: '11:40',
    accentColor: 'bg-blue-900/60 text-blue-300 border border-blue-500/40',
  },
  {
    id: 'msg-2',
    senderRole: 'SCI',
    senderName: 'Ученый',
    text: 'Обнаружена высокая концентрация подповерхностного льда в С-2. Чистота 94%.',
    time: '11:42',
    accentColor: 'bg-emerald-900/60 text-emerald-300 border border-emerald-500/40',
  },
  {
    id: 'msg-3',
    senderRole: 'NAV',
    senderName: 'Баллистик',
    text: 'Атмосферный сдвиг в секторе А-1 превышает лимит. Пересчитываем глиссаду.',
    time: '11:45',
    accentColor: 'bg-purple-900/60 text-purple-300 border border-purple-500/40',
  },
  {
    id: 'msg-4',
    senderRole: 'ENG',
    senderName: 'Инженер',
    text: 'Обогрев радарных датчиков запущен. Энергосеть готова к спуску.',
    time: '11:47',
    accentColor: 'bg-amber-900/60 text-amber-300 border border-amber-500/40',
  },
];

export const CommandCenterScreen: React.FC<CommandCenterScreenProps> = ({
  onBackToMenu,
  isDarkTheme,
}) => {
  const [activeCrewId, setActiveCrewId] = useState<CrewRole>('cmd');
  const [activeFolder, setActiveFolder] = useState<FolderId>('mission');
  const [activeMapLayer, setActiveMapLayer] = useState<MapLayer>('isotopes');
  const [activePopoverSlot, setActivePopoverSlot] = useState<number | null>(null);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(false);
  const [isCrewMinimized, setIsCrewMinimized] = useState<boolean>(false);
  const [radioMessages, setRadioMessages] = useState<RadioMessage[]>(INITIAL_RADIO_MESSAGES);

  // Название принятой миссии (при старте пустое)
  const [acceptedMissionTitle, setAcceptedMissionTitle] = useState<string | null>(null);

  const currentCrew = CREW_MEMBERS[activeCrewId];

  // При выборе члена экипажа в доке добавляем его новую реплику в радиоэфир (если её ещё нет последней)
  const handleSelectCrew = (id: CrewRole) => {
    setActiveCrewId(id);
    setActivePopoverSlot(null);

    const member = CREW_MEMBERS[id];
    const roleUpper = id.toUpperCase() as 'CMD' | 'SCI' | 'NAV' | 'ENG';
    const accentColor =
      id === 'cmd'
        ? 'bg-blue-900/60 text-blue-300 border border-blue-500/40'
        : id === 'sci'
          ? 'bg-emerald-900/60 text-emerald-300 border border-emerald-500/40'
          : id === 'nav'
            ? 'bg-purple-900/60 text-purple-300 border border-purple-500/40'
            : 'bg-amber-900/60 text-amber-300 border border-amber-500/40';

    const cleanQuote = member.quote.replace(/[«»]/g, '').trim();

    setRadioMessages(prev => [
      ...prev,
      {
        id: `msg-${Date.now()}`,
        senderRole: roleUpper,
        senderName: member.name,
        text: cleanQuote,
        time: new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' }),
        accentColor,
      },
    ]);
  };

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
      {/* 1. Верхняя статусная панель ресурсов: при начале пусто, при принятии "Миссия: «Название»" */}
      <HeaderResources
        missionName={acceptedMissionTitle ? `Миссия: «${acceptedMissionTitle}»` : ''}
        badgeText={currentCrew.badge}
        resources={currentCrew.resources}
        activePopoverSlot={activePopoverSlot}
        onTogglePopover={handleTogglePopover}
        onClosePopover={() => setActivePopoverSlot(null)}
        isDark={isDarkTheme}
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
        {/* Боковые вкладки категорий + блок Радиоэфира слева внизу */}
        <SidebarFolders
          activeFolder={activeFolder}
          onSelectFolder={setActiveFolder}
          isCollapsed={isSidebarCollapsed}
          onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
          isDark={isDarkTheme}
          radioFeedNode={
            <RadioFeedBlock
              messages={radioMessages}
              isDark={isDarkTheme}
              isCollapsed={isSidebarCollapsed}
            />
          }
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

          {(activeFolder === 'mission' || activeFolder === 'mission_class') && (
            <MissionView
              isDark={isDarkTheme}
              acceptedMissionTitle={acceptedMissionTitle}
              onAcceptMission={(title) => setAcceptedMissionTitle(title)}
            />
          )}

          {activeFolder === 'conflict' && <ConflictView isDark={isDarkTheme} />}

          {/* 3. Нижний док экипажа */}
          <CrewDock
            crewList={Object.values(CREW_MEMBERS)}
            activeCrewId={activeCrewId}
            onSelectCrew={handleSelectCrew}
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
