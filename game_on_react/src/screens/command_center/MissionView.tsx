import React, { useState } from 'react';
import { Language, translations } from './i18n';

interface MissionItem {
  id: string;
  title: string;
  description: string;
  isAvailable: boolean;
}

interface MissionViewProps {
  isDark: boolean;
  acceptedMissionTitle?: string | null;
  onAcceptMission?: (title: string) => void;
  language?: Language;
}

export const MissionView: React.FC<MissionViewProps> = ({
  isDark,
  acceptedMissionTitle,
  onAcceptMission,
  language = 'en',
}) => {
  const t = translations[language];

  // По умолчанию никакая миссия не выбрана
  const [selectedMissionId, setSelectedMissionId] = useState<string | null>(null);

  const missions: MissionItem[] = [
    {
      id: 'cyclone-eye',
      title: language === 'ru' ? 'Око циклона' : 'Eye of the Cyclone',
      description:
        language === 'ru'
          ? 'Зондирование тропических ураганов и циклонов в фазе зарождения над океаном. Измерение динамики и скорости набора разрушительной силы.'
          : 'Sounding tropical hurricanes and cyclones during rapid cyclogenesis over warm oceans. Measuring eyewall intensification dynamics and barometric pressure drops.',
      isAvailable: true,
    },
    {
      id: 'mission-upcoming-1',
      title: language === 'ru' ? 'Глубокое радарное картирование' : 'Subsurface Oceanic Radar Mapping',
      description:
        language === 'ru'
          ? 'Исследование тектонических разломов и геотермальной активности скрытых океанических впадин.'
          : 'High-resolution synthetic aperture radar (SAR) exploration of ocean trenches and geothermal rift vents.',
      isAvailable: true,
    },
    {
      id: 'mission-upcoming-2',
      title: language === 'ru' ? 'Солнечный парус: точка Лагранжа L1' : 'Solar Sail: Sun-Earth Lagrange Point L1',
      description:
        language === 'ru'
          ? 'Вывод аппарата раннего предупреждения корональных выбросов массы и мониторинга солнечного ветра.'
          : 'Deep space deployment of an early warning coronagraph for solar coronal mass ejections and geomagnetic storms.',
      isAvailable: false,
    },
  ];

  const handleCardClick = (mission: MissionItem) => {
    // Если уже какая-то миссия принята, другие карточки не активны для выбора
    if (acceptedMissionTitle && acceptedMissionTitle !== mission.title) return;
    setSelectedMissionId(mission.id);
  };

  const handleAccept = (mission: MissionItem) => {
    // Если уже принята эта или другая миссия — действие заблокировано
    if (acceptedMissionTitle) return;

    setSelectedMissionId(mission.id);
    if (onAcceptMission) {
      onAcceptMission(mission.title);
    }
  };

  return (
    <div
      className={`relative flex-1 w-full h-full rounded-2xl border overflow-hidden flex flex-col transition-colors shadow-2xl ${
        isDark ? 'bg-slate-900/95 border-slate-700/80 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
      }`}
    >
      {/* Шапка экрана: чистый заголовок БЕЗ дублирующего блока "ВЫБРАННАЯ МИССИЯ" */}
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
              backgroundColor: '#22d3ee',
              boxShadow: '0 0 12px rgba(34, 211, 238, 0.8)',
              display: 'inline-block',
              flexShrink: 0,
            }}
          />
          <h1
            style={{ fontSize: '18px', letterSpacing: '0.05em', lineHeight: 1.2 }}
            className="font-mono font-bold text-cyan-400 uppercase"
          >
            {t.missionSelectHeader}
          </h1>
        </div>
      </header>

      {/* Основной контент со списком миссий */}
      <div
        style={{
          paddingTop: '32px',
          paddingBottom: '32px',
          paddingLeft: '36px',
          paddingRight: '36px',
          gap: '24px',
        }}
        className="flex-1 overflow-y-auto flex flex-col"
      >
        <div className="flex flex-col w-full max-w-5xl" style={{ gap: '20px' }}>
          {missions.map((mission) => {
            const isSelected = selectedMissionId === mission.id;
            const isAccepted = acceptedMissionTitle === mission.title;
            // Если игрок уже принял какую-то миссию, все остальные становятся заблокированными/недоступными
            const isLockedByAnother = Boolean(acceptedMissionTitle && !isAccepted);

            if (!mission.isAvailable || isLockedByAnother) {
              return (
                <div
                  key={mission.id}
                  style={{
                    padding: '24px 28px',
                    borderRadius: '16px',
                  }}
                  className={`border-2 select-none opacity-40 border-dashed transition-all ${
                    isDark ? 'border-slate-800/80 bg-slate-950/30' : 'border-slate-300 bg-slate-100/60'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between" style={{ gap: '12px', marginBottom: '10px' }}>
                    <h3 style={{ fontSize: '20px', fontWeight: 'bold' }} className="text-slate-500 font-sans tracking-wide">
                      {mission.title}
                    </h3>
                    <span
                      style={{
                        padding: '4px 12px',
                        borderRadius: '6px',
                        fontSize: '12px',
                      }}
                      className="font-mono tracking-widest text-slate-500 font-bold border border-slate-800/60 bg-slate-900/30"
                    >
                      {!mission.isAvailable ? t.sectorLockedBadge : t.notAvailableOtherMissionBadge}
                    </span>
                  </div>
                  <p
                    style={{ fontSize: '15px', lineHeight: 1.6 }}
                    className="text-slate-500 font-sans max-w-3xl"
                  >
                    {mission.description}
                  </p>
                </div>
              );
            }

            return (
              <div
                key={mission.id}
                onClick={() => handleCardClick(mission)}
                style={{
                  padding: '28px 32px',
                  borderRadius: '16px',
                  gap: '24px',
                }}
                className={`border-2 transition-all duration-150 flex flex-col md:flex-row items-start md:items-center justify-between ${
                  isAccepted
                    ? isDark
                      ? 'border-cyan-400/80 bg-gradient-to-r from-cyan-950/40 via-slate-900/90 to-slate-900/90 shadow-[0_0_24px_rgba(6,182,212,0.2)]'
                      : 'border-cyan-600 bg-cyan-50/70 shadow-lg'
                    : isSelected
                      ? isDark
                        ? 'border-cyan-500/60 bg-slate-950/80 shadow-md'
                        : 'border-cyan-400 bg-cyan-50/40 shadow-sm'
                      : isDark
                        ? 'border-slate-800 bg-slate-950/60 hover:border-slate-700 hover:bg-slate-950/80'
                        : 'border-slate-200 bg-slate-50 hover:border-slate-300'
                } ${isAccepted ? 'cursor-default' : 'cursor-pointer'}`}
              >
                <div className="flex-1" style={{ paddingRight: '16px' }}>
                  <h3
                    style={{
                      fontSize: '24px',
                      fontWeight: 700,
                      marginBottom: '10px',
                      lineHeight: 1.3,
                    }}
                    className={`font-sans tracking-wide transition-colors ${
                      isAccepted
                        ? isDark
                          ? 'text-cyan-300'
                          : 'text-cyan-900'
                        : isSelected
                          ? isDark
                            ? 'text-cyan-200'
                            : 'text-cyan-800'
                          : isDark
                            ? 'text-slate-200'
                            : 'text-slate-800'
                    }`}
                  >
                    {mission.title}
                  </h3>
                  <p
                    style={{
                      fontSize: '16px',
                      lineHeight: 1.6,
                    }}
                    className={`font-sans max-w-3xl ${
                      isAccepted
                        ? isDark
                          ? 'text-slate-200 font-normal'
                          : 'text-slate-700'
                        : 'text-slate-400'
                    }`}
                  >
                    {mission.description}
                  </p>
                </div>

                <div className="shrink-0 w-full md:w-auto">
                  <button
                    type="button"
                    disabled={isAccepted}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleAccept(mission);
                    }}
                    style={{
                      padding: '14px 32px',
                      borderRadius: '10px',
                      fontSize: '14px',
                      minWidth: '150px',
                    }}
                    className={`w-full md:w-auto font-mono font-bold tracking-wider transition-all duration-150 ${
                      isAccepted
                        ? 'bg-cyan-500/80 text-slate-950 shadow-[0_0_16px_rgba(6,182,212,0.3)] opacity-90 cursor-default'
                        : isDark
                          ? 'bg-slate-800 hover:bg-slate-700 hover:border-cyan-500/50 text-slate-200 border border-slate-700 cursor-pointer active:scale-95'
                          : 'bg-slate-200 hover:bg-slate-300 hover:border-cyan-600 text-slate-800 cursor-pointer active:scale-95'
                    }`}
                  >
                    {isAccepted ? t.acceptedMissionBtn : t.acceptMissionBtn}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
