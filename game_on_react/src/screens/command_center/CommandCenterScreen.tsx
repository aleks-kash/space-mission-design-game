import React, { useState, useEffect, useRef } from 'react';
import {
  AlertReport,
  CrewRole,
  CrewTaskState,
  EquipmentSpec,
  FolderId,
  MapLayer,
  ResourceItem,
  SciPriorityId,
} from './types';
import {
  buildRocketSpecForSystem,
  buildSatelliteSpecForPayload,
  CREW_MEMBERS,
  CYCLONE_PAYLOAD_BY_PRIORITY,
} from './gameData';
import { HeaderResources } from './HeaderResources';
import { SidebarFolders } from './SidebarFolders';
import { WeatherMapViewport } from './WeatherMapViewport';
import { AlertsView } from './AlertsView';
import { MissionView } from './MissionView';
import { MissionProgressView } from './MissionProgressView';
import { ConflictView } from './ConflictView';
import { CrewDock } from './CrewDock';
import { RadioFeedBlock, RadioMessage } from './RadioFeedBlock';

import { Language, translations } from './i18n';

interface CommandCenterScreenProps {
  onBackToMenu: () => void;
  isDarkTheme: boolean;
  language?: Language;
}

const INITIAL_RADIO_MESSAGES: RadioMessage[] = [
  {
    id: 'msg-1',
    senderRole: 'CMD',
    senderName: 'Руководитель',
    text: 'Центр управления готов. Ожидается выбор целевой орбитальной миссии.',
    time: '11:40',
    accentColor: 'bg-blue-900/60 text-blue-300 border border-blue-500/40',
  },
];

// Случайная задержка от 10 до 20 секунд (включительно)
const getRandomDurationSec = () => Math.floor(Math.random() * 11) + 10;

const getNowTimeStr = () =>
  new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });

export const CommandCenterScreen: React.FC<CommandCenterScreenProps> = ({
  onBackToMenu,
  isDarkTheme,
  language = 'en',
}) => {
  const t = translations[language];
  const [activeCrewId, setActiveCrewId] = useState<CrewRole>('cmd');
  const [activeFolder, setActiveFolder] = useState<FolderId>('mission');
  const [activeMapLayer, setActiveMapLayer] = useState<MapLayer>('isotopes');
  const [activePopoverSlot, setActivePopoverSlot] = useState<number | null>(null);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(false);
  const [isCrewMinimized, setIsCrewMinimized] = useState<boolean>(false);
  const [radioMessages, setRadioMessages] = useState<RadioMessage[]>(INITIAL_RADIO_MESSAGES);

  // Финансовый баланс и доверие ЦУП (можно уходить в долг)
  const [budgetCr, setBudgetCr] = useState<number>(4850000);
  const [trustPercent, setTrustPercent] = useState<number>(92);

  // Название принятой миссии (при старте пустое)
  const [acceptedMissionTitle, setAcceptedMissionTitle] = useState<string | null>(null);

  // Открыто ли меню заданий Ученого над доком экипажа
  const [isSciSelectOpen, setIsSciSelectOpen] = useState<boolean>(false);

  // Состояния утвержденных этапов прогресса миссии
  const [acceptedPayload, setAcceptedPayload] = useState<EquipmentSpec | null>(null);
  const [acceptedSatellite, setAcceptedSatellite] = useState<EquipmentSpec | null>(null);
  const [acceptedRocket, setAcceptedRocket] = useState<EquipmentSpec | null>(null);

  // Входящие инженерные отчеты в разделе «Оповещения»
  const [alertReports, setAlertReports] = useState<AlertReport[]>([]);
  const [selectedReportId, setSelectedReportId] = useState<string | null>(null);

  // Таймеры задач специалистов (крутилка 10–20 сек)
  const [crewTasks, setCrewTasks] = useState<Record<CrewRole, CrewTaskState>>({
    cmd: { isWorking: false, label: '', remainingSec: 0, totalSec: 0 },
    sci: { isWorking: false, label: '', remainingSec: 0, totalSec: 0 },
    nav: { isWorking: false, label: '', remainingSec: 0, totalSec: 0 },
    eng: { isWorking: false, label: '', remainingSec: 0, totalSec: 0 },
  });

  // Хранилище отложенных колбэков по завершению таймеров
  const taskCallbacksRef = useRef<Partial<Record<CrewRole, () => void>>>({});

  // Тик каждую секунду для активных задач NPC
  useEffect(() => {
    const interval = setInterval(() => {
      setCrewTasks((prev) => {
        let changed = false;
        const next: Record<CrewRole, CrewTaskState> = { ...prev };

        (['sci', 'eng', 'nav'] as CrewRole[]).forEach((role) => {
          const t = prev[role];
          if (t.isWorking) {
            changed = true;
            if (t.remainingSec <= 1) {
              next[role] = { isWorking: false, label: '', remainingSec: 0, totalSec: 0 };
              const cb = taskCallbacksRef.current[role];
              if (cb) {
                delete taskCallbacksRef.current[role];
                setTimeout(cb, 0);
              }
            } else {
              next[role] = { ...t, remainingSec: t.remainingSec - 1 };
            }
          }
        });

        return changed ? next : prev;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const appendRadioMessage = (
    senderRole: 'CMD' | 'SCI' | 'NAV' | 'ENG',
    senderName: string,
    text: string,
    alertReportId?: string
  ) => {
    const accentColor =
      senderRole === 'CMD'
        ? 'bg-blue-900/60 text-blue-300 border border-blue-500/40'
        : senderRole === 'SCI'
          ? 'bg-emerald-900/60 text-emerald-300 border border-emerald-500/40'
          : senderRole === 'NAV'
            ? 'bg-purple-900/60 text-purple-300 border border-purple-500/40'
            : 'bg-amber-900/60 text-amber-300 border border-amber-500/40';

    setRadioMessages((prev) => [
      ...prev,
      {
        id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        senderRole,
        senderName,
        text,
        time: getNowTimeStr(),
        accentColor,
        alertReportId,
      },
    ]);
  };

  // Запуск задачи для любого NPC со случайным временем 10–20 сек
  const startNpcTask = (role: CrewRole, label: string, onComplete: () => void) => {
    const duration = getRandomDurationSec();
    taskCallbacksRef.current[role] = onComplete;
    setCrewTasks((prev) => ({
      ...prev,
      [role]: {
        isWorking: true,
        label,
        remainingSec: duration,
        totalSec: duration,
      },
    }));
  };

  // 1. Постановка ТЗ Ученому из селекта
  const handleAssignSciPriority = (priority: SciPriorityId) => {
    setIsSciSelectOpen(false);

    const priorityNames: Record<SciPriorityId, string> = {
      accuracy: 'Максимальная точность зондирования (98%)',
      compact: 'Ультракомпактный форм-фактор (мин. вес)',
      balance: 'Оптимальный баланс цены и качества',
    };

    appendRadioMessage(
      'SCI',
      'Ученый',
      `Принято ТЗ: «${priorityNames[priority]}». Подбираю научный прибор для миссии «${acceptedMissionTitle}»...`
    );

    startNpcTask('sci', 'Подбор научного прибора', () => {
      const spec = CYCLONE_PAYLOAD_BY_PRIORITY[priority];
      const reportId = `rep-sci-${Date.now()}`;

      const newReport: AlertReport = {
        id: reportId,
        senderRole: 'SCI',
        senderName: 'Ученый',
        time: getNowTimeStr(),
        title: `Отчет по прибору: ${spec.name}`,
        subtitle: spec.summary,
        priorityLabel: priorityNames[priority],
        spec,
        status: 'pending',
      };

      setAlertReports((prev) => [
        newReport,
        ...prev.filter((r) => !(r.spec.category === 'payload' && r.status === 'pending')),
      ]);
      setSelectedReportId(reportId);

      appendRadioMessage(
        'SCI',
        'Ученый',
        `Прибор подобран: «${spec.name}». Нажмите на это сообщение, чтобы изучить отчет и принять решение.`,
        reportId
      );
    });
  };

  // 2. Автоматический запуск проектирования спутника Инженером после принятия прибора
  const triggerEngineerSatelliteTask = (payloadSpec: EquipmentSpec) => {
    appendRadioMessage(
      'ENG',
      'Инженер',
      `Получена спецификация прибора (${payloadSpec.massKg} кг, ${payloadSpec.powerW} Вт). Проектирую спутниковую платформу...`
    );

    startNpcTask('eng', 'Расчет спутниковой платформы', () => {
      const satSpec = buildSatelliteSpecForPayload(payloadSpec);
      const reportId = `rep-eng-${Date.now()}`;

      const newReport: AlertReport = {
        id: reportId,
        senderRole: 'ENG',
        senderName: 'Бортовой инженер',
        time: getNowTimeStr(),
        title: `Платформа КА: ${satSpec.name}`,
        subtitle: satSpec.summary,
        priorityLabel: `Адаптация под прибор (${payloadSpec.massKg} кг / ${payloadSpec.powerW} Вт)`,
        spec: satSpec,
        status: 'pending',
      };

      setAlertReports((prev) => [newReport, ...prev]);
      setSelectedReportId(reportId);

      appendRadioMessage(
        'ENG',
        'Инженер',
        `Платформа «${satSpec.name}» рассчитана! Нажмите здесь, чтобы открыть отчет в Оповещениях.`,
        reportId
      );
    });
  };

  // 3. Автоматический запуск подбора ракеты Баллистиком после принятия спутника
  const triggerNavigatorRocketTask = (payloadSpec: EquipmentSpec, satSpec: EquipmentSpec) => {
    const totalMass = +(payloadSpec.massKg + satSpec.massKg).toFixed(1);
    appendRadioMessage(
      'NAV',
      'Баллистик',
      `Спутник утвержден (общая масса ${totalMass} кг). Подбираю американскую РН (NASA Launch Services: Мыс Канаверал / о. Уоллопс)...`
    );

    startNpcTask('nav', 'Подбор ракеты-носителя NASA', () => {
      const rocketSpec = buildRocketSpecForSystem(payloadSpec, satSpec);
      const reportId = `rep-nav-${Date.now()}`;

      const newReport: AlertReport = {
        id: reportId,
        senderRole: 'NAV',
        senderName: 'Баллистик',
        time: getNowTimeStr(),
        title: `Ракета-носитель: ${rocketSpec.name}`,
        subtitle: rocketSpec.summary,
        priorityLabel: `Выведение массы ${totalMass} кг (${rocketSpec.orbitSpec})`,
        spec: rocketSpec,
        status: 'pending',
      };

      setAlertReports((prev) => [newReport, ...prev]);
      setSelectedReportId(reportId);

      appendRadioMessage(
        'NAV',
        'Баллистик',
        `Ракета-носитель подобрана! Нажмите на сообщение для финального утверждения в Оповещениях.`,
        reportId
      );
    });
  };

  // Принятие отчета в Оповещениях
  const handleAcceptReport = (report: AlertReport) => {
    if (report.status !== 'pending') return;

    // Обновляем статус отчета
    setAlertReports((prev) =>
      prev.map((r) => (r.id === report.id ? { ...r, status: 'accepted' } : r))
    );

    // Списываем бюджет в долларах США (разрешено уходить в минус / в долг со снижением доверия)
    const nextBudget = budgetCr - report.spec.costCr;
    setBudgetCr(nextBudget);

    if (nextBudget < 0) {
      const nextTrust = Math.max(25, trustPercent - 14);
      setTrustPercent(nextTrust);
      appendRadioMessage(
        'CMD',
        'Руководитель',
        `Оборудование оплачено за счет кредитной линии NASA HQ (Долг: -$${Math.abs(nextBudget).toLocaleString('en-US')}). Доверие снижено до ${nextTrust}%.`
      );
    }

    // Сохраняем в соответствующий слот прогресса и запускаем следующий этап автоматически
    if (report.spec.category === 'payload') {
      setAcceptedPayload(report.spec);
      setActiveFolder('mission_progress');
      triggerEngineerSatelliteTask(report.spec);
    } else if (report.spec.category === 'satellite') {
      setAcceptedSatellite(report.spec);
      setActiveFolder('mission_progress');
      if (acceptedPayload) {
        triggerNavigatorRocketTask(acceptedPayload, report.spec);
      }
    } else if (report.spec.category === 'rocket') {
      setAcceptedRocket(report.spec);
      setActiveFolder('mission_progress');
      appendRadioMessage(
        'CMD',
        'Руководитель',
        `Все 3 этапа миссии «${acceptedMissionTitle}» успешно укомплектованы (Готовность 100%)! Аппарат готов к пуску со стартового комплекса США.`
      );
    }
  };

  // Отклонение отчета в Оповещениях
  const handleRejectReport = (report: AlertReport) => {
    setAlertReports((prev) =>
      prev.map((r) => (r.id === report.id ? { ...r, status: 'rejected' } : r))
    );

    if (report.spec.category === 'payload') {
      appendRadioMessage(
        'CMD',
        'Руководитель',
        `Отчет по прибору «${report.spec.name}» отклонен. Выберите новое ТЗ во вкладке Ученого.`
      );
      setIsSciSelectOpen(true);
    } else {
      appendRadioMessage(
        'CMD',
        'Руководитель',
        `Спецификация «${report.spec.name}» отправлена на пересмотр.`
      );
    }
  };

  // Клик по сообщению в Радиоэфире перекидывает в Оповещения и сразу открывает нужный отчет
  const handleClickRadioMessage = (msg: RadioMessage) => {
    if (msg.alertReportId) {
      setSelectedReportId(msg.alertReportId);
      setActiveFolder('alerts');
      setIsSciSelectOpen(false);
    }
  };

  const handleSelectCrew = (id: CrewRole) => {
    setActiveCrewId(id);
    setActivePopoverSlot(null);
    setIsSciSelectOpen(false);
  };

  const handleTogglePopover = (slotIndex: number) => {
    setActivePopoverSlot((prev) => (prev === slotIndex ? null : slotIndex));
  };

  // Обработка принятия миссии: сохраняем название и переключаем на 'mission_progress'
  const handleAcceptMission = (title: string) => {
    setAcceptedMissionTitle(title);
    setActiveFolder('mission_progress');
    appendRadioMessage(
      'CMD',
      'Руководитель',
      `Утверждена миссия «${title}». Нажмите на вкладку «УЧЕНЫЙ» внизу, чтобы поручить подбор научного прибора.`
    );
  };

  const currentCrew = CREW_MEMBERS[activeCrewId];

  // Динамически подставляем актуальный Бюджет в долларах США (включая долг) и Доверие
  const dynamicResources: ResourceItem[] = currentCrew.resources.map((res) => {
    if (res.id === 'budget') {
      const isDebt = budgetCr < 0;
      const formatted = `${isDebt ? '-' : ''}$${Math.abs(budgetCr).toLocaleString('en-US')}`;
      return {
        ...res,
        value: formatted,
        subValue: isDebt ? 'В ДОЛГ [КРЕДИТ]' : '-$120K/МЕС',
        isWarning: isDebt,
        isPositive: !isDebt,
        popoverDetails: [
          {
            label: 'Текущий баланс миссии:',
            value: `${formatted} USD`,
            color: isDebt ? 'text-rose-400' : 'text-emerald-400',
          },
          {
            label: 'Статус счета:',
            value: isDebt ? 'Дефицит (Кредит NASA HQ)' : 'Профицит бюджета',
            color: isDebt ? 'text-amber-400' : 'text-cyan-400',
          },
          ...res.popoverDetails.slice(1),
        ],
      };
    }
    if (res.id === 'trust') {
      const isLow = trustPercent < 80;
      return {
        ...res,
        value: `${trustPercent}%`,
        subValue: isLow ? '[СНИЖЕНО]' : '[ВЫСОКОЕ]',
        isWarning: isLow,
        isPositive: !isLow,
      };
    }
    return res;
  });

  const pendingAlertsCount = alertReports.filter((r) => r.status === 'pending').length;

  const hasPendingReportForCategory = (cat: 'payload' | 'satellite' | 'rocket') =>
    alertReports.some((r) => r.spec.category === cat && r.status === 'pending');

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
      {/* 1. Верхняя статусная панель ресурсов */}
      <HeaderResources
        missionName={acceptedMissionTitle ? `${t.missionPrefix}: «${acceptedMissionTitle}»` : ''}
        badgeText={currentCrew.badge}
        resources={dynamicResources}
        activePopoverSlot={activePopoverSlot}
        onTogglePopover={handleTogglePopover}
        onClosePopover={() => setActivePopoverSlot(null)}
        isDark={isDarkTheme}
        onBackToMenu={onBackToMenu}
        menuButtonLabel={t.menuButton}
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
          onSelectFolder={(folder) => {
            setActiveFolder(folder);
            setIsSciSelectOpen(false);
          }}
          isCollapsed={isSidebarCollapsed}
          onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
          isDark={isDarkTheme}
          alertsCount={pendingAlertsCount}
          language={language}
          radioFeedNode={
            <RadioFeedBlock
              messages={radioMessages}
              isDark={isDarkTheme}
              isCollapsed={isSidebarCollapsed}
              onClickMessage={handleClickRadioMessage}
              openAlertLabel={t.radioOpenAlert}
              radioTitleLabel={t.radioTitle}
              onlineLabel={t.radioOnline}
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

          {activeFolder === 'alerts' && (
            <AlertsView
              isDark={isDarkTheme}
              reports={alertReports}
              selectedReportId={selectedReportId}
              onSelectReport={setSelectedReportId}
              onAcceptReport={handleAcceptReport}
              onRejectReport={handleRejectReport}
              currentBudgetCr={budgetCr}
              language={language}
            />
          )}

          {activeFolder === 'mission' && (
            <MissionView
              isDark={isDarkTheme}
              acceptedMissionTitle={acceptedMissionTitle}
              onAcceptMission={handleAcceptMission}
              language={language}
            />
          )}

          {activeFolder === 'mission_progress' && (
            <MissionProgressView
              isDark={isDarkTheme}
              acceptedMissionTitle={acceptedMissionTitle}
              onGoToSelectMission={() => setActiveFolder('mission')}
              acceptedPayload={acceptedPayload}
              acceptedSatellite={acceptedSatellite}
              acceptedRocket={acceptedRocket}
              crewTasks={crewTasks}
              onOpenSciMenu={() => setIsSciSelectOpen(true)}
              onGoToAlerts={() => setActiveFolder('alerts')}
              hasPendingReportForCategory={hasPendingReportForCategory}
              language={language}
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
            acceptedMissionTitle={acceptedMissionTitle}
            crewTasks={crewTasks}
            isSciSelectOpen={isSciSelectOpen}
            onToggleSciSelect={() => setIsSciSelectOpen((prev) => !prev)}
            onAssignSciPriority={handleAssignSciPriority}
            hasAcceptedPayload={Boolean(acceptedPayload)}
            hasPendingSciReport={hasPendingReportForCategory('payload')}
            language={language}
          />
        </main>
      </div>
    </div>
  );
};

export default CommandCenterScreen;
