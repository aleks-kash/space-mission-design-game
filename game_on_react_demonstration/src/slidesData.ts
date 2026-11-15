export interface SlideContent {
  id: number;
  badge: string;
  title: string;
  subtitle: string;
  tagline: string;
  points: {
    icon: string;
    label: string;
    desc: string;
  }[];
  metrics?: {
    value: string;
    label: string;
    color: string;
  }[];
  quote?: string;
  author?: string;
  mockupSnippet?: string;
}

export const SLIDES_DATA: Record<'en' | 'ru', SlideContent[]> = {
  en: [
    {
      id: 1,
      badge: "SLIDE 01 // TITLE & CONCEPT",
      title: "SPACE MISSION DESIGN GAME",
      subtitle: "Integrated Mission Operations, Systems Engineering & NPC Crew Command",
      tagline: "Bridging the gap between theoretical astrophysics and full-cycle aerospace decision making.",
      points: [
        {
          icon: "🚀",
          label: "Full Mission Lifecycle",
          desc: "From initial scientific directive to payload selection, bus engineering, and orbital launch insertion."
        },
        {
          icon: "🧑‍🚀",
          label: "Mission Director Gameplay",
          desc: "Take the seat of Flight Command (CMD), assigning real-time directives to specialized department NPCs."
        },
        {
          icon: "🛰️",
          label: "Real-World NASA Fidelity",
          desc: "Built on authentic NASA Earth Venture & SmallSat missions (TROPICS, CYGNSS, RainCube) and US aerospace contractors."
        }
      ],
      metrics: [
        { value: "4 ROLES", label: "CMD, SCI, NAV, ENG", color: "text-cyan-400" },
        { value: "100% US", label: "NASA & Commercial Tech", color: "text-emerald-400" },
        { value: "USD ($)", label: "Realistic Budget & Debt", color: "text-amber-400" }
      ],
      quote: "Space missions are complex integrated systems where a single technical decision echoes across mass, power, orbits, and budgets.",
      author: "NASA Mission Operations Framework"
    },
    {
      id: 2,
      badge: "SLIDE 02 // PROBLEM & CHALLENGE OBJECTIVE",
      title: "THE EDUCATIONAL GAP IN MISSION DESIGN",
      subtitle: "Why Isolated Simulators Fall Short and How Our Game Solves It",
      tagline: "Existing tools teach orbital mechanics or rocket building in isolation without integrated systems-level trade-offs.",
      points: [
        {
          icon: "📉",
          label: "Fragmented Space Tools",
          desc: "Students learn rocket staging, satellite electronics, or orbits separately, never experiencing how they restrict each other."
        },
        {
          icon: "⚖️",
          label: "Abstract Trade-Offs",
          desc: "Higher sensor fidelity increases mass and power consumption, demanding a larger satellite bus and higher-class launch vehicle."
        },
        {
          icon: "🎯",
          label: "The Solution: Systems Synergy",
          desc: "A hands-on command center where every player directive has immediate physical, budgetary, and orbital consequences."
        }
      ],
      metrics: [
        { value: "0 GUESSWORK", label: "Multi-Constraint Matrix", color: "text-purple-400" },
        { value: "SYSTEMS", label: "Holistic Engineering View", color: "text-cyan-400" },
        { value: "EXPERIENTIAL", label: "Active Learning Loop", color: "text-emerald-400" }
      ],
      quote: "Understanding competing demands is the core competency required for the next generation of aerospace engineers.",
      author: "Systems Engineering Challenge Brief"
    },
    {
      id: 3,
      badge: "SLIDE 03 // CORE ARCHITECTURE & GAMEPLAY",
      title: "MISSION DIRECTOR & NPC SPECIALIST DOCK",
      subtitle: "Collaborative Asynchronous Delegation Mechanics",
      tagline: "Command your crew, assign technical directives, and navigate realistic simulation countdowns.",
      points: [
        {
          icon: "🔬",
          label: "02 // SCI (Science Division)",
          desc: "Formulates target payload directives: Maximum Sounding Accuracy (98%), Ultra-Compact (2.8 kg), or Balanced (88%)."
        },
        {
          icon: "🛠️",
          label: "04 // ENG (Systems Engineering)",
          desc: "Auto-designs spacecraft bus (BCT 3U, 6U, or ESPA-Class) based on power demands, mass load, and thermal dissipation."
        },
        {
          icon: "📐",
          label: "03 // NAV (Flight Dynamics)",
          desc: "Matches trajectory, orbital inclination (30°–32° LEO), delta-V margins, and certified boosters (Falcon 9 / Electron)."
        }
      ],
      metrics: [
        { value: "10–20 SEC", label: "Simulation Wait Timer", color: "text-amber-400" },
        { value: "RADIO NET", label: "Live Comms Feed & Routing", color: "text-cyan-400" },
        { value: "3 PHASES", label: "Staged Sequential Pipeline", color: "text-emerald-400" }
      ]
    },
    {
      id: 4,
      badge: "SLIDE 04 // AUTHENTIC HARDWARE & MISSIONS",
      title: "AUTHENTIC NASA & US AEROSPACE CATALOG",
      subtitle: "Featuring the 'Eye of the Cyclone' Tropical Sounding Mission",
      tagline: "Real spacecraft platforms, cutting-edge radars, radiometers, and orbital launch complexes.",
      points: [
        {
          icon: "📡",
          label: "NASA Scientific Payloads",
          desc: "JPL RainCube 35.75 GHz Radar, CYGNSS GPS Delay-Doppler Receiver, MIT Lincoln Lab MicroMAS-2 Microwave Radiometer."
        },
        {
          icon: "🛰️",
          label: "Blue Canyon Technologies Buses",
          desc: "ESPA-Class 'X-SAT Saturn' (110W peak), XB3 3U CubeSat, and flight-qualified TROPICS 6U smallsat chassis."
        },
        {
          icon: "🚀",
          label: "NASA Certified Launch Vehicles",
          desc: "SpaceX Falcon 9 (SLC-40 Cape Canaveral, FL) and Rocket Lab Electron with Kick Stage (LC-2 Wallops Island, VA)."
        }
      ],
      metrics: [
        { value: "JPL & MIT", label: "Scientific Pedigree", color: "text-blue-400" },
        { value: "SLC-40 / LC-2", label: "Real US Spaceports", color: "text-emerald-400" },
        { value: "TROPICS", label: "Direct NASA Heritage", color: "text-cyan-400" }
      ]
    },
    {
      id: 5,
      badge: "SLIDE 05 // RESOURCE MANAGEMENT & ETHICS",
      title: "BUDGET, RISK & TACTICAL DILEMMAS",
      subtitle: "Dynamic Economics in USD and Planetary Protection Ethics",
      tagline: "Balance operational budgets with scientific ambitions, and make hard ethical choices.",
      points: [
        {
          icon: "💵",
          label: "USD Economics & NASA HQ Credit",
          desc: "Players spend USD ($). Budget deficits trigger NASA HQ emergency credit lines with realistic Directorate Trust penalties."
        },
        {
          icon: "⚠️",
          label: "Tactical Crew Conflicts",
          desc: "Interactive dilemmas such as COSPAR Cat-IV Planetary Protection: sterilize drilling probe (+48 min) or flash heat to save orbit?"
        },
        {
          icon: "📊",
          label: "Telemetry & Weather Hub",
          desc: "Live atmospheric sounding maps, jet stream wind shears (34 m/s), ion density layers, and landing zone clearance."
        }
      ],
      metrics: [
        { value: "$4.85M", label: "Initial Venture Budget", color: "text-emerald-400" },
        { value: "COSPAR IV", label: "Planetary Bio-Defense", color: "text-rose-400" },
        { value: "TRUST %", label: "Reputational Rating", color: "text-amber-400" }
      ]
    },
    {
      id: 6,
      badge: "SLIDE 06 // USER INTERFACE & ACCESSIBILITY",
      title: "CYBERNETIC SCI-FI HUD & BILINGUAL I18N",
      subtitle: "Designed for High Readability, Accessibility & Immersion",
      tagline: "Professional mission control aesthetic inspired by modern aerospace telemetry consoles.",
      points: [
        {
          icon: "🌐",
          label: "100% Bilingual (EN / RU)",
          desc: "Instant language toggle in Settings with full translation across all telemetry, hardware specs, radio dispatches, and dialogs."
        },
        {
          icon: "⚡",
          label: "High-Visibility HUD",
          desc: "Custom neon cyan glow scrollbars, interactive telemetry popovers, collapsible crew docks, and audio-visual cues."
        },
        {
          icon: "🎨",
          label: "Dark & Light Cyber-Themes",
          desc: "Switch between Night Operations (deep navy matrix) and Clean Daylight High-Contrast mode with custom font scaling."
        }
      ],
      metrics: [
        { value: "EN (DEF)", label: "English & Russian Ready", color: "text-cyan-400" },
        { value: "DARK / LIGHT", label: "Dual Cyber-HUD Themes", color: "text-amber-400" },
        { value: "VITE + REACT", label: "Sub-Second Fast Bundle", color: "text-emerald-400" }
      ]
    },
    {
      id: 7,
      badge: "SLIDE 07 // CONCLUSION & FUTURE HORIZONS",
      title: "THE FUTURE OF MISSION COMMAND",
      subtitle: "Empowering Future Aerospace Leaders through Play",
      tagline: "A scalable foundation for classroom education, collegiate challenges, and multiplayer teamwork.",
      points: [
        {
          icon: "👥",
          label: "4-Player Cooperative Multiplayer",
          desc: "Architecture ready to expand from NPC specialists to real-time multiplayer lobbies (CMD, SCI, NAV, ENG)."
        },
        {
          icon: "🪐",
          label: "Expanded Mission Campaigns",
          desc: "Subsurface Oceanic SAR Radar mapping, Lunar Gateway supply runs, and L1 Lagrange solar storm probes."
        },
        {
          icon: "🏆",
          label: "Educational Impact",
          desc: "Turns complex systems engineering and orbital physics into an intuitive, thrilling, and compounding gaming experience."
        }
      ],
      metrics: [
        { value: "EXPANDABLE", label: "Multiplayer Ready", color: "text-purple-400" },
        { value: "MODULAR", label: "Component-Based Core", color: "text-cyan-400" },
        { value: "READY NOW", label: "Interactive Demo Live", color: "text-emerald-400" }
      ],
      quote: "We don't just simulate rockets. We empower players to think like NASA Mission Directors.",
      author: "Space Mission Design Team"
    }
  ],
  ru: [
    {
      id: 1,
      badge: "СЛАЙД 01 // ТИТУЛЬНЫЙ & КОНЦЕПЦИЯ",
      title: "SPACE MISSION DESIGN GAME",
      subtitle: "Интегрированное управление миссиями, системная инженерия и ЦУП",
      tagline: "Преодолевая разрыв между теоретической космонавтикой и реальными решениями космических инженеров.",
      points: [
        {
          icon: "🚀",
          label: "Полный жизненный цикл миссии",
          desc: "От постановки научной задачи до выбора полезной нагрузки, проектирования спутника и старта ракеты."
        },
        {
          icon: "🧑‍🚀",
          label: "Роль Руководителя полетов (CMD)",
          desc: "Игрок управляет ЦУП, отдавая технические поручения специализированным специалистам экипажа (NPC)."
        },
        {
          icon: "🛰️",
          label: "Реалистичность программ NASA",
          desc: "Построено на реальных малых спутниках и миссиях NASA (TROPICS, CYGNSS, RainCube) и аэрокосмических подрядчиках США."
        }
      ],
      metrics: [
        { value: "4 РОЛИ", label: "CMD, SCI, NAV, ENG", color: "text-cyan-400" },
        { value: "100% США", label: "NASA и коммерческий сектор", color: "text-emerald-400" },
        { value: "USD ($)", label: "Реалистичный бюджет и долг", color: "text-amber-400" }
      ],
      quote: "Космические миссии — это сложнейшие интегрированные системы, где одно инженерное решение затрагивает массу, питание, орбиты и бюджет.",
      author: "Руководство NASA по операциям миссий"
    },
    {
      id: 2,
      badge: "СЛАЙД 02 // ПРОБЛЕМА & ЦЕЛЬ ЧЕЛЛЕНДЖА",
      title: "ПРОБЕЛ В ОБРАЗОВАНИИ И ЦЕЛЬ ИГРЫ",
      subtitle: "Почему изолированные симуляторы не работают и как наша игра решает эту проблему",
      tagline: "Существующие программы обучают ракетам или орбитам в изоляции, не показывая их системной взаимосвязи.",
      points: [
        {
          icon: "📉",
          label: "Фрагментированные симуляторы",
          desc: "Студенты изучают ступени ракет, электронику или баллистику раздельно, не понимая, как они ограничивают друг друга."
        },
        {
          icon: "⚖️",
          label: "Абстрактные компромиссы",
          desc: "Увеличение точности прибора повышает массу и энергопотребление, требуя более мощный спутник и дорогую ракету."
        },
        {
          icon: "🎯",
          label: "Решение: Системный подход",
          desc: "Интерактивный командный центр, где каждое решение директора миссии влечет физические и финансовые последствия."
        }
      ],
      metrics: [
        { value: "0 ТЕОРИИ", label: "Практический опыт ЦУП", color: "text-purple-400" },
        { value: "СИСТЕМЫ", label: "Целостный взгляд инженера", color: "text-cyan-400" },
        { value: "НАГЛЯДНО", label: "Мгновенная обратная связь", color: "text-emerald-400" }
      ],
      quote: "Понимание конкурирующих требований — ключевой навык, необходимый новому поколению аэрокосмических специалистов.",
      author: "Техническое задание Space Challenge"
    },
    {
      id: 3,
      badge: "СЛАЙД 03 // ГЕЙМПЛЕЙ И АРХИТЕКТУРА",
      title: "РУКОВОДИТЕЛЬ ПОЛЕТОВ И ПАНЕЛЬ ЭКИПАЖА",
      subtitle: "Механика асинхронного делегирования задач специалистам",
      tagline: "Командуйте специалистами, выбирайте технические приоритеты и отслеживайте ход расчетов.",
      points: [
        {
          icon: "🔬",
          label: "02 // SCI (Научный отдел)",
          desc: "Подбирает аппаратуру: Максимальная точность (98%), Ультракомпактный (2.8 кг) или Баланс цены/качества (88%)."
        },
        {
          icon: "🛠️",
          label: "04 // ENG (Бортовой инженер)",
          desc: "Автоматически проектирует платформу КА (BCT 3U, 6U или ESPA-класс) под питание, массу и термобаланс прибора."
        },
        {
          icon: "📐",
          label: "03 // NAV (Баллистик / Навигатор)",
          desc: "Рассчитывает траекторию выведения (30°–32° LEO), запас Delta-V и подбирает ракету-носитель NASA (Falcon 9 / Electron)."
        }
      ],
      metrics: [
        { value: "10–20 СЕК", label: "Таймер моделирования NPC", color: "text-amber-400" },
        { value: "РАДИОЭФИР", label: "Живой поток переговоров", color: "text-cyan-400" },
        { value: "3 ФАЗЫ", label: "Последовательный прогресс", color: "text-emerald-400" }
      ]
    },
    {
      id: 4,
      badge: "СЛАЙД 04 // ОБОРУДОВАНИЕ И МИССИЯ",
      title: "НАУЧНОЕ ОБОРУДОВАНИЕ И РАКЕТЫ NASA",
      subtitle: "Флагманская миссия «Око циклона» (Зондирование ураганов)",
      tagline: "Реальные платформы спутников, передовые метеорадары, радиометры и стартовые комплексы США.",
      points: [
        {
          icon: "📡",
          label: "Приборы разработки лабораторий NASA",
          desc: "Радар осадков JPL RainCube (35.75 ГГц), GPS-рефлектометр CYGNSS DDMI, 12-канальный микроволновый радиометр MIT Lincoln Lab."
        },
        {
          icon: "🛰️",
          label: "Спутниковые шины Blue Canyon Technologies",
          desc: "Платформа ESPA-класса «X-SAT Saturn» (110 Вт), CubeSat 3U серии XB3 и штатное 6U-шасси NASA TROPICS."
        },
        {
          icon: "🚀",
          label: "Сертифицированные ракеты-носители",
          desc: "SpaceX Falcon 9 (SLC-40 Мыс Канаверал, Флорида) и Rocket Lab Electron с разгонным блоком Kick Stage (LC-2 о. Уоллопс, Вирджиния)."
        }
      ],
      metrics: [
        { value: "JPL & MIT", label: "Научное наследие", color: "text-blue-400" },
        { value: "SLC-40 / LC-2", label: "Космодромы США", color: "text-emerald-400" },
        { value: "TROPICS", label: "Прямая база миссий NASA", color: "text-cyan-400" }
      ]
    },
    {
      id: 5,
      badge: "СЛАЙД 05 // ЭКОНОМИКА & ЭТИЧЕСКИЕ ДИЛЕММЫ",
      title: "УПРАВЛЕНИЕ БЮДЖЕТОМ И РИСКАМИ",
      subtitle: "Финансы в USD, кредитная линия NASA HQ и защита планет",
      tagline: "Балансируйте научные амбиции с финансовой дисциплиной и принимайте сложные этические решения.",
      points: [
        {
          icon: "💵",
          label: "Экономика в долларах США и долг",
          desc: "Все расчеты в USD ($). При дефиците средств задействуется кредитная линия NASA HQ с падением Доверия ЦУП."
        },
        {
          icon: "⚠️",
          label: "Тактические конфликты экипажа",
          desc: "Дилеммы биозащиты COSPAR Cat-IV: 100% плазменная стерилизация зонда (+48 мин) или экспресс-прожиг сопла (риск 18.4%)?"
        },
        {
          icon: "📊",
          label: "Метеослужба и карта секторов",
          desc: "Радар плотности изотопов, струйные течения со сдвигом ветра 34 м/с, ионная плотность и коридоры безопасной посадки."
        }
      ],
      metrics: [
        { value: "$4.85M", label: "Стартовый бюджет программы", color: "text-emerald-400" },
        { value: "COSPAR IV", label: "Регламент биозащиты", color: "text-rose-400" },
        { value: "ДОВЕРИЕ %", label: "Рейтинг совета директоров", color: "text-amber-400" }
      ]
    },
    {
      id: 6,
      badge: "СЛАЙД 06 // ИНТЕРФЕЙС И ДОСТУПНОСТЬ",
      title: "КИБЕРНЕТИЧЕСКИЙ HUD И ДВУЯЗЫЧНОСТЬ",
      subtitle: "Создан для максимальной наглядности, контрастности и погружения",
      tagline: "Эстетика современного ЦУП, вдохновленная реальными пусковыми консолями аэрокосмических агентств.",
      points: [
        {
          icon: "🌐",
          label: "100% Двуязычность (EN / RU)",
          desc: "Мгновенное переключение языка в Настройках с полным переводом телеметрии, спецификаций, радиоэфира и отчетов."
        },
        {
          icon: "⚡",
          label: "Контрастный научно-фантастический HUD",
          desc: "Фирменные неоновые скроллбары, интерактивные поповеры аудита, сворачиваемый док экипажа и визуальные акценты."
        },
        {
          icon: "🎨",
          label: "Темная и светлая темы",
          desc: "Переключение между ночным режимом космического центра и светлой контрастной темой с масштабированием шрифтов."
        }
      ],
      metrics: [
        { value: "EN / RU", label: "Полная локализация", color: "text-cyan-400" },
        { value: "ТЕМНАЯ / СВЕТЛАЯ", label: "Две темы оформления", color: "text-amber-400" },
        { value: "VITE + REACT", label: "Быстрая загрузка интерфейса", color: "text-emerald-400" }
      ]
    },
    {
      id: 7,
      badge: "СЛАЙД 07 // ИТОГИ И ПЕРСПЕКТИВЫ",
      title: "ГОРИЗОНТЫ РАЗВИТИЯ ПРОЕКТА",
      subtitle: "Обучение будущих инженеров через увлекательный игровой процесс",
      tagline: "Масштабируемая основа для школьного и университетского образования, хакатонов и командных соревнований.",
      points: [
        {
          icon: "👥",
          label: "Кооперативный режим на 4 игроков",
          desc: "Архитектура спроектирована для перехода от NPC к живому мультиплееру: Руководитель, Ученый, Баллистик и Инженер."
        },
        {
          icon: "🪐",
          label: "Новые сценарии и миссии",
          desc: "Глубокое радарное картирование океана, солнечный парус в точке Лагранжа L1 и экспедиции дальнего космоса."
        },
        {
          icon: "🏆",
          label: "Образовательный эффект",
          desc: "Превращает сухие формулы системной инженерии и орбитальной механики в захватывающий, наглядный опыт."
        }
      ],
      metrics: [
        { value: "МУЛЬТИПЛЕЕР", label: "Готовность к расширению", color: "text-purple-400" },
        { value: "МОДУЛЬНОСТЬ", label: "Компонентная база React", color: "text-cyan-400" },
        { value: "ДЕМО ГОТОВО", label: "Рабочий прототип доступен", color: "text-emerald-400" }
      ],
      quote: "Мы не просто моделируем ракеты. Мы даем игрокам возможность мыслить как руководители полетов NASA.",
      author: "Команда разработки Space Mission Design Game"
    }
  ]
};

