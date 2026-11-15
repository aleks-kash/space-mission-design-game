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
  getCyclonePayloads,
  getLocalizedCrewMembers,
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

// Random duration between 10 and 20 seconds (inclusive)
const getRandomDurationSec = () => Math.floor(Math.random() * 11) + 10;

const getNowTimeStr = () =>
  new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });

export const CommandCenterScreen: React.FC<CommandCenterScreenProps> = ({
  onBackToMenu,
  isDarkTheme,
  language = 'en',
}) => {
  const t = translations[language];
  const isRu = language === 'ru';
  const crewMembers = getLocalizedCrewMembers(language);

  const [activeCrewId, setActiveCrewId] = useState<CrewRole>('cmd');
  const [activeFolder, setActiveFolder] = useState<FolderId>('mission');
  const [activeMapLayer, setActiveMapLayer] = useState<MapLayer>('isotopes');
  const [activePopoverSlot, setActivePopoverSlot] = useState<number | null>(null);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(false);
  const [isCrewMinimized, setIsCrewMinimized] = useState<boolean>(false);

  const initialRadioMessage: RadioMessage = {
    id: 'msg-1',
    senderRole: 'CMD',
    senderName: crewMembers.cmd.name,
    text: isRu
      ? 'Центр управления готов. Ожидается выбор целевой орбитальной миссии.'
      : 'Mission Control Center ready. Awaiting orbital mission selection.',
    time: '11:40',
    accentColor: 'bg-blue-900/60 text-blue-300 border border-blue-500/40',
  };

  const [radioMessages, setRadioMessages] = useState<RadioMessage[]>([initialRadioMessage]);

  // Financial balance and NASA Trust (debt/overdraft allowed)
  const [budgetCr, setBudgetCr] = useState<number>(4850000);
  const [trustPercent, setTrustPercent] = useState<number>(92);

  // Accepted mission title
  const [acceptedMissionTitle, setAcceptedMissionTitle] = useState<string | null>(null);

  // Scientist menu toggle
  const [isSciSelectOpen, setIsSciSelectOpen] = useState<boolean>(false);

  // Accepted mission milestone equipment specs
  const [acceptedPayload, setAcceptedPayload] = useState<EquipmentSpec | null>(null);
  const [acceptedSatellite, setAcceptedSatellite] = useState<EquipmentSpec | null>(null);
  const [acceptedRocket, setAcceptedRocket] = useState<EquipmentSpec | null>(null);

  // Incoming engineering reports
  const [alertReports, setAlertReports] = useState<AlertReport[]>([]);
  const [selectedReportId, setSelectedReportId] = useState<string | null>(null);

  // Specialist task timers (10–20s)
  const [crewTasks, setCrewTasks] = useState<Record<CrewRole, CrewTaskState>>({
    cmd: { isWorking: false, label: '', remainingSec: 0, totalSec: 0 },
    sci: { isWorking: false, label: '', remainingSec: 0, totalSec: 0 },
    nav: { isWorking: false, label: '', remainingSec: 0, totalSec: 0 },
    eng: { isWorking: false, label: '', remainingSec: 0, totalSec: 0 },
  });

  // Callbacks storage for finished timers
  const taskCallbacksRef = useRef<Partial<Record<CrewRole, () => void>>>({});

  // 1-second interval tick for active NPC tasks
  useEffect(() => {
    const interval = setInterval(() => {
      setCrewTasks((prev) => {
        let changed = false;
        const next: Record<CrewRole, CrewTaskState> = { ...prev };

        (['sci', 'eng', 'nav'] as CrewRole[]).forEach((role) => {
          const tState = prev[role];
          if (tState.isWorking) {
            changed = true;
            if (tState.remainingSec <= 1) {
              next[role] = { isWorking: false, label: '', remainingSec: 0, totalSec: 0 };
              const cb = taskCallbacksRef.current[role];
              if (cb) {
                delete taskCallbacksRef.current[role];
                setTimeout(cb, 0);
              }
            } else {
              next[role] = { ...tState, remainingSec: tState.remainingSec - 1 };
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

  // Dispatch NPC task with random 10–20 sec duration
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

  // 1. Assign directive to Scientist
  const handleAssignSciPriority = (priority: SciPriorityId) => {
    setIsSciSelectOpen(false);

    const priorityNames: Record<SciPriorityId, string> = {
      accuracy: isRu ? 'Максимальная точность зондирования (98%)' : 'Maximum Sounding Precision (98%)',
      compact: isRu ? 'Ультракомпактный форм-фактор (мин. вес)' : 'Ultra-Compact Form Factor (Min Weight)',
      balance: isRu ? 'Оптимальный баланс цены и качества' : 'Optimal Cost & Fidelity Balance',
    };

    const taskLabel = isRu ? 'Подбор научного прибора' : 'Simulating Science Instrument';

    appendRadioMessage(
      'SCI',
      crewMembers.sci.name,
      isRu
        ? `Принято ТЗ: «${priorityNames[priority]}». Подбираю научный прибор для миссии «${acceptedMissionTitle}»...`
        : `Directive confirmed: "${priorityNames[priority]}". Sizing scientific instrument for mission "${acceptedMissionTitle}"...`
    );

    startNpcTask('sci', taskLabel, () => {
      const payloads = getCyclonePayloads(language);
      const spec = payloads[priority];
      const reportId = `rep-sci-${Date.now()}`;

      const newReport: AlertReport = {
        id: reportId,
        senderRole: 'SCI',
        senderName: crewMembers.sci.name,
        time: getNowTimeStr(),
        title: isRu ? `Отчет по прибору: ${spec.name}` : `Payload Report: ${spec.name}`,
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
        crewMembers.sci.name,
        isRu
          ? `Прибор подобран: «${spec.name}». Нажмите на это сообщение, чтобы изучить отчет и принять решение.`
          : `Instrument configured: "${spec.name}". Click this message to review report and approve.`,
        reportId
      );
    });
  };

  // 2. Automated Engineer Satellite Bus task after payload acceptance
  const triggerEngineerSatelliteTask = (payloadSpec: EquipmentSpec) => {
    appendRadioMessage(
      'ENG',
      crewMembers.eng.name,
      isRu
        ? `Получена спецификация прибора (${payloadSpec.massKg} кг, ${payloadSpec.powerW} Вт). Проектирую спутниковую платформу...`
        : `Received payload specifications (${payloadSpec.massKg} kg, ${payloadSpec.powerW} W). Designing spacecraft bus...`
    );

    const taskLabel = isRu ? 'Расчет спутниковой платформы' : 'Calculating Spacecraft Bus';

    startNpcTask('eng', taskLabel, () => {
      const satSpec = buildSatelliteSpecForPayload(payloadSpec, language);
      const reportId = `rep-eng-${Date.now()}`;

      const newReport: AlertReport = {
        id: reportId,
        senderRole: 'ENG',
        senderName: crewMembers.eng.name,
        time: getNowTimeStr(),
        title: isRu ? `Платформа КА: ${satSpec.name}` : `Spacecraft Bus: ${satSpec.name}`,
        subtitle: satSpec.summary,
        priorityLabel: isRu
          ? `Адаптация под прибор (${payloadSpec.massKg} кг / ${payloadSpec.powerW} Вт)`
          : `Payload Integration (${payloadSpec.massKg} kg / ${payloadSpec.powerW} W)`,
        spec: satSpec,
        status: 'pending',
      };

      setAlertReports((prev) => [newReport, ...prev]);
      setSelectedReportId(reportId);

      appendRadioMessage(
        'ENG',
        crewMembers.eng.name,
        isRu
          ? `Платформа «${satSpec.name}» рассчитана! Нажмите здесь, чтобы открыть отчет в Оповещениях.`
          : `Bus design "${satSpec.name}" complete! Click here to review report in Alerts.`,
        reportId
      );
    });
  };

  // 3. Automated Navigator Launch Vehicle task after satellite acceptance
  const triggerNavigatorRocketTask = (payloadSpec: EquipmentSpec, satSpec: EquipmentSpec) => {
    const totalMass = +(payloadSpec.massKg + satSpec.massKg).toFixed(1);
    appendRadioMessage(
      'NAV',
      crewMembers.nav.name,
      isRu
        ? `Спутник утвержден (общая масса ${totalMass} кг). Подбираю американскую РН (NASA Launch Services: Мыс Канаверал / о. Уоллопс)...`
        : `Satellite confirmed (${totalMass} kg total mass). Matching US launch vehicle (NASA LSP: Cape Canaveral / Wallops)...`
    );

    const taskLabel = isRu ? 'Подбор ракеты-носителя NASA' : 'Matching NASA Launch Vehicle';

    startNpcTask('nav', taskLabel, () => {
      const rocketSpec = buildRocketSpecForSystem(payloadSpec, satSpec, language);
      const reportId = `rep-nav-${Date.now()}`;

      const newReport: AlertReport = {
        id: reportId,
        senderRole: 'NAV',
        senderName: crewMembers.nav.name,
        time: getNowTimeStr(),
        title: isRu ? `Ракета-носитель: ${rocketSpec.name}` : `Launch Vehicle: ${rocketSpec.name}`,
        subtitle: rocketSpec.summary,
        priorityLabel: isRu
          ? `Выведение массы ${totalMass} кг (${rocketSpec.orbitSpec})`
          : `Orbital Insertion for ${totalMass} kg (${rocketSpec.orbitSpec})`,
        spec: rocketSpec,
        status: 'pending',
      };

      setAlertReports((prev) => [newReport, ...prev]);
      setSelectedReportId(reportId);

      appendRadioMessage(
        'NAV',
        crewMembers.nav.name,
        isRu
          ? `Ракета-носитель подобрана! Нажмите на сообщение для финального утверждения в Оповещениях.`
          : `Launch vehicle solution ready! Click message to finalize approval in Alerts.`,
        reportId
      );
    });
  };

  // Accept report in Alerts
  const handleAcceptReport = (report: AlertReport) => {
    if (report.status !== 'pending') return;

    setAlertReports((prev) =>
      prev.map((r) => (r.id === report.id ? { ...r, status: 'accepted' } : r))
    );

    const nextBudget = budgetCr - report.spec.costCr;
    setBudgetCr(nextBudget);

    if (nextBudget < 0) {
      const nextTrust = Math.max(25, trustPercent - 14);
      setTrustPercent(nextTrust);
      appendRadioMessage(
        'CMD',
        crewMembers.cmd.name,
        isRu
          ? `Оборудование оплачено за счет кредитной линии NASA HQ (Долг: -$${Math.abs(nextBudget).toLocaleString('en-US')}). Доверие снижено до ${nextTrust}%.`
          : `Hardware procured via NASA HQ deficit credit line (Overdraft: -$${Math.abs(nextBudget).toLocaleString('en-US')}). Trust penalized to ${nextTrust}%.`
      );
    }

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
        crewMembers.cmd.name,
        isRu
          ? `Все 3 этапа миссии «${acceptedMissionTitle}» успешно укомплектованы (Готовность 100%)! Аппарат готов к пуску со стартового комплекса США.`
          : `All 3 phases for mission "${acceptedMissionTitle}" completed (100% Flight Readiness)! Spacecraft ready for US launch pad integration.`
      );
    }
  };

  // Reject report in Alerts
  const handleRejectReport = (report: AlertReport) => {
    setAlertReports((prev) =>
      prev.map((r) => (r.id === report.id ? { ...r, status: 'rejected' } : r))
    );

    if (report.spec.category === 'payload') {
      appendRadioMessage(
        'CMD',
        crewMembers.cmd.name,
        isRu
          ? `Отчет по прибору «${report.spec.name}» отклонен. Выберите новое ТЗ во вкладке Ученого.`
          : `Report for payload "${report.spec.name}" rejected. Select new directive in Scientist tab.`
      );
      setIsSciSelectOpen(true);
    } else {
      appendRadioMessage(
        'CMD',
        crewMembers.cmd.name,
        isRu
          ? `Спецификация «${report.spec.name}» отправлена на пересмотр.`
          : `Specification "${report.spec.name}" sent back for revision.`
      );
    }
  };

  // Click on radio feed message routes directly to Alerts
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

  const handleAcceptMission = (title: string) => {
    setAcceptedMissionTitle(title);
    setActiveFolder('mission_progress');
    appendRadioMessage(
      'CMD',
      crewMembers.cmd.name,
      isRu
        ? `Утверждена миссия «${title}». Нажмите на вкладку «УЧЕНЫЙ» внизу, чтобы поручить подбор научного прибора.`
        : `Confirmed mission "${title}". Click the "SCIENTIST" tab below to assign payload selection.`
    );
  };

  const currentCrew = crewMembers[activeCrewId];

  // Dynamic header resources with localized USD formatting and status labels
  const dynamicResources: ResourceItem[] = currentCrew.resources.map((res) => {
    if (res.id === 'budget') {
      const isDebt = budgetCr < 0;
      const formatted = `${isDebt ? '-' : ''}$${Math.abs(budgetCr).toLocaleString('en-US')}`;
      return {
        ...res,
        label: t.budgetLabel,
        value: formatted,
        subValue: isDebt ? t.inDebtWarning : (isRu ? '-$120K/МЕС' : '-$120K/MO'),
        isWarning: isDebt,
        isPositive: !isDebt,
        popoverDetails: [
          {
            label: isRu ? 'Текущий баланс миссии:' : 'Active Mission Allocation:',
            value: `${formatted} USD`,
            color: isDebt ? 'text-rose-400' : 'text-emerald-400',
          },
          {
            label: isRu ? 'Статус счета:' : 'Account Status:',
            value: isDebt
              ? (isRu ? 'Дефицит (Кредит NASA HQ)' : 'Deficit (NASA HQ Credit)')
              : (isRu ? 'Профицит бюджета' : 'Budget Surplus'),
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
        label: t.trustLabel,
        value: `${trustPercent}%`,
        subValue: isLow ? (isRu ? '[СНИЖЕНО]' : '[LOW]') : (isRu ? '[ВЫСОКОЕ]' : '[HIGH]'),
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
      {/* 1. Top Header Resources Bar */}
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

      {/* 2. Central Workspace Area */}
      <div
        className="flex-1 flex overflow-hidden gap-4"
        style={{
          paddingLeft: '20px',
          paddingRight: '20px',
          paddingBottom: '20px',
          paddingTop: '20px',
        }}
      >
        {/* Sidebar Navigation Folders + Bottom Left Radio Feed */}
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

        {/* Selected Folder Content */}
        <main className="flex-1 flex flex-col gap-3 min-w-0 overflow-hidden">
          {activeFolder === 'weather' && (
            <WeatherMapViewport
              activeLayer={activeMapLayer}
              onSelectLayer={setActiveMapLayer}
              telemetry={{
                windSpeed: isRu ? '12.4 м/с [СЗ]' : '12.4 m/s [NW]',
                turbulence: isRu ? 'НИЗКАЯ / 4.8%' : 'LOW / 4.8%',
                windShear: isRu ? 'Сектор А-1: 34 м/с' : 'Sector A-1: 34 m/s',
                ionDensity: '1.42 × 10⁸',
              }}
              isDark={isDarkTheme}
              language={language}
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

          {activeFolder === 'conflict' && <ConflictView isDark={isDarkTheme} language={language} />}

          {/* 3. Lower Crew Dock */}
          <CrewDock
            crewList={Object.values(crewMembers)}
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
