export interface SlideContent {
  id: number;
  slideNumber: string;
  category: string;
  title: string;
  subtitle: string;
  summary: string;
  bullets: {
    title: string;
    description: string;
  }[];
  screenshotUrl: string;
  screenshotCaption: string;
  keyTakeaway: string;
  stats?: {
    value: string;
    label: string;
  }[];
}

export const SLIDES_DATA: Record<'en' | 'ru', SlideContent[]> = {
  en: [
    {
      id: 1,
      slideNumber: "01 / 07",
      category: "PROJECT OVERVIEW & TITLE",
      title: "Space Mission Design Game",
      subtitle: "Integrated Flight Operations & Systems Engineering Simulator",
      summary: "An interactive, web-based mission command simulator designed to bridge the gap between theoretical space science and practical systems-level engineering decision making.",
      bullets: [
        {
          title: "NASA Mission Director Perspective",
          description: "Players assume the role of Mission Director (CMD), managing operational workflows and assigning technical directives to a specialized multidisciplinary NPC crew."
        },
        {
          title: "Holistic Mission Lifecycle",
          description: "Simulates the entire space mission chain: from initial scientific requirements and sensor payloads to bus sizing, orbital injection, and launch vehicle integration."
        },
        {
          title: "Authentic US Aerospace Pedigree",
          description: "Features genuine NASA Earth Venture missions (TROPICS, CYGNSS, RainCube) and certified vendors (SpaceX Falcon 9, Rocket Lab Electron, Blue Canyon Technologies)."
        }
      ],
      screenshotUrl: "./screenshots/01_main_menu.png",
      screenshotCaption: "Main Menu UI: Clean singleplayer campaign launch, expandable cooperative architecture, and system settings.",
      keyTakeaway: "Core Value: Experiential learning that transforms abstract aerospace trade-offs into tangible, consequential gameplay.",
      stats: [
        { value: "4 Roles", label: "CMD, SCI, NAV, ENG" },
        { value: "100% US", label: "NASA & Commercial Tech" },
        { value: "USD ($)", label: "Realistic Financial Model" }
      ]
    },
    {
      id: 2,
      slideNumber: "02 / 07",
      category: "PROBLEM STATEMENT & OBJECTIVES",
      title: "The Educational Gap in Space Mission Design",
      subtitle: "Why Traditional Tools Fall Short and How Integrated Simulation Solves It",
      summary: "Most existing space simulators isolate specific topics — rocket propulsion or orbital maneuvers — without showing how every subsystem imposes hard constraints on the rest of the spacecraft.",
      bullets: [
        {
          title: "The Subsystem Isolation Dilemma",
          description: "Students frequently learn orbital physics or rocketry in siloes, missing how sensor power drain or payload mass impacts bus thermal loops and launch vehicle class."
        },
        {
          title: "Concrete Engineering Trade-Offs",
          description: "Every decision carries immediate trade-offs: higher scientific fidelity increases mass, volume, and power demands, requiring larger satellite buses and more costly boosters."
        },
        {
          title: "Mission Selection & Campaign Goals",
          description: "Campaigns such as 'Eye of the Cyclone' challenge players to measure rapid cyclogenesis over warm oceans within strict orbital inclination and budget bounds."
        }
      ],
      screenshotUrl: "./screenshots/02_mission_select.jpg",
      screenshotCaption: "Mission Selection Terminal: Selecting active orbital campaigns with real-time budget, trust, and launch window telemetry.",
      keyTakeaway: "Objective: Demystify complex systems engineering trade-offs through intuitive, hands-on command decisions.",
      stats: [
        { value: "Zero Guesswork", label: "Predictable Physics Feedback" },
        { value: "350–550 km", label: "Low Earth Orbit Range" },
        { value: "30°–35°", label: "Tropical Storm Inclination" }
      ]
    },
    {
      id: 3,
      slideNumber: "03 / 07",
      category: "CORE GAMEPLAY & DELEGATION",
      title: "Crew Command & Technical Directives",
      subtitle: "Asynchronous NPC Delegation with Dynamic Simulation Wait Times",
      summary: "Instead of micromanaging raw CAD coordinates, the Director sets high-level technical criteria, delegating deep engineering simulations to specialized NPC division heads.",
      bullets: [
        {
          title: "Targeted Scientific Directives",
          description: "Command the Scientist (SCI) via dropdown directives: Maximum Accuracy (98% fidelity), Ultra-Compact (2.8 kg), or Balanced Configuration (Cost/Quality)."
        },
        {
          title: "Realistic Computational Latency",
          description: "Specialists do not return instantaneous answers; an animated 10–20 second simulation timer reflects real-world engineering modeling time."
        },
        {
          title: "Live Radio Net Comms",
          description: "Incoming specialist status dispatches appear in the live radio transcript with clickable links that immediately navigate to detailed engineering reports."
        }
      ],
      screenshotUrl: "./screenshots/03_sci_directive.png",
      screenshotCaption: "Scientist Directive Popover: Selecting scientific optimization criteria with active simulation spinners and progress indicators.",
      keyTakeaway: "Director Experience: High-level strategic decision making with authentic latency, radio chatter, and department collaboration.",
      stats: [
        { value: "10–20 sec", label: "Dynamic Simulation Latency" },
        { value: "Radio Net", label: "Live Communications Link" },
        { value: "3 Presets", label: "Fidelity vs Mass vs Cost" }
      ]
    },
    {
      id: 4,
      slideNumber: "04 / 07",
      category: "STAGED MISSION PROGRESS",
      title: "Three-Phase Spacecraft Staging Pipeline",
      subtitle: "Sequential Engineering Progression from Instrument to Launch Booster",
      summary: "Mission development proceeds through three strictly interlocked milestones: accepting a validated payload automatically initiates satellite bus design, which subsequently feeds booster selection.",
      bullets: [
        {
          title: "Phase 1: Scientific Payload Acceptance",
          description: "NASA JPL RainCube Ka-Band Radar (16.4 kg, 45W) or CYGNSS GNSS Reflectometer accepted and locked into mission configuration."
        },
        {
          title: "Phase 2: Spacecraft Bus Engineering",
          description: "Engineer auto-sizes structure, solar arrays, battery reserves, and star trackers (BCT ESPA-Class, 6U TROPICS, or XB3 3U bus)."
        },
        {
          title: "Phase 3: Launch Vehicle Matching",
          description: "Navigator matches wet mass and target inclination with certified launchers: SpaceX Falcon 9 (SLC-40) or Rocket Lab Electron (LC-2)."
        }
      ],
      screenshotUrl: "./screenshots/04_mission_progress.png",
      screenshotCaption: "Mission Progress Terminal: 67% Flight Readiness with commissioned JPL radar, BCT ESPA bus, and pending launch vehicle.",
      keyTakeaway: "Engineering Hierarchy: Payload defines the spacecraft; the spacecraft defines the rocket; the mission dictates the outcome.",
      stats: [
        { value: "Phase 1", label: "Payload Commissioned" },
        { value: "Phase 2", label: "Spacecraft Bus Sized" },
        { value: "Phase 3", label: "Launch Vehicle Matched" }
      ]
    },
    {
      id: 5,
      slideNumber: "05 / 07",
      category: "ALERTS & HARDWARE VERIFICATION",
      title: "Engineering Reports, Specifications & Budgets",
      subtitle: "Technical Review, Procurement Approvals, and NASA HQ Credit Lines",
      summary: "Specialists submit formal engineering reports into the Alerts hub. The Director audits mass, envelope volume, power draw, and price tag before committing funds.",
      bullets: [
        {
          title: "Comprehensive Subsystem Data",
          description: "Reports display exact mass (kg), envelope dimensions, orbital power consumption (W), and observation fidelity metrics."
        },
        {
          title: "NASA HQ Deficit Credit Mechanism",
          description: "All hardware is priced in USD ($). If mission costs exceed the current balance, procurement proceeds on credit with a realistic Directorate Trust penalty."
        },
        {
          title: "Approve or Send for Revision",
          description: "Directors can reject unsatisfactory submissions to request alternate technical configurations, preserving full strategic control."
        }
      ],
      screenshotUrl: "./screenshots/05_alerts_reports.png",
      screenshotCaption: "Alerts & Engineering Reports View: Falcon 9 rideshare specification table with USD cost audit, debt warnings, and approval actions.",
      keyTakeaway: "Financial Realism: Budgets are not artificial game-over walls, but flexible credit lines governed by institutional trust.",
      stats: [
        { value: "$4.85M", label: "Baseline Project Allocation" },
        { value: "-14%", label: "Trust Penalty per Overdraft" },
        { value: "USD ($)", label: "Strict Aerospace Currency" }
      ]
    },
    {
      id: 6,
      slideNumber: "06 / 07",
      category: "METEOROLOGY & ETHICAL DILEMMAS",
      title: "Environmental Sensing & Tactical Disputes",
      subtitle: "Multi-Spectral Atmospheric Sounding and COSPAR Planetary Protection",
      summary: "Beyond vehicle configuration, players interact with real-time planetary environments and resolve high-stakes ethical disputes among crew members.",
      bullets: [
        {
          title: "Atmospheric Sounding Viewport",
          description: "Interactive layers visualize jet stream wind streams (34 m/s shear), isotope concentrations, ion density, and safe landing corridors (Sector C-2)."
        },
        {
          title: "Planetary Protection Protocols (COSPAR Cat-IV)",
          description: "Tactical dispute scenarios: complete a 60-minute autoclave plasma sterilization cycle (+48 min delay) or flash pulse nozzles risking 18.4% contamination?"
        },
        {
          title: "Democratic Crew Voting Feedback",
          description: "Each specialist provides distinct domain-driven recommendations, forcing the Director to balance scientific purity against mission timeline risks."
        }
      ],
      screenshotUrl: "./screenshots/07_conflict_resolution.png",
      screenshotCaption: "Tactical Conflict Screen: Resolving bio-containment sterilization dilemma with Scientist (Option A) vs Engineer (Option B) stances.",
      keyTakeaway: "Holistic Training: Space exploration demands ethical responsibility and environmental awareness alongside raw physics calculations.",
      stats: [
        { value: "COSPAR IV", label: "Planetary Bio-Protection" },
        { value: "34 m/s", label: "Peak Atmospheric Wind Shear" },
        { value: "3 Layers", label: "Wind, Spectrum, Ion Density" }
      ]
    },
    {
      id: 7,
      slideNumber: "07 / 07",
      category: "CONCLUSIONS & FUTURE HORIZONS",
      title: "Architecture, Accessibility & Multiplayer Vision",
      subtitle: "A Scalable, Accessible Foundation for Aerospace Education",
      summary: "Built with modern React, TypeScript, and Vite, featuring 100% bilingual English/Russian localization, high-visibility UI styling, and a clean multiplayer-ready design.",
      bullets: [
        {
          title: "Full Bilingual Localization (EN / RU)",
          description: "Instant language toggle with every label, technical specification, dialogue box, and radio dispatch translated with authentic aerospace terminology."
        },
        {
          title: "Accessible High-Visibility HUD",
          description: "Custom neon cyan high-contrast scrollbars, dark/light themes, and dynamic font scaling ensure comfortable viewing across all displays."
        },
        {
          title: "Multiplayer Expansion Pathway",
          description: "Component architecture allows seamless replacement of NPC specialists with up to 4 human players in real-time collaborative command sessions."
        }
      ],
      screenshotUrl: "./screenshots/06_weather_map.png",
      screenshotCaption: "Meteorology Viewport: Live animated airflow vectors, thermal anomaly tracking, and high-visibility cyan sci-fi controls.",
      keyTakeaway: "Project Summary: An engaging, extensible, scientifically grounded space mission game ready for classroom, competition, and public demonstration.",
      stats: [
        { value: "100%", label: "Bilingual (EN / RU)" },
        { value: "4 Players", label: "Multiplayer Architecture" },
        { value: "< 1s", label: "Vite Fast Load Time" }
      ]
    }
  ],
  ru: [
    {
      id: 1,
      slideNumber: "01 / 07",
      category: "ОБЗОР ПРОЕКТА & ТИТУЛЬНЫЙ",
      title: "Space Mission Design Game",
      subtitle: "Интегрированный симулятор управления полетами и системной инженерии",
      summary: "Интерактивный веб-симулятор Центра управления полетами, созданный для преодоления разрыва между сухой астрофизической теорией и реальным процессом принятия комплексных инженерных решений.",
      bullets: [
        {
          title: "Взгляд Руководителя полетов NASA (CMD)",
          description: "Игрок берет на себя роль директора миссии, управляя рабочими процессами и ставя технические задачи специализированному экипажу специалистов (NPC)."
        },
        {
          title: "Сквозной жизненный цикл миссии",
          description: "Моделирует полную цепочку: от первичных научных требований и сенсоров до расчета спутниковой платформы, баллистики и интеграции с ракетой-носителем."
        },
        {
          title: "Подлинная база космических программ США",
          description: "Опирается на реальные малые спутники NASA (TROPICS, CYGNSS, RainCube) и сертифицированные носители (SpaceX Falcon 9, Rocket Lab Electron, Blue Canyon Technologies)."
        }
      ],
      screenshotUrl: "./screenshots/01_main_menu.png",
      screenshotCaption: "Главное меню: Запуск одиночной кампании, архитектурная база под кооперативный режим и настройки системы.",
      keyTakeaway: "Главная ценность: Практическое обучение, превращающее абстрактные аэрокосмические компромиссы в осязаемый игровой процесс.",
      stats: [
        { value: "4 Роли", label: "CMD, SCI, NAV, ENG" },
        { value: "100% США", label: "Технологии NASA и частных компаний" },
        { value: "USD ($)", label: "Реалистичный финансовый учет" }
      ]
    },
    {
      id: 2,
      slideNumber: "02 / 07",
      category: "ПРОБЛЕМА & ЦЕЛИ ЧЕЛЛЕНДЖА",
      title: "Пробел в аэрокосмическом образовании",
      subtitle: "Почему изолированные симуляторы не работают и как наш проект решает эту задачу",
      summary: "Большинство существующих программ обучают ракетной тяге или орбитальным маневрам по отдельности, не показывая, как подсистемы космического аппарата жестко ограничивают друг друга.",
      bullets: [
        {
          title: "Проблема изолированного обучения",
          description: "Студенты изучают баллистику или ракеты раздельно, не понимая, как энергопотребление сенсора или масса полезной нагрузки влияют на выбор ракеты-носителя."
        },
        {
          title: "Наглядные инженерные компромиссы",
          description: "Каждое решение влечет последствия: более высокая точность измерений увеличивает массу и питание, требуя более мощный спутник и дорогой пусковой носитель."
        },
        {
          title: "Кампания «Око циклона»",
          description: "Игроки решают задачу зондирования тропических ураганов в фазе зарождения над океаном в рамках строгого наклонения орбиты и лимитов бюджета."
        }
      ],
      screenshotUrl: "./screenshots/02_mission_select.jpg",
      screenshotCaption: "Терминал выбора миссии: Выбор активной орбитальной кампании с живой телеметрией бюджета, доверия ЦУП и стартовых окон.",
      keyTakeaway: "Цель проекта: Сделать понятными и увлекательными системные инженерные компромиссы через практическое руководство ЦУП.",
      stats: [
        { value: "0 Теории", label: "Практический опыт ЦУП" },
        { value: "350–550 км", label: "Целевые высоты LEO" },
        { value: "30°–35°", label: "Наклонение для тропических штормов" }
      ]
    },
    {
      id: 3,
      slideNumber: "03 / 07",
      category: "ГЕЙМПЛЕЙ & ДЕЛЕГИРОВАНИЕ",
      title: "Управление экипажем и поручения специалистам",
      subtitle: "Асинхронное делегирование задач NPC со случайным временем расчета 10–20 секунд",
      summary: "Вместо рутинного черчения узлов, Руководитель задает стратегические критерии оптимизации, поручая глубокие инженерные расчеты главам специализированных отделов.",
      bullets: [
        {
          title: "Технические поручения Ученому (SCI)",
          description: "Постановка ТЗ через контекстное меню: Максимальная точность (98%), Ультракомпактный форм-фактор (2.8 кг) или Баланс цены/качества (88%)."
        },
        {
          title: "Реалистичное время моделирования",
          description: "Специалисты не дают ответ мгновенно — анимированный спиннер с задержкой 10–20 секунд отражает реальный процесс моделирования прибора в лаборатории."
        },
        {
          title: "Живой радиоэфир (Radio Net)",
          description: "Сообщения специалистов поступают в ленту переговоров с интерактивными ссылками, мгновенно открывающими готовый инженерный отчет."
        }
      ],
      screenshotUrl: "./screenshots/03_sci_directive.png",
      screenshotCaption: "Меню постановки ТЗ Ученому: Выбор критериев оптимизации аппаратуры с отображением оставшегося времени расчета.",
      keyTakeaway: "Опыт руководителя: Стратегическое командование с реалистичными таймерами расчетов, переговорами и командным взаимодействием.",
      stats: [
        { value: "10–20 сек", label: "Таймер моделирования задачи" },
        { value: "Радиоэфир", label: "Прямой канал связи специалистов" },
        { value: "3 Критерия", label: "Точность vs Масса vs Бюджет" }
      ]
    },
    {
      id: 4,
      slideNumber: "04 / 07",
      category: "ПРОГРЕСС & СТАДИИ МИССИИ",
      title: "Трехэтапный конвейер комплектации аппарата",
      subtitle: "Последовательная цепочка: Научный прибор → Платформа КА → Ракета-носитель",
      summary: "Разработка миссии строго структурирована: утверждение научного сенсора автоматически инициирует расчет спутника Инженером, а готовый спутник запускает подбор ракеты Баллистиком.",
      bullets: [
        {
          title: "Шаг 1: Утверждение полезной нагрузки",
          description: "Когерентный радар JPL RainCube (16.4 кг, 45 Вт) или GPS-рефлектометр CYGNSS принимаются и фиксируются в системе."
        },
        {
          title: "Шаг 2: Проектирование спутниковой платформы",
          description: "Инженер автоматически рассчитывает шасси, солнечные батареи, аккумуляторы и ориентацию (BCT ESPA-класс, 6U TROPICS или XB3 3U)."
        },
        {
          title: "Шаг 3: Подбор ракеты-носителя NASA",
          description: "Баллистик рассчитывает массу и подбирает сертифицированную американскую РН: SpaceX Falcon 9 (SLC-40) или Rocket Lab Electron (LC-2)."
        }
      ],
      screenshotUrl: "./screenshots/04_mission_progress.png",
      screenshotCaption: "Экран прогресса миссии: Готовность проекта 67% с утвержденным радаром JPL, платформой BCT ESPA и ожиданием ракеты-носителя.",
      keyTakeaway: "Инженерная иерархия: Научная аппаратура диктует спутник; спутник диктует ракету; ракета обеспечивает миссию.",
      stats: [
        { value: "Шаг 1", label: "Прибор утвержден" },
        { value: "Шаг 2", label: "Платформа рассчитана" },
        { value: "Шаг 3", label: "Ракета подобрана" }
      ]
    },
    {
      id: 5,
      slideNumber: "05 / 07",
      category: "ОПОВЕЩЕНИЯ & ТЕХНИЧЕСКИЙ АУДИТ",
      title: "Инженерные отчеты, спецификации и бюджет",
      subtitle: "Экспертиза документации, утверждение и кредитная линия NASA HQ",
      summary: "Специалисты отправляют готовые спецификации в раздел Оповещений. Руководитель проверяет массу, габариты, энергопотребление и стоимость до подписания контракта.",
      bullets: [
        {
          title: "Полные технические спецификации",
          description: "В отчетах детально указаны масса (кг), габаритный объем (л), пиковая мощность питания (Вт) и точность исследования."
        },
        {
          title: "Кредитная линия NASA HQ при дефиците",
          description: "Все контракты оцениваются в USD ($). При нехватке средств закупка оформляется в долг со снижением Доверия ЦУП со стороны дирекции NASA."
        },
        {
          title: "Право утверждения или отклонения",
          description: "Руководитель может отклонить отчет и отправить специалиста на повторное моделирование с другими критериями ТЗ."
        }
      ],
      screenshotUrl: "./screenshots/05_alerts_reports.png",
      screenshotCaption: "Раздел Оповещений: Спецификация пуска Falcon 9 с финансовым аудитом в USD, предупреждением о долге и кнопками решений.",
      keyTakeaway: "Финансовая гибкость: Бюджет не является глухим барьером, а моделирует реалистичную кредитную линию с репутационными рисками.",
      stats: [
        { value: "$4.85M", label: "Базовый баланс миссии" },
        { value: "-14%", label: "Штраф доверия за уход в минус" },
        { value: "USD ($)", label: "Реалистичная валюта контрактов" }
      ]
    },
    {
      id: 6,
      slideNumber: "06 / 07",
      category: "МЕТЕОСЛУЖБА & ЭТИКА",
      title: "Атмосферное зондирование и тактические споры",
      subtitle: "Многоспектральный метеорадар и протокол биозащиты COSPAR Cat-IV",
      summary: "Помимо конфигурации аппарата, игроки оценивают погодную обстановку на планете и принимают сложные этические решения при разногласиях в команде.",
      bullets: [
        {
          title: "Многослойный метеорадар",
          description: "Интерактивная карта отражает воздушные потоки со сдвигом ветра 34 м/с, распределение изотопов, ионную плотность и посадочный сектор С-2."
        },
        {
          title: "Протоколы биозащиты планет (COSPAR Cat-IV)",
          description: "Тактический спор: провести полный 60-минутный цикл автоклава (+48 мин задержки) или экспресс-прожиг сопла с риском контаминации 18.4%?"
        },
        {
          title: "Голосование и аргументы экипажа",
          description: "Ученый выступает за чистоту науки, Инженер — за сохранность аппарата, заставляя игрока взвешивать все риски миссии."
        }
      ],
      screenshotUrl: "./screenshots/07_conflict_resolution.png",
      screenshotCaption: "Экран тактического конфликта: Разрешение дилеммы стерилизации бура между рекомендациями Ученого (Вариант А) и Инженера (Вариант Б).",
      keyTakeaway: "Целостный опыт: Освоение космоса требует не только точных формул баллистики, но и этической ответственности исследователей.",
      stats: [
        { value: "COSPAR IV", label: "Международный регламент" },
        { value: "34 м/с", label: "Штормовой ветровой сдвиг" },
        { value: "3 Режима", label: "Изотопы, Спектр, Ионы" }
      ]
    },
    {
      id: 7,
      slideNumber: "07 / 07",
      category: "ИТОГИ & БУДУЩИЕ ГОРИЗОНТЫ",
      title: "Архитектура, доступность и перспективы",
      subtitle: "Масштабируемая и наглядная платформа для аэрокосмического образования",
      summary: "Создано на стеке React, TypeScript и Vite; включает 100% двуязычную локализацию, контрастный научный интерфейс и готовность к кооперативному мультиплееру.",
      bullets: [
        {
          title: "100% Двуязычность (English / Русский)",
          description: "Мгновенное переключение языка в Настройках: каждый статус, спецификация, диалог и радиосообщение переведены на оба языка."
        },
        {
          title: "Высококонтрастный доступный HUD",
          description: "Фирменные неоновые скроллбары высокой видимости, масштабирование шрифтов, темная и светлая темы для комфортной игры."
        },
        {
          title: "Архитектура под кооператив на 4 игроков",
          description: "Модульная структура позволяет легко заменить NPC-специалистов на живых игроков в мультиплеере (CMD, SCI, NAV, ENG)."
        }
      ],
      screenshotUrl: "./screenshots/06_weather_map.png",
      screenshotCaption: "Метеорологический терминал: Анимированные воздушные потоки, карта крио-плато и контрастные элементы управления ЦУП.",
      keyTakeaway: "Итог: Увлекательная, расширяемая и научно достоверная игра, готовая к демонстрации на хакатонах, уроках и соревнованиях.",
      stats: [
        { value: "100%", label: "Двуязычность (EN / RU)" },
        { value: "4 Игрока", label: "База для кооператива" },
        { value: "< 1 сек", label: "Быстрый запуск на Vite" }
      ]
    }
  ]
};
