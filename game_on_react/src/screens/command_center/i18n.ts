export type Language = 'en' | 'ru';

export const LANGUAGE_STORAGE_KEY = 'aurora7_language';

export interface Translations {
  // Main Menu
  menuSubtitle: string;
  menuStartCommandCenter: string;
  menuCoop: string;
  menuLoadGame: string;
  menuComingSoonBadge: string;
  menuOpenSettings: string;
  menuVersion: string;

  // Settings
  settingsTitle: string;
  settingsLanguage: string;
  settingsLanguageHint: string;
  settingsTheme: string;
  settingsThemeHint: string;
  settingsThemeDark: string;
  settingsThemeLight: string;
  settingsScale: string;
  settingsScaleHint: string;
  settingsReset: string;
  settingsBackToMenu: string;

  // Header
  menuButton: string;
  missionPrefix: string;
  defaultMissionTitle: string;
  budgetLabel: string;
  trustLabel: string;
  windowLabel: string;
  contractsLabel: string;
  inDebtWarning: string;

  // Sidebar Folders
  folderAlerts: string;
  folderWeather: string;
  folderMission: string;
  folderMissionSelect: string;
  folderMissionProgress: string;
  folderConflict: string;
  radioOnline: string;
  radioTitle: string;
  radioOpenAlert: string;

  // Crew Dock
  crewCmd: string;
  crewSci: string;
  crewNav: string;
  crewEng: string;
  crewDockToggleExpand: string;
  crewDockToggleCollapse: string;
  crewPill: string;
  closeButton: string;
  assignButton: string;

  // Sci Popup
  sciPopupTitle: string;
  sciPopupSubtitleNoMission: string;
  sciPopupWorking: string;
  sciPopupWorkingHint: string;
  sciPopupAlreadyAccepted: string;
  sciPopupChoosePrompt: string;
  sciReplacePendingWarning: string;
  sciPriorityAccuracyTitle: string;
  sciPriorityAccuracyDesc: string;
  sciPriorityAccuracyTag: string;
  sciPriorityCompactTitle: string;
  sciPriorityCompactDesc: string;
  sciPriorityCompactTag: string;
  sciPriorityBalanceTitle: string;
  sciPriorityBalanceDesc: string;
  sciPriorityBalanceTag: string;

  // Mission Selection View
  missionSelectHeader: string;
  missionSelectedBadge: string;
  sectorLockedBadge: string;
  notAvailableOtherMissionBadge: string;
  acceptMissionBtn: string;
  acceptedMissionBtn: string;

  // Mission Progress View
  missionProgressHeader: string;
  emptyMissionTitle: string;
  emptyMissionDesc: string;
  goToSelectMissionBtn: string;
  progressReadinessLabel: string;
  currentProgramLabel: string;
  targetOrbitLabel: string;
  vehicleMassLabel: string;
  dataQualityLabel: string;
  massNotDefined: string;
  step01Title: string;
  step01Category: string;
  step01EmptyTitle: string;
  step01EmptyDesc: string;
  step01AssignBtn: string;
  step02Title: string;
  step02Category: string;
  step02EmptyTitle: string;
  step02EmptyDescWaiting: string;
  step02EmptyDescActive: string;
  step02WaitingStep1: string;
  step03Title: string;
  step03Category: string;
  step03EmptyTitle: string;
  step03EmptyDescWaiting: string;
  step03EmptyDescActive: string;
  step03WaitingStep2: string;
  completedBadge: string;
  openReportAlertsBtn: string;

  // Alerts View
  alertsHeaderTitle: string;
  alertsPendingLabel: string;
  alertsNoReportsTitle: string;
  alertsNoReportsDesc: string;
  alertNewBadge: string;
  alertAcceptedBadge: string;
  alertRejectedBadge: string;
  alertSpecHeader: string;
  alertMassLabel: string;
  alertVolumeLabel: string;
  alertPowerLabel: string;
  alertQualityLabel: string;
  alertCostLabel: string;
  alertDebtWarning: string;
  alertRejectBtn: string;
  alertAcceptBtn: string;
  alertStatusApproved: string;
  alertStatusRejected: string;

  // Hardware specs units
  massUnit: string;
  powerUnit: string;
  powerAutonomous: string;
}

export const translations: Record<Language, Translations> = {
  en: {
    // Main Menu
    menuSubtitle: 'Mission Operations & Flight Command',
    menuStartCommandCenter: '🚀 New Game (Singleplayer)',
    menuCoop: '👥 Cooperative Mode',
    menuLoadGame: '💾 Load Game',
    menuComingSoonBadge: 'COMING SOON',
    menuOpenSettings: '⚙️ Settings & Language',
    menuVersion: 'VERSION 0.1.0 • NASA EARTH VENTURE EDITION',

    // Settings
    settingsTitle: '⚙️ System Configuration',
    settingsLanguage: 'Interface Language',
    settingsLanguageHint: 'Language across all mission command terminals',
    settingsTheme: 'Interface Theme',
    settingsThemeHint: 'Theme across command center & displays',
    settingsThemeDark: '🌙 DARK',
    settingsThemeLight: '☀️ LIGHT',
    settingsScale: 'UI & Typography Scale',
    settingsScaleHint: 'Scales viewport text and control sizing',
    settingsReset: '🔄 Reset All Settings to Default',
    settingsBackToMenu: '← Back to Main Menu',

    // Header
    menuButton: 'MENU',
    missionPrefix: 'Mission',
    defaultMissionTitle: 'NASA CYCLONE COMMAND',
    budgetLabel: 'BUDGET',
    trustLabel: 'NASA TRUST',
    windowLabel: 'LAUNCH WINDOW',
    contractsLabel: 'CONTRACTS',
    inDebtWarning: 'DEFICIT [CREDIT]',

    // Sidebar Folders
    folderAlerts: 'Alerts',
    folderWeather: 'Weather',
    folderMission: 'Mission',
    folderMissionSelect: 'Select Mission',
    folderMissionProgress: 'Mission Progress',
    folderConflict: 'Conflict',
    radioOnline: 'ONLINE',
    radioTitle: 'RADIO NET',
    radioOpenAlert: '→ Open Report in Alerts',

    // Crew Dock
    crewCmd: 'Director',
    crewSci: 'Scientist',
    crewNav: 'Navigator',
    crewEng: 'Engineer',
    crewDockToggleExpand: 'Expand Crew Terminal',
    crewDockToggleCollapse: 'Collapse Crew Terminal',
    crewPill: 'CREW',
    closeButton: '✕ CLOSE',
    assignButton: 'Assign Directive →',

    // Sci Popup
    sciPopupTitle: 'Technical Directive: Scientific Payload',
    sciPopupSubtitleNoMission: 'Mission not selected',
    sciPopupWorking: 'Instrument laboratory simulation in progress...',
    sciPopupWorkingHint: 'Est. time remaining: ~{sec}s. Upon completion, telemetry will appear in Radio and Alerts.',
    sciPopupAlreadyAccepted: '✓ Scientific payload has been verified and commissioned.',
    sciPopupChoosePrompt: 'Select optimization criterion for tropical cyclone sounding (simulation takes 10–20 sec):',
    sciReplacePendingWarning: '* Selecting a new criterion will supersede the unconfirmed report in Alerts.',
    sciPriorityAccuracyTitle: 'Maximum Observation Accuracy',
    sciPriorityAccuracyDesc: 'Quality prioritized (98%). Resolves convective updrafts inside the hurricane eye wall; higher mass & cost.',
    sciPriorityAccuracyTag: 'QUALITY 98%',
    sciPriorityCompactTitle: 'Ultra-Compact Form Factor',
    sciPriorityCompactDesc: 'Minimum mass (2.8 kg) and power (7 W). Conserves payload budget and matches lightest CubeSat bus.',
    sciPriorityCompactTag: 'MASS 2.8 KG',
    sciPriorityBalanceTitle: 'Balanced Configuration (Cost / Quality)',
    sciPriorityBalanceDesc: '183 GHz scanning microwave radiometer (5.5 kg, 14 W). Benchmark for storm observation constellations.',
    sciPriorityBalanceTag: 'BALANCED 88%',

    // Mission Selection View
    missionSelectHeader: 'Mission Selection',
    missionSelectedBadge: 'SELECTED MISSION:',
    sectorLockedBadge: '[ SECTOR LOCKED // COMING SOON ]',
    notAvailableOtherMissionBadge: '[ UNAVAILABLE // OTHER MISSION ACTIVE ]',
    acceptMissionBtn: 'ACCEPT',
    acceptedMissionBtn: '✓ ACCEPTED',

    // Mission Progress View
    missionProgressHeader: 'Mission Progress',
    emptyMissionTitle: 'NO ACTIVE MISSION SELECTED',
    emptyMissionDesc: 'To begin configuring the launch vehicle, satellite bus, and science payload, accept a mission in the Select Mission tab.',
    goToSelectMissionBtn: 'Go to Mission Selection →',
    progressReadinessLabel: 'FLIGHT READINESS:',
    currentProgramLabel: 'ACTIVE CAMPAIGN',
    targetOrbitLabel: 'TARGET ORBIT',
    vehicleMassLabel: 'SPACECRAFT MASS',
    dataQualityLabel: 'DATA FIDELITY',
    massNotDefined: 'TBD',
    step01Title: 'STEP 01 // 02 SCI • SCIENCE INSTRUMENT',
    step01Category: 'SCIENTIFIC PAYLOAD',
    step01EmptyTitle: 'Target Science Instrument (Unassigned)',
    step01EmptyDesc: 'Click on the «SCIENTIST» tab in the lower dock or the button on the right to assign the cyclone observation payload directive.',
    step01AssignBtn: 'Assign to Scientist ▲',
    step02Title: 'STEP 02 // 04 ENG • FLIGHT ENGINEER',
    step02Category: 'SATELLITE BUS',
    step02EmptyTitle: 'Spacecraft Bus & Power Architecture',
    step02EmptyDescWaiting: 'Awaiting verified science payload specifications. After instrument acceptance, the bus task will automatically dispatch to the Flight Engineer.',
    step02EmptyDescActive: 'Engineer is sizing the satellite bus structure, solar array generation, and ADCS pointing based on payload demands.',
    step02WaitingStep1: '[ AWAITING STEP 01 ]',
    step03Title: 'STEP 03 // 03 NAV • FLIGHT NAVIGATOR',
    step03Category: 'LAUNCH VEHICLE',
    step03EmptyTitle: 'Launch Vehicle & Orbital Injection',
    step03EmptyDescWaiting: 'Awaiting verified satellite bus architecture. Once the bus is accepted, the Navigator will automatically compute booster staging and launch site trajectory.',
    step03EmptyDescActive: 'Navigator is computing launch vehicle performance, payload margins, and injection windows for total spacecraft wet mass.',
    step03WaitingStep2: '[ AWAITING STEP 02 ]',
    completedBadge: '✓ COMMISSIONED',
    openReportAlertsBtn: '📬 Open Report in Alerts →',

    // Alerts View
    alertsHeaderTitle: 'Alerts & Technical Engineering Reports',
    alertsPendingLabel: 'PENDING RESOLUTION:',
    alertsNoReportsTitle: 'NO INCOMING SPECIFICATIONS',
    alertsNoReportsDesc: 'Select «SCIENTIST» in the lower crew dock and dispatch an equipment selection directive for the active mission.',
    alertNewBadge: 'NEW',
    alertAcceptedBadge: '✓ ACCEPTED',
    alertRejectedBadge: 'REJECTED',
    alertSpecHeader: 'Equipment Technical Specifications & Subsystem Load',
    alertMassLabel: 'Mass (Weight):',
    alertVolumeLabel: 'Envelope Volume:',
    alertPowerLabel: 'Power Consumption:',
    alertQualityLabel: 'Observation Fidelity:',
    alertCostLabel: 'PRODUCTION & INTEGRATION COST (USD):',
    alertDebtWarning: '⚠️ Budget overrun: procurement will proceed as NASA HQ credit with a confidence penalty!',
    alertRejectBtn: '✕ Reject / Revise Directive',
    alertAcceptBtn: '✓ Accept Equipment',
    alertStatusApproved: '✓ HARDWARE APPROVED AND COMMITTED TO MISSION PROGRESS',
    alertStatusRejected: '✕ REPORT REJECTED BY MISSION DIRECTOR',

    // Hardware specs units
    massUnit: 'kg',
    powerUnit: 'W',
    powerAutonomous: 'Booster Autonomous',
  },
  ru: {
    // Main Menu
    menuSubtitle: 'Центр управления полетами',
    menuStartCommandCenter: '🚀 Новая игра (Одиночная)',
    menuCoop: '👥 Кооператив',
    menuLoadGame: '💾 Загрузить',
    menuComingSoonBadge: 'СКОРО',
    menuOpenSettings: '⚙️ Настройки и Язык',
    menuVersion: 'ВЕРСИЯ 0.1.0 • ИЗДАНИЕ NASA EARTH VENTURE',

    // Settings
    settingsTitle: '⚙️ Настройки Системы',
    settingsLanguage: 'Язык интерфейса',
    settingsLanguageHint: 'Язык всех терминалов командного центра',
    settingsTheme: 'Тема оформления',
    settingsThemeHint: 'Тема командного центра и экранов',
    settingsThemeDark: '🌙 ТЁМНАЯ',
    settingsThemeLight: '☀️ СВЕТЛАЯ',
    settingsScale: 'Масштаб текста и интерфейса',
    settingsScaleHint: 'Размер интерфейса и шрифтов',
    settingsReset: '🔄 Сбросить настройки по умолчанию',
    settingsBackToMenu: '← В Главное Меню',

    // Header
    menuButton: 'МЕНЮ',
    missionPrefix: 'Миссия',
    defaultMissionTitle: 'NASA ЦУП ЦИКЛОН',
    budgetLabel: 'БЮДЖЕТ',
    trustLabel: 'ДОВЕРИЕ ЦУП',
    windowLabel: 'ОКНО ЗАПУСКА',
    contractsLabel: 'КОНТРАКТЫ',
    inDebtWarning: 'В ДОЛГ [КРЕДИТ]',

    // Sidebar Folders
    folderAlerts: 'Оповещения',
    folderWeather: 'Погода',
    folderMission: 'Миссия',
    folderMissionSelect: 'Выбор миссия',
    folderMissionProgress: 'Прогресс миссии',
    folderConflict: 'Конфликт',
    radioOnline: 'ОНЛАЙН',
    radioTitle: 'РАДИОЭФИР',
    radioOpenAlert: '→ Открыть отчет в Оповещениях',

    // Crew Dock
    crewCmd: 'Руководитель',
    crewSci: 'Ученый',
    crewNav: 'Баллистик',
    crewEng: 'Бортовой инженер',
    crewDockToggleExpand: 'Развернуть карточки экипажа',
    crewDockToggleCollapse: 'Свернуть карточки экипажа',
    crewPill: 'ЭКИПАЖ',
    closeButton: '✕ ЗАКРЫТЬ',
    assignButton: 'Поручить →',

    // Sci Popup
    sciPopupTitle: 'Постановка ТЗ: Научный прибор',
    sciPopupSubtitleNoMission: 'Миссия не выбрана',
    sciPopupWorking: 'Идет лабораторное моделирование прибора...',
    sciPopupWorkingHint: 'Осталось ~{sec} сек. По завершении отчет поступит в Радиоэфир и Оповещения.',
    sciPopupAlreadyAccepted: '✓ Научный прибор для миссии уже утвержден и передан в разработку.',
    sciPopupChoosePrompt: 'Выберите критерий подбора аппаратуры для зондирования зарождающихся тропических ураганов (расчет займет 10–20 сек):',
    sciReplacePendingWarning: '* Новый выбор заменит текущий неподтвержденный отчет в Оповещениях.',
    sciPriorityAccuracyTitle: 'Максимальная точность зондирования',
    sciPriorityAccuracyDesc: 'Приоритет качества (98%). Позволяет видеть вертикальные вихри в ядре циклона, но тяжелый и дорогой.',
    sciPriorityAccuracyTag: 'КАЧЕСТВО 98%',
    sciPriorityCompactTitle: 'Ультракомпактный форм-фактор',
    sciPriorityCompactDesc: 'Минимальная масса (2.8 кг) и питание (7 Вт). Экономия бюджета и легкая спутниковая шина.',
    sciPriorityCompactTag: 'МАССА 2.8 КГ',
    sciPriorityBalanceTitle: 'Оптимальный баланс (Цена / Качество)',
    sciPriorityBalanceDesc: 'Микроволновый радиометр 183 ГГц (5.5 кг, 14 Вт). Стандарт малых спутников мониторинга штормов.',
    sciPriorityBalanceTag: 'БАЛАНС 88%',

    // Mission Selection View
    missionSelectHeader: 'Выбор миссии',
    missionSelectedBadge: 'ВЫБРАННАЯ МИССИЯ:',
    sectorLockedBadge: '[ СЕКТОР ЗАКРЫТ // СКОРО ]',
    notAvailableOtherMissionBadge: '[ НЕДОСТУПНО // ВЫБРАНА ДРУГАЯ МИССИЯ ]',
    acceptMissionBtn: 'ПРИНЯТЬ',
    acceptedMissionBtn: '✓ ПРИНЯТО',

    // Mission Progress View
    missionProgressHeader: 'Прогресс миссии',
    emptyMissionTitle: 'МИССИЯ НЕ ВЫБРАНА',
    emptyMissionDesc: 'Для начала проектирования ракеты, спутника и научной аппаратуры примите целевую миссию во вкладке выбора.',
    goToSelectMissionBtn: 'Перейти к выбору миссии →',
    progressReadinessLabel: 'ГОТОВНОСТЬ ПРОЕКТА:',
    currentProgramLabel: 'ЦЕЛЕВАЯ ПРОГРАММА',
    targetOrbitLabel: 'ЦЕЛЕВАЯ ОРБИТА',
    vehicleMassLabel: 'МАССА АППАРАТА',
    dataQualityLabel: 'КАЧЕСТВО ДАННЫХ',
    massNotDefined: 'Не определена',
    step01Title: 'ШАГ 01 // 02 SCI • УЧЕНЫЙ',
    step01Category: 'НАУЧНЫЙ ПРИБОР',
    step01EmptyTitle: 'Целевая полезная нагрузка (Не выбрана)',
    step01EmptyDesc: 'Нажмите на вкладку «УЧЕНЫЙ» внизу экрана или кнопку справа, чтобы задать приоритет подбора прибора для зондирования ураганов.',
    step01AssignBtn: 'Поручить Ученому ▲',
    step02Title: 'ШАГ 02 // 04 ENG • БОРТОВОЙ ИНЖЕНЕР',
    step02Category: 'СПУТНИКОВАЯ ПЛАТФОРМА',
    step02EmptyTitle: 'Платформа космического аппарата',
    step02EmptyDescWaiting: 'Ожидает утверждения научного прибора. После принятия прибора задача автоматически отправится Бортовому инженеру.',
    step02EmptyDescActive: 'Инженер проектирует спутниковую шину под массу и энергопотребление утвержденного прибора.',
    step02WaitingStep1: '[ ОЖИДАНИЕ ШАГА 01 ]',
    step03Title: 'ШАГ 03 // 03 NAV • БАЛЛИСТИК',
    step03Category: 'РАКЕТА-НОСИТЕЛЬ',
    step03EmptyTitle: 'Средство выведения и орбитальный профиль',
    step03EmptyDescWaiting: 'Ожидает утверждения спутниковой платформы. После принятия платформы Баллистик автоматически подберет ракету-носитель.',
    step03EmptyDescActive: 'Баллистик рассчитывает ракету-носитель и окно пуска под итоговую массу космического аппарата.',
    step03WaitingStep2: '[ ОЖИДАНИЕ ШАГА 02 ]',
    completedBadge: '✓ УТВЕРЖДЕНО',
    openReportAlertsBtn: '📬 Открыть отчет в Оповещениях →',

    // Alerts View
    alertsHeaderTitle: 'Оповещения и инженерные отчеты специалистов',
    alertsPendingLabel: 'ОЖИДАЮТ РЕШЕНИЯ:',
    alertsNoReportsTitle: 'НЕТ ВХОДЯЩИХ СПЕЦИФИКАЦИЙ',
    alertsNoReportsDesc: 'Нажмите на карточку «УЧЕНЫЙ» в нижней панели экипажа и поручите подбор прибора для выбранной миссии.',
    alertNewBadge: 'НОВЫЙ',
    alertAcceptedBadge: '✓ ПРИНЯТО',
    alertRejectedBadge: 'ОТКЛОНЕНО',
    alertSpecHeader: 'Спецификация оборудования и нагрузка на систему',
    alertMassLabel: 'Масса (Вес):',
    alertVolumeLabel: 'Габаритный объем:',
    alertPowerLabel: 'Энергопотребление:',
    alertQualityLabel: 'Качество исследования:',
    alertCostLabel: 'СТОИМОСТЬ ПРОИЗВОДСТВА И ИНТЕГРАЦИИ (USD):',
    alertDebtWarning: '⚠️ Превышение бюджета: списание пойдет в долг (Кредит NASA HQ) со снижением доверия!',
    alertRejectBtn: '✕ Отклонить / Другое ТЗ',
    alertAcceptBtn: '✓ Принять',
    alertStatusApproved: '✓ ОБОРУДОВАНИЕ УТВЕРЖДЕНО И ПЕРЕДАНО В ПРОГРЕСС МИССИИ',
    alertStatusRejected: '✕ ОТЧЕТ ОТКЛОНЕН РУКОВОДИТЕЛЕМ',

    // Hardware specs units
    massUnit: 'кг',
    powerUnit: 'Вт',
    powerAutonomous: 'Автономно (РН)',
  },
};

