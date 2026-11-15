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
          description: "Features genuine NASA Earth Venture missions (TROPICS, RainCube) and certified vendors (SpaceX Falcon 9, Rocket Lab Electron, Blue Canyon Technologies)."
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
      category: "STEP 1: MISSION SELECTION",
      title: "Target Orbital Campaign Selection",
      subtitle: "Evaluating Environmental Directives, Launch Windows, and Operational Budgets",
      summary: "The mission begins in the Command Center where the Director selects the primary orbital campaign based on NASA scientific priorities, strict launch windows, and initial capital reserves.",
      bullets: [
        {
          title: "Campaign Choice: Eye of the Cyclone",
          description: "Atmospheric sounding of tropical cyclones and hurricanes in their genesis phase over equatorial oceans, measuring rapid intensification dynamics."
        },
        {
          title: "Initial Flight Parameters",
          description: "Allocated budget of $4,850,000 USD, 92% NASA Trust, and a T-48 Days launch window countdown with 4 active NASA contracts."
        },
        {
          title: "Mission Commitment & Onboarding",
          description: "Clicking 'ACCEPT' immediately commits the command center to this operational objective, broadcasting a radio alert across all crew consoles."
        }
      ],
      screenshotUrl: "./screenshots/02_mission_select.png",
      screenshotCaption: "Mission Selection UI: Available orbital campaigns with telemetry requirements, objectives, and 'ACCEPT' action.",
      keyTakeaway: "Every mission profile sets hard baseline constraints for payload mass, required orbit inclination, and financial margins.",
      stats: [
        { value: "$4.85M", label: "Starting Capital" },
        { value: "T-48 d", label: "Launch Window" },
        { value: "92%", label: "NASA Trust Level" }
      ]
    },
    {
      id: 3,
      slideNumber: "03 / 07",
      category: "STEP 2: SCIENTIST DIRECTIVES",
      title: "Assigning Payload Criteria to the Scientist",
      subtitle: "Configuring Scientific Priorities & Modeling Real-Time Engineering Simulation",
      summary: "The Director opens the Scientist (SCI) dock menu to dispatch a specific payload design directive, triggering a physics-based simulation with a realistic latency countdown.",
      bullets: [
        {
          title: "Directive: Maximum Observation Accuracy",
          description: "Prioritizes science fidelity (98% quality rating) to resolve micro-scale convective updrafts inside cyclone eye walls at higher mass and cost."
        },
        {
          title: "Alternative Design Trade-offs",
          description: "Ultra-Compact Form Factor (2.8 kg / 7 W) vs. Balanced Configuration (183 GHz scanning microwave radiometer, 5.5 kg / 14 W)."
        },
        {
          title: "Real-Time Simulation Latency",
          description: "Clicking 'Assign Directive' engages a 10–20 second simulation timer in the crew dock with live radio chatter confirming hardware sizing."
        }
      ],
      screenshotUrl: "./screenshots/03_sci_directive.png",
      screenshotCaption: "Scientist Crew Menu: Directives modal showing accuracy, mass, power, and cost trade-off alternatives.",
      keyTakeaway: "Directives let the Director govern high-level strategic trade-offs while the specialist crew executes detailed subsystem sizing.",
      stats: [
        { value: "98%", label: "Sounding Accuracy" },
        { value: "10-20s", label: "Simulation Latency" },
        { value: "3 Options", label: "Sensor Architectures" }
      ]
    },
    {
      id: 4,
      slideNumber: "04 / 07",
      category: "STEP 3: ALERTS & HARDWARE VERIFICATION",
      title: "Technical Review & Scientific Sensor Procurement",
      subtitle: "Auditing Full Technical Specifications and Approving the Ka-Band Radar",
      summary: "Upon simulation completion, the Scientist submits a detailed technical report to the Alerts panel. The Director audits mass, power, telemetry, and financial impact before formal procurement.",
      bullets: [
        {
          title: "NASA JPL RainCube Radar Configured",
          description: "Engineered by NASA Jet Propulsion Laboratory: 35.75 GHz Ka-Band Precipitation Radar with an ultra-compact deployable parabolic antenna."
        },
        {
          title: "Rigorous Specifications Audit",
          description: "Dry Mass: 16.40 kg | Power Draw: 45.0 W | Data Rate: 8.5 Mbps | Component Procurement Cost: $1,850,000 USD."
        },
        {
          title: "Procurement Decision & Pipeline Cascade",
          description: "Clicking '✓ Accept Equipment' debits the budget, notifies NASA, and automatically cascades requirements to the Flight Engineer for bus sizing."
        }
      ],
      screenshotUrl: "./screenshots/04_alerts_scientist_report.png",
      screenshotCaption: "Alerts & Technical Reports UI: The Scientist's NASA JPL RainCube radar proposal with full specs and procurement actions.",
      keyTakeaway: "Auditing technical alerts in flight operations prevents downstream cascade failures and validates mission compliance.",
      stats: [
        { value: "16.4 kg", label: "Payload Mass" },
        { value: "45 W", label: "Peak Power" },
        { value: "$1.85M", label: "Hardware Cost" }
      ]
    },
    {
      id: 5,
      slideNumber: "05 / 07",
      category: "STEP 4: SATELLITE BUS SIZING",
      title: "Staged Progression & Flight Engineer Architecture",
      subtitle: "Tracking Flight Readiness Progression and Automated Spacecraft Platform Sizing",
      summary: "Accepting the payload advances mission readiness to 33% (Stage 1 Commissioned). The Flight Engineer immediately initiates structural and electrical sizing for the satellite bus.",
      bullets: [
        {
          title: "Three-Stage Progressive Lifecycle",
          description: "Stage 01: Scientific Payload [Commissioned] ➔ Stage 02: Spacecraft Bus [Active Sizing] ➔ Stage 03: Launch Vehicle [Pending]."
        },
        {
          title: "Automated Power & Mass Margins",
          description: "The Flight Engineer analyzes payload requirements (16.4 kg, 45 W) to calculate solar panel area, battery capacity, and attitude control margins."
        },
        {
          title: "Platform Selection: X-SAT Saturn Microsat Bus",
          description: "Selects Blue Canyon Technologies ESPA-Class bus (38.5 kg, 120 W solar array, 3-axis reaction wheel stabilization, $1,650,000 USD)."
        }
      ],
      screenshotUrl: "./screenshots/05_progress_engineer_bus.png",
      screenshotCaption: "Mission Progress UI: Stage 01 validated (33% readiness) and live telemetry tracking the Flight Engineer's bus calculation.",
      keyTakeaway: "Modular staging ensures that every subsystem seamlessly accommodates payload mass, volume, and power budgets.",
      stats: [
        { value: "33% → 66%", label: "Readiness Advance" },
        { value: "38.5 kg", label: "Dry Bus Mass" },
        { value: "120 W", label: "Solar Generation" }
      ]
    },
    {
      id: 6,
      slideNumber: "06 / 07",
      category: "STEP 5: LAUNCH VEHICLE MATCHING",
      title: "Flight Navigator Trajectory & Booster Matching",
      subtitle: "Evaluating SpaceX Falcon 9 vs. Rocket Lab Electron for LEO Circular Insertion",
      summary: "With payload and bus finalized (54.9 kg total wet mass), the Flight Navigator analyzes orbital mechanics, delta-V requirements, and commercial launch vehicle manifests.",
      bullets: [
        {
          title: "Target Orbit Parameters",
          description: "Low Earth Orbit (LEO) at 550 km altitude with a 30° tropical inclination, requiring 9,350 m/s total orbital insertion delta-V."
        },
        {
          title: "Booster Evaluation: Falcon 9 vs. Electron",
          description: "SpaceX Transporter Rideshare ($2,100,000, multi-payload manifest) vs. Rocket Lab Electron Dedicated ($6,500,000, custom launch window)."
        },
        {
          title: "Navigator Recommendation & Approval",
          description: "The Navigator presents the optimal launch solution in Alerts; clicking '✓ Accept Equipment' integrates the booster and payload adapter."
        }
      ],
      screenshotUrl: "./screenshots/06_alerts_navigator_rocket.png",
      screenshotCaption: "Flight Navigator Alert Report: Commercial launcher comparison, delta-V orbital requirements, and contract sign-off.",
      keyTakeaway: "Trajectory matching couples physical orbital mechanics with commercial aerospace launch contracts and payload adapter limits.",
      stats: [
        { value: "550 km", label: "Target Orbit" },
        { value: "9,350 m/s", label: "Total Delta-V" },
        { value: "Falcon 9", label: "Primary Launcher" }
      ]
    },
    {
      id: 7,
      slideNumber: "07 / 07",
      category: "STEP 6: FLIGHT READINESS",
      title: "100% Mission Commissioning & Pad Staging",
      subtitle: "All Systems Integrated, Flight Readiness Review Cleared, Ready for Launch",
      summary: "All three core mission stages are fully validated and commissioned. Flight readiness reaches 100%, unlocking final launch pad staging and telemetry downlink operations.",
      bullets: [
        {
          title: "Complete Three-Stage Integration",
          description: "Stage 01: JPL RainCube Radar (16.4 kg) | Stage 02: BCT X-SAT Bus (38.5 kg) | Stage 03: SpaceX Falcon 9 Insertion Adapter."
        },
        {
          title: "Mission Operations Dashboard",
          description: "Mission Progress confirms 100% Flight Readiness (3 / 3 stages complete), with real-time budget tracking and active NASA contract compliance."
        },
        {
          title: "Next Milestones: Dynamic Launch Operations",
          description: "Sets the stage for real-time Cape Canaveral weather GO/NO-GO checks, launch sequence ignition, orbit insertion, and Earth observation science."
        }
      ],
      screenshotUrl: "./screenshots/07_mission_ready_100.png",
      screenshotCaption: "Final Mission Progress UI: 100% Flight Readiness achieved with all three engineering stages validated and ready for countdown.",
      keyTakeaway: "From concept directive to 100% launch pad readiness, the simulator proves the power of integrated multidisciplinary space systems engineering.",
      stats: [
        { value: "100%", label: "Flight Readiness" },
        { value: "3 / 3", label: "Stages Commissioned" },
        { value: "GO", label: "Launch Status" }
      ]
    }
  ],
  ru: [
    {
      id: 1,
      slideNumber: "01 / 07",
      category: "ОБЗОР ПРОЕКТА И НАЗВАНИЕ",
      title: "Space Mission Design Game",
      subtitle: "Интегрированный симулятор управления космическими полетами и системной инженерии",
      summary: "Интерактивный веб-симулятор центра управления полетами, объединяющий теоретическую астрофизику и практические инженерные компромиссы при проектировании космических аппаратов.",
      bullets: [
        {
          title: "Роль руководителя полета (CMD)",
          description: "Игрок выступает в роли Mission Director, управляя рабочими процессами и выдавая технические директивы специализированному экипажу специалистов."
        },
        {
          title: "Полный жизненный цикл миссии",
          description: "Моделирование всей цепочки: от научной полезной нагрузки и выбора сенсоров до платформы спутника, баллистики и интеграции с ракетой-носителем."
        },
        {
          title: "Реалистичная аэрокосмическая база США",
          description: "Реальные миссии программы NASA Earth Venture (RainCube, TROPICS) и сертифицированные подрядчики (SpaceX Falcon 9, Rocket Lab, Blue Canyon Technologies)."
        }
      ],
      screenshotUrl: "./screenshots/01_main_menu.png",
      screenshotCaption: "Главное меню: Запуск одиночной кампании, архитектура кооперативного режима и параметры системы.",
      keyTakeaway: "Ключевая ценность: Обучение через практику — превращение абстрактных инженерных ограничений в наглядный и увлекательный геймплей.",
      stats: [
        { value: "4 Роли", label: "CMD, SCI, NAV, ENG" },
        { value: "100% США", label: "NASA и коммерческие технологии" },
        { value: "USD ($)", label: "Реалистичная экономика" }
      ]
    },
    {
      id: 2,
      slideNumber: "02 / 07",
      category: "ЭТАП 1: ВЫБОР МИССИИ",
      title: "Выбор целевой орбитальной кампании",
      subtitle: "Оценка экологических директив, стартового окна и операционного бюджета",
      summary: "Миссия начинается в Центре управления полетами, где Руководитель выбирает ключевую кампанию на основе научных приоритетов NASA, стартового окна и доступного бюджета.",
      bullets: [
        {
          title: "Выбор кампании: «Око циклона»",
          description: "Зондирование тропических ураганов и циклонов в фазе зарождения над океаном, измерение динамики и скорости набора разрушительной силы."
        },
        {
          title: "Стартовые параметры полета",
          description: "Бюджет $4,850,000 USD, доверие ЦУП 92%, окно запуска Фаза 1 T-48 дней и 4 активных контракта NASA."
        },
        {
          title: "Принятие миссии в работу",
          description: "Нажатие кнопки «ПРИНЯТЬ» фиксирует целевую задачу и оповещает членов экипажа в радиоэфире о начале проектирования."
        }
      ],
      screenshotUrl: "./screenshots/02_mission_select.png",
      screenshotCaption: "Интерфейс выбора миссий: Список доступных кампаний с техническими требованиями и кнопкой подтверждения.",
      keyTakeaway: "Каждая целевая миссия задает жесткие базовые требования к массе оборудования, наклонению орбиты и допустимому бюджету.",
      stats: [
        { value: "$4.85M", label: "Стартовый капитал" },
        { value: "T-48 дн", label: "Окно запуска" },
        { value: "92%", label: "Доверие NASA" }
      ]
    },
    {
      id: 3,
      slideNumber: "03 / 07",
      category: "ЭТАП 2: ДИРЕКТИВЫ УЧЕНОМУ",
      title: "Выдача директивы Ученому на подбор приборов",
      subtitle: "Конфигурация научных приоритетов и запуск симуляции с задержкой",
      summary: "Руководитель открывает меню Ученого (SCI) в нижнем доке экипажа и выбирает директиву для полезной нагрузки, запуская реальный расчет с таймером симуляции.",
      bullets: [
        {
          title: "Директива: Максимальная точность зондирования",
          description: "Приоритет качества наблюдений (98%) для разрешения конвективных восходящих потоков внутри глаза урагана ценой повышенной массы и стоимости."
        },
        {
          title: "Инженерные альтернативы",
          description: "Ультракомпактный форм-фактор (2.8 кг / 7 Вт) против Сбалансированной конфигурации (радиометр 183 ГГц, 5.5 кг / 14 Вт)."
        },
        {
          title: "Симуляция в реальном времени",
          description: "Нажатие «Назначить директиву» запускает обратный отсчет симуляции (10–20 сек) со звуковым и радиооповещением экипажа."
        }
      ],
      screenshotUrl: "./screenshots/03_sci_directive.png",
      screenshotCaption: "Меню Ученого: Выпадающее окно директив с параметрами точности, массы, мощности и стоимости.",
      keyTakeaway: "Директивы позволяют Руководителю управлять стратегией миссии, делегируя расчет узлов профильным специалистам.",
      stats: [
        { value: "98%", label: "Точность зондирования" },
        { value: "10-20с", label: "Таймер симуляции" },
        { value: "3 Варианта", label: "Архитектуры сенсоров" }
      ]
    },
    {
      id: 4,
      slideNumber: "04 / 07",
      category: "ЭТАП 3: ОПОВЕЩЕНИЯ И ПРИБОРЫ",
      title: "Технический аудит и утверждение полезной нагрузки",
      subtitle: "Проверка спецификаций в Оповещениях и закупка Ka-Band радара",
      summary: "После завершения симуляции Ученый направляет отчет в раздел Оповещений. Руководитель проверяет массу, энергопотребление и смету перед утверждением закупки.",
      bullets: [
        {
          title: "NASA JPL RainCube Radar сконфигурирован",
          description: "Разработка Лаборатории реактивного движения NASA: радар осадков Ka-диапазона (35.75 ГГц) с компактной складной параболической антенной."
        },
        {
          title: "Аудит технических спецификаций",
          description: "Сухая масса: 16.40 кг | Мощность: 45.0 Вт | Скорость данных: 8.5 Мбит/с | Стоимость закупки: $1,850,000 USD."
        },
        {
          title: "Утверждение и каскадный переход",
          description: "Нажатие «✓ Принять оборудование» списывает бюджет и автоматически передает ТЗ Бортовому инженеру для расчета спутниковой платформы."
        }
      ],
      screenshotUrl: "./screenshots/04_alerts_scientist_report.png",
      screenshotCaption: "Раздел Оповещений: Технический отчет Ученого по радару RainCube с полными ТТХ и кнопками утверждения.",
      keyTakeaway: "Своевременный аудит отчетов в ЦУП исключает каскадные ошибки и гарантирует соответствие миссии требованиям заказчика.",
      stats: [
        { value: "16.4 кг", label: "Масса полезной нагрузки" },
        { value: "45 Вт", label: "Пиковая мощность" },
        { value: "$1.85M", label: "Стоимость прибора" }
      ]
    },
    {
      id: 5,
      slideNumber: "05 / 07",
      category: "ЭТАП 4: ПЛАТФОРМА СПУТНИКА",
      title: "Поэтапный прогресс и расчет Бортового инженера",
      subtitle: "Отслеживание готовности миссии и автоматический подбор платформы спутника",
      summary: "Принятие оборудования переводит миссию на 33% готовности (Этап 1 сдан). Бортовой инженер мгновенно начинает расчет служебной платформы и энергосистемы.",
      bullets: [
        {
          title: "Трехэтапный жизненный цикл сборки",
          description: "Этап 01: Научные приборы [Принято] ➔ Этап 02: Платформа спутника [Расчет] ➔ Этап 03: Ракета-носитель [В ожидании]."
        },
        {
          title: "Автоматический расчет энергобаланса",
          description: "Инженер анализирует требования радара (16.4 кг, 45 Вт), вычисляя необходимую площадь солнечных панелей, емкость АКБ и маховики ориентации."
        },
        {
          title: "Подбор платформы: X-SAT Saturn Microsat Bus",
          description: "Выбрана микроспутниковая платформа Blue Canyon Technologies класса ESPA (38.5 кг, 120 Вт панели, 3-осевая стабилизация, $1,650,000 USD)."
        }
      ],
      screenshotUrl: "./screenshots/05_progress_engineer_bus.png",
      screenshotCaption: "Прогресс миссии: Этап 01 валидирован (33% готовности), активен расчет служебного борта спутника инженером.",
      keyTakeaway: "Модульная структура гарантирует точное соответствие бортовой платформы габаритам, массе и энергопотреблению научной полезной нагрузки.",
      stats: [
        { value: "33% → 66%", label: "Рост готовности" },
        { value: "38.5 кг", label: "Сухая масса борта" },
        { value: "120 Вт", label: "Генерация энергии" }
      ]
    },
    {
      id: 6,
      slideNumber: "06 / 07",
      category: "ЭТАП 5: РАКЕТА-НОСИТЕЛЬ",
      title: "Баллистический расчет и выбор ракеты-носителя",
      subtitle: "Сравнение SpaceX Falcon 9 и Rocket Lab Electron для выведения на низкую околоземную орбиту",
      summary: "После формирования связки полезной нагрузки и платформы (54.9 кг), Баллистик рассчитывает орбитальную механику, запас характеристической скорости (дельта-V) и подбирает ракету.",
      bullets: [
        {
          title: "Параметры целевой орбиты",
          description: "Низкая околоземная орбита (НОО) высотой 550 км с наклонением 30°, требующая запаса характеристической скорости 9 350 м/с."
        },
        {
          title: "Сравнение носителей: Falcon 9 vs. Electron",
          description: "SpaceX Transporter попутная нагрузка ($2,100,000, общий пуск) против выделенного запуска Rocket Lab Electron ($6,500,000, персональное окно)."
        },
        {
          title: "Рекомендация Баллистика и согласование",
          description: "Баллистик формирует отчет в Оповещениях; нажатие «✓ Принять оборудование» завершает контрактацию пусковых услуг."
        }
      ],
      screenshotUrl: "./screenshots/06_alerts_navigator_rocket.png",
      screenshotCaption: "Отчет Баллистика в Оповещениях: Сравнение коммерческих ракет, дельта-V и подписание контракта на запуск.",
      keyTakeaway: "Баллистическое планирование связывает физику орбитального движения с коммерческими контрактами и адаптерами полезной нагрузки.",
      stats: [
        { value: "550 км", label: "Целевая орбита" },
        { value: "9 350 м/с", label: "Дельта-V выведения" },
        { value: "Falcon 9", label: "Выбранный носитель" }
      ]
    },
    {
      id: 7,
      slideNumber: "07 / 07",
      category: "ЭТАП 6: ГОТОВНОСТЬ К СТАРТУ",
      title: "100% готовность миссии и подготовка к старту",
      subtitle: "Все бортовые системы интегрированы, предполетный контроль пройден, готовность к старту",
      summary: "Все три ключевых этапа проектирования успешно пройдены и утверждены. Готовность космической миссии достигает 100%, открывая финальную стадию запуска.",
      bullets: [
        {
          title: "Полная трехэтапная интеграция",
          description: "Этап 01: Радар JPL RainCube (16.4 кг) | Этап 02: Платформа BCT X-SAT (38.5 кг) | Этап 03: Адаптер SpaceX Falcon 9."
        },
        {
          title: "Итоговый пульт управления миссией",
          description: "Экран прогресса миссии подтверждает 100% готовность (3 из 3 этапов завершены), фиксацию бюджета и выполнение критериев контракта NASA."
        },
        {
          title: "Следующие горизонты: Динамика запуска",
          description: "Переход к контролю метеоусловий космодрома Канаверал (GO/NO-GO), зажиганию ракетных ступеней, выведению на орбиту и сбору метеоданных."
        }
      ],
      screenshotUrl: "./screenshots/07_mission_ready_100.png",
      screenshotCaption: "Финальный экран Прогресса миссии: 100% готовность к полету, все три инженерные подсистемы согласованы и готовы к обратному отсчету.",
      keyTakeaway: "От формулирования научной директивы до 100% готовности на стартовом столе — симулятор демонстрирует мощь системной аэрокосмической инженерии.",
      stats: [
        { value: "100%", label: "Готовность к полету" },
        { value: "3 / 3", label: "Этапа согласовано" },
        { value: "GO", label: "Статус к запуску" }
      ]
    }
  ]
};
