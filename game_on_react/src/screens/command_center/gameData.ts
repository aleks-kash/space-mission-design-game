import { CrewMember, CrewRole, EquipmentSpec, SciPriorityId } from './types';
import { Language } from './i18n';

export function getCyclonePayloads(lang: Language = 'en'): Record<SciPriorityId, EquipmentSpec> {
  const isRu = lang === 'ru';
  return {
    accuracy: {
      id: 'payload-ka-radar',
      category: 'payload',
      priorityId: 'accuracy',
      name: isRu
        ? 'NASA JPL RainCube Ka-Band Precipitation Radar (35.75 ГГц)'
        : 'NASA JPL RainCube Ka-Band Precipitation Radar (35.75 GHz)',
      code: 'JPL-RADAR // KA-BAND',
      summary: isRu
        ? 'Когерентный доплеровский радар осадков JPL NASA: 3D-сканирование вертикальных потоков и стенки глаза урагана (точность 98%).'
        : 'Coherent Doppler precipitation radar from NASA JPL: 3D eyewall convection scanning and updraft profiling (98% fidelity).',
      details: isRu
        ? 'Разработка Лаборатории реактивного движения NASA (JPL). Активный миллиметровый радар с разворачиваемой параболической антенной 0.5 м. Позволяет просвечивать плотную облачность тропического циклона и измерять скорость восходящих конвективных вихрей внутри ядра шторма.'
        : 'Engineered by NASA Jet Propulsion Laboratory (JPL). Features a 0.5m deployable mesh reflector antenna. Penetrates dense tropical storm clouds to measure internal convection and eye-wall intensification in real time.',
      massKg: 16.4,
      volumeU: isRu ? '6U (12.0 л)' : '6U (12.0 L)',
      powerW: 45,
      researchQuality: 98,
      costCr: 1850000,
    },
    compact: {
      id: 'payload-gnss-refl',
      category: 'payload',
      priorityId: 'compact',
      name: 'NASA CYGNSS Delay Doppler Mapping Instrument (DDMI)',
      code: 'SWRI-GNSS // L1-DDMI',
      summary: isRu
        ? 'Сверхлегкий приемник GPS-рефлектометрии NASA CYGNSS для измерения приземного ветра над океаном (2.8 кг, 7 Вт).'
        : 'Ultra-lightweight NASA CYGNSS GPS reflectometry instrument measuring ocean surface wind speeds (2.8 kg, 7 W).',
      details: isRu
        ? 'Штатный прибор миссии NASA CYGNSS (разработка SwRI и Surrey). Анализирует рассеяние сигналов GPS L1 от взволнованной поверхности океана внутри тропических штормов. Минимальная масса и энергопотребление, но не фиксирует высотный температурный профиль.'
        : 'Primary payload of the NASA CYGNSS constellation (SwRI / Surrey). Analyzes GPS L1 specular ocean reflections across hurricane belts. Lowest mass and bus power drain, though lacking vertical thermodynamic profiling.',
      massKg: 2.8,
      volumeU: isRu ? '1.5U (2.2 л)' : '1.5U (2.2 L)',
      powerW: 7,
      researchQuality: 68,
      costCr: 520000,
    },
    balance: {
      id: 'payload-mw-radiometer',
      category: 'payload',
      priorityId: 'balance',
      name: isRu
        ? 'MIT Lincoln Lab MicroMAS-2 Microwave Radiometer (90–205 ГГц)'
        : 'MIT Lincoln Lab MicroMAS-2 Microwave Radiometer (90–205 GHz)',
      code: 'NASA-TROPICS // MWR-12CH',
      summary: isRu
        ? 'Штатный 12-канальный радиометр миссии NASA TROPICS: профиль температуры ядра и влажности шторма.'
        : 'NASA TROPICS mission 12-channel scanning radiometer: core thermodynamic temperature & precipitation sounding.',
      details: isRu
        ? 'Сканирующий микроволновый радиометр лаборатории Линкольна MIT для созвездия NASA TROPICS. Работает на частотах поглощения кислорода (118 ГГц) и водяного пара (183 ГГц), фиксируя взрывную интенсификацию и прогрев центрального ядра урагана.'
        : 'Developed by MIT Lincoln Laboratory for the NASA TROPICS CubeSat constellation. Sounding channels across oxygen (118 GHz) and water vapor (183 GHz) lines measure rapid barometric drops and warm-core anomaly growth.',
      massKg: 5.5,
      volumeU: isRu ? '3U (4.8 л)' : '3U (4.8 L)',
      powerW: 14,
      researchQuality: 88,
      costCr: 980000,
    },
  };
}

export function buildSatelliteSpecForPayload(payload: EquipmentSpec, lang: Language = 'en'): EquipmentSpec {
  const isRu = lang === 'ru';
  if (payload.massKg > 10) {
    return {
      id: 'sat-heavy-bus',
      category: 'satellite',
      name: 'Blue Canyon Technologies ESPA-Class Microsat Bus «X-SAT Saturn»',
      code: 'BCT-BUS // ESPA-XSAT',
      summary: isRu
        ? 'Американская микроспутниковая платформа BCT (110 Вт, трехосная стабилизация, термоконтур под радар JPL).'
        : 'BCT US-manufactured ESPA-class bus (110W generation, 3-axis reaction wheels, active thermal loop for JPL radar).',
      details: isRu
        ? 'Платформа повышенной грузоподъемности от Blue Canyon Technologies (Колорадо, США), используемая в миссиях NASA. Оснащена прецизионными звездными датчиками, маховиками и солнечными панелями 110 Вт для питания радара Ka-диапазона.'
        : 'High-payload-capacity bus by Blue Canyon Technologies (Boulder, CO, USA) flown on NASA scientific missions. Equipped with fine star trackers, reaction wheel assemblies, and 110W peak solar power.',
      massKg: 48.0,
      volumeU: isRu ? 'ESPA-шина 60×60×80 см' : 'ESPA-class 60×60×80 cm',
      powerW: 110,
      researchQuality: payload.researchQuality,
      costCr: 1650000,
    };
  }
  if (payload.massKg <= 3.5) {
    return {
      id: 'sat-nano-3u',
      category: 'satellite',
      name: 'Blue Canyon Technologies XB3 3U CubeSat Bus',
      code: 'BCT-BUS // CUBESAT-3U',
      summary: isRu
        ? 'Компактная американская платформа стандарта NASA CubeSat 3U с системой ориентации XACT.'
        : 'Compact NASA CubeSat 3U bus from Blue Canyon Technologies featuring integrated XACT ADCS.',
      details: isRu
        ? 'Ультралегкое шасси серии XB от Blue Canyon Technologies. Позволяет разместить прибор GPS-рефлектометрии DDMI при минимальных затратах бюджета NASA Earth Venture.'
        : 'Ultra-lightweight XB-series CubeSat chassis by Blue Canyon Technologies. Hosts the DDMI reflectometry instrument with minimal NASA Earth Venture mission cost overhead.',
      massKg: 6.2,
      volumeU: isRu ? '3U (10×10×34 см)' : '3U (10×10×34 cm)',
      powerW: 18,
      researchQuality: payload.researchQuality,
      costCr: 480000,
    };
  }
  return {
    id: 'sat-cubesat-6u',
    category: 'satellite',
    name: isRu
      ? 'Blue Canyon Technologies 6U CubeSat Bus (платформа миссии NASA TROPICS)'
      : 'Blue Canyon Technologies 6U CubeSat Bus (NASA TROPICS Spacecraft Bus)',
    code: 'BCT-BUS // TROPICS-6U',
    summary: isRu
      ? 'Оригинальная 6U-платформа миссии NASA TROPICS: вращающийся сканер радиометра и солнечные крылья 45 Вт.'
      : 'Flight-proven NASA TROPICS 6U spacecraft bus: radiometer momentum compensation and 45W solar arrays.',
      details: isRu
      ? 'Серийная американская шина 6U от Blue Canyon Technologies, специально спроектированная по контракту NASA для группировки TROPICS. Обеспечивает компенсацию момента вращения антенны радиометра MicroMAS-2.'
      : 'Flight-qualified 6U smallsat bus from Blue Canyon Technologies built under NASA contract for TROPICS constellation. Balances continuous spinning radiometer payload momentum.',
    massKg: 14.5,
    volumeU: isRu ? '6U (20×10×34 см)' : '6U (20×10×34 cm)',
    powerW: 45,
    researchQuality: payload.researchQuality,
    costCr: 890000,
  };
}

export function buildRocketSpecForSystem(
  payload: EquipmentSpec,
  satellite: EquipmentSpec,
  lang: Language = 'en'
): EquipmentSpec {
  const isRu = lang === 'ru';
  const totalMass = +(payload.massKg + satellite.massKg).toFixed(1);
  if (totalMass > 40) {
    return {
      id: 'rocket-medium',
      category: 'rocket',
      name: isRu
        ? 'SpaceX Falcon 9 Block 5 (Программа NASA VADR / Rideshare)'
        : 'SpaceX Falcon 9 Block 5 (NASA VADR / Rideshare Program)',
      code: 'SPACEX // SLC-40 CAPE CANAVERAL',
      summary: isRu
        ? `Пуск со стартового комплекса SLC-40 (Мыс Канаверал, Флорида, США). Выведение ${totalMass} кг на орбиту 550 км (32°).`
        : `Launch from SLC-40 (Cape Canaveral, FL, USA). Orbital insertion of ${totalMass} kg into 550 km at 32° inclination.`,
      details: isRu
        ? 'Двухступенчатая ракета-носитель SpaceX Falcon 9, сертифицированная NASA Launch Services Program. Старт с космодрома на мысе Канаверал (Флорида) обеспечивает прямое выведение аппарата над тропическим поясом Атлантики.'
        : 'Two-stage orbital rocket certified by NASA Launch Services Program. Launch from Cape Canaveral Space Force Station (Florida) provides direct orbital plane injection over Atlantic storm belts.',
      massKg: totalMass,
      volumeU: isRu ? 'Адаптер ESPA Grande' : 'ESPA Grande Fairing Ring',
      powerW: 0,
      researchQuality: payload.researchQuality,
      costCr: 2100000,
      orbitSpec: isRu ? '550 км // наклон 32.0° (Мыс Канаверал, США)' : '550 km // 32.0° Inc (Cape Canaveral, USA)',
    };
  }
  return {
    id: 'rocket-microlauncher',
    category: 'rocket',
    name: isRu
      ? 'Rocket Lab Electron (NASA VCLS / Космодром Уоллопс, Вирджиния, США)'
      : 'Rocket Lab Electron (NASA VCLS / Wallops Island LC-2, VA, USA)',
    code: 'ROCKETLAB // LC-2 WALLOPS USA',
    summary: isRu
      ? `Штатный носитель миссии NASA TROPICS. Старт с LC-2 (о. Уоллопс, США), выведение ${totalMass} кг на 550 км (наклон 30°).`
      : `Primary NASA TROPICS launch vehicle. Liftoff from LC-2 (Wallops, VA, USA), inserting ${totalMass} kg to 550 km (30° inc).`,
    details: isRu
      ? 'Американская ракета-носитель сверхлегкого класса Rocket Lab Electron с разгонной ступенью Kick Stage (двигатель Curie). Именно эта ракета со стартового комплекса LC-2 в Вирджинии (США) вывела спутники NASA TROPICS на целевую орбиту 30°.'
      : 'Carbon-composite dedicated smallsat launcher with 3D-printed Rutherford engines and Curie-powered Kick Stage. Flown from Virginia Spaceport LC-2 (USA) for NASA TROPICS constellation orbital insertion.',
    massKg: totalMass,
    volumeU: isRu ? 'Диспенсер Maxwell 6U' : 'Maxwell 6U Dispenser',
    powerW: 0,
    researchQuality: payload.researchQuality,
    costCr: 1150000,
    orbitSpec: isRu ? '550 км // наклон 30.0° (Уоллопс LC-2, США)' : '550 km // 30.0° Inc (Wallops LC-2, USA)',
  };
}

export function getLocalizedCrewMembers(lang: Language = 'en'): Record<CrewRole, CrewMember> {
  const isRu = lang === 'ru';

  return {
    cmd: {
      id: 'cmd',
      number: '01 // CMD',
      name: isRu ? 'Руководитель' : 'Director',
      title: isRu ? 'Командование миссией NASA' : 'NASA Flight Operations Command',
      badge: isRu ? 'CMD // РУКОВОДИТЕЛЬ' : 'CMD // MISSION DIRECTOR',
      accentBg: 'from-[#1e3a8a] via-[#172554] to-[#0f172a]',
      accentBorder: 'border-blue-500',
      accentText: 'text-blue-400',
      quote: isRu
        ? '«Командование: стартовый комплекс во Флориде и Уоллопс готовы. Ожидается утверждение миссии.»'
        : '«Command: Cape Canaveral and Wallops complexes are standing by. Awaiting flight confirmation.»',
      resources: [
        {
          id: 'budget',
          label: isRu ? 'БЮДЖЕТ' : 'BUDGET',
          value: '$4,850,000',
          subValue: isRu ? '-$120K/МЕС' : '-$120K/MO',
          isPositive: false,
          themeColor: 'emerald',
          popoverTitle: isRu ? 'ФИНАНСОВЫЙ АУДИТ // БЮДЖЕТ МИССИИ NASA' : 'FINANCIAL AUDIT // NASA MISSION BUDGET',
          popoverDetails: [
            { label: isRu ? 'Текущий баланс миссии:' : 'Active Mission Allocation:', value: '$4,850,000 USD', color: 'text-emerald-400' },
            { label: isRu ? 'Операционный расход:' : 'Monthly Operational Burn:', value: '-$120,000 / mo', color: 'text-rose-400' },
            { label: isRu ? 'Грант NASA Earth Venture:' : 'NASA Earth Venture Grant:', value: '+$500,000 reserve', color: 'text-cyan-400' },
            { label: isRu ? 'База запуска:' : 'Launch Complex Site:', value: 'Cape Canaveral / Wallops, USA', color: 'text-slate-300' },
          ],
          popoverNote: isRu
            ? 'Все расчеты с подрядчиками США (JPL, MIT LL, BCT, Rocket Lab, SpaceX) ведутся в долларах США (USD).'
            : 'All contracts with US aerospace vendors (JPL, MIT LL, BCT, Rocket Lab, SpaceX) are audited in USD.',
        },
        {
          id: 'trust',
          label: isRu ? 'ДОВЕРИЕ ЦУП' : 'NASA TRUST',
          value: '92%',
          subValue: isRu ? '[ВЫСОКОЕ]' : '[HIGH]',
          isPositive: true,
          themeColor: 'cyan',
          popoverTitle: isRu ? 'РЕПУТАЦИОННЫЙ ИНДЕКС // ДОВЕРИЕ ЦУП' : 'DIRECTORATE STANDING // NASA TRUST',
          popoverDetails: [
            { label: isRu ? 'Лояльность дирекции:' : 'Directorate Approval:', value: isRu ? '92% [ВЫСОКАЯ]' : '92% [HIGH]', color: 'text-cyan-400' },
            { label: isRu ? 'Штрафные санкции:' : 'Compliance Infractions:', value: '0', color: 'text-emerald-400' },
            { label: isRu ? 'Поддержка совета директоров:' : 'Steering Board Support:', value: '8 / 9 votes', color: 'text-slate-300' },
          ],
          popoverNote: isRu
            ? 'ЦУП готов одобрить рискованные маневры при согласии научного отдела.'
            : 'NASA HQ board will clear technical trade-offs provided science fidelity remains optimal.',
        },
        {
          id: 'window',
          label: isRu ? 'ОКНО ЗАПУСКА' : 'LAUNCH WINDOW',
          value: isRu ? 'Т-48 дней' : 'T-48 Days',
          subValue: isRu ? 'ФАЗА 1' : 'PHASE 1',
          isWarning: true,
          themeColor: 'amber',
          popoverTitle: isRu ? 'БАЛЛИСТИЧЕСКОЕ ОКНО // ТАЙМЕР СТАРТА' : 'BALLISTIC WINDOW // COUNTDOWN CLOCK',
          popoverDetails: [
            { label: isRu ? 'Орбитальная конфигурация:' : 'Orbital Geometry:', value: 'T-48d 14h', color: 'text-amber-400' },
            { label: isRu ? 'Сезон циклонов:' : 'Tropical Cyclone Season:', value: 'Atlantic Basin Active', color: 'text-slate-300' },
            { label: isRu ? 'Резервное окно:' : 'Secondary Window:', value: '+180 days', color: 'text-rose-400' },
          ],
          popoverNote: isRu
            ? 'Пропуск окна приведет к старту вне пика сезона зарождения ураганов над океаном.'
            : 'Missing this window delays launch outside the ocean storm rapid cyclogenesis season.',
        },
        {
          id: 'contracts',
          label: isRu ? 'КОНТРАКТЫ' : 'CONTRACTS',
          value: isRu ? '4 активных' : '4 Active',
          subValue: isRu ? 'МИССИЯ' : 'MISSION',
          themeColor: 'blue',
          popoverTitle: isRu ? 'КОНТРАКТНЫЕ ОБЯЗАТЕЛЬСТВА // СТАТУС' : 'PROGRAM DELIVERABLES // STATUS',
          popoverDetails: [
            { label: isRu ? 'Спектрорадиометрия штормов:' : 'Storm Radiometry Profile:', value: isRu ? 'В процессе' : 'In Progress', color: 'text-blue-400' },
            { label: isRu ? 'Совместимость с обтекателем:' : 'Fairing Clearance Fit-Check:', value: isRu ? 'Готовность 85%' : '85% Ready', color: 'text-emerald-400' },
            { label: isRu ? 'Лицензия FAA на пуск:' : 'FAA Orbital Launch License:', value: isRu ? 'Ожидает ТЗ' : 'Awaiting Review', color: 'text-amber-400' },
          ],
          popoverNote: isRu
            ? 'Успешная сдача пакетов разблокирует грант на расширенную группировку спутников.'
            : 'Fulfilling milestones unlocks extended constellation expansion grants.',
        },
      ],
    },
    sci: {
      id: 'sci',
      number: '02 // SCI',
      name: isRu ? 'Ученый' : 'Scientist',
      title: isRu ? 'Научный отдел и спектрометрия' : 'Science Operations & Sounding',
      badge: isRu ? 'SCI // НАУЧНЫЙ ОТДЕЛ' : 'SCI // SCIENCE DIVISION',
      accentBg: 'from-[#065f46] via-[#064e3b] to-[#022c22]',
      accentBorder: 'border-emerald-500',
      accentText: 'text-emerald-400',
      quote: isRu
        ? '«Научный отдел: калибровка радиометрических каналов завершена. Готовы к анализу ураганов.»'
        : '«Science: Radiometer channels calibrated. Prepared for tropical cyclogenesis sounding.»',
      resources: [
        {
          id: 'samples',
          label: isRu ? 'СКАНИРОВАНИЕ ШТОРМА' : 'STORM SOUNDINGS',
          value: '18 / 50',
          subValue: isRu ? '+3 В ОЧЕРЕДИ' : '+3 QUEUED',
          isPositive: true,
          themeColor: 'emerald',
          popoverTitle: isRu ? 'АРХИВ НАБЛЮДЕНИЙ // ТЕЛЕМЕТРИЯ' : 'OBSERVATION ARCHIVE // TELEMETRY',
          popoverDetails: [
            { label: isRu ? 'Обработано витков:' : 'Processed Storm Passes:', value: '18 / 50 orbits', color: 'text-emerald-400' },
            { label: isRu ? 'Канал 183 ГГц (Влажность):' : '183 GHz Vapor Channel:', value: 'Nominal', color: 'text-cyan-400' },
            { label: isRu ? 'Разрешение ядра урагана:' : 'Eyewall Grid Resolution:', value: '15 km footprint', color: 'text-slate-300' },
          ],
          popoverNote: isRu ? 'Сенсоры откалиброваны по стандарту NOAA/NASA.' : 'Sensors calibrated to NOAA/NASA operational standards.',
        },
        {
          id: 'isotope',
          label: isRu ? 'ТОЧНОСТЬ ДАННЫХ' : 'DATA FIDELITY',
          value: '94.2%',
          subValue: isRu ? '[СТАБИЛЬНО]' : '[STABLE]',
          isPositive: true,
          themeColor: 'cyan',
          popoverTitle: isRu ? 'МЕТРОЛОГИЯ // ТОЧНОСТЬ ИЗМЕРЕНИЙ' : 'METROLOGY // SENSOR PRECISION',
          popoverDetails: [
            { label: isRu ? 'Радиометрическая точность:' : 'Radiometric Sensitivity NEΔT:', value: '0.45 K', color: 'text-cyan-400' },
            { label: isRu ? 'Отношение сигнал/шум:' : 'SNR Margin:', value: '+14 dB', color: 'text-slate-300' },
            { label: isRu ? 'Смещение калибровки:' : 'Blackbody Target Drift:', value: '< 0.05 K', color: 'text-emerald-400' },
          ],
          popoverNote: isRu ? 'Погрешность в пределах допуска климатических моделей.' : 'Margins strictly within operational forecast thresholds.',
        },
        {
          id: 'power',
          label: isRu ? 'МОЩНОСТЬ ПРИБОРА' : 'INSTRUMENT POWER',
          value: '14 W',
          subValue: isRu ? 'НОРМА' : 'NOMINAL',
          themeColor: 'amber',
          popoverTitle: isRu ? 'ЭНЕРГЕТИКА // НАУЧНАЯ НАГРУЗКА' : 'POWER BUS // SCIENCE LOAD',
          popoverDetails: [
            { label: isRu ? 'Приемный тракт СВЧ:' : 'RF Front-End Receiver:', value: '8.5 W', color: 'text-amber-400' },
            { label: isRu ? 'Цифровой процессор FPGA:' : 'Onboard FPGA Correlator:', value: '5.5 W', color: 'text-amber-300' },
            { label: isRu ? 'Запас солнечных батарей:' : 'Solar Array Power Margin:', value: '+200%', color: 'text-emerald-400' },
          ],
          popoverNote: isRu ? 'Потребление в норме для шины CubeSat.' : 'Power balance verified for CubeSat orbital eclipse profile.',
        },
        {
          id: 'data',
          label: isRu ? 'ДАННЫЕ ЗОНДА' : 'DOWNLINK FLOW',
          value: '1.42 GB',
          subValue: '120 MB/S',
          themeColor: 'purple',
          popoverTitle: isRu ? 'ТЕЛЕМЕТРИЧЕСКИЙ ПОТОК // СВЯЗЬ' : 'DOWNLINK TELEMETRY // COMMS',
          popoverDetails: [
            { label: isRu ? 'Сырой объем прохода:' : 'Raw Pass Archive:', value: '1.42 GB / pass', color: 'text-purple-400' },
            { label: isRu ? 'Скорость X-диапазона:' : 'X-band Downlink Rate:', value: '120 Mbps', color: 'text-emerald-400' },
            { label: isRu ? 'Потери пакетов:' : 'Bit Error Rate:', value: '< 10⁻⁸', color: 'text-slate-300' },
          ],
          popoverNote: isRu ? 'Сброс данных через станции NASA Near Space Network.' : 'Data downlink routed via NASA Near Space Network stations.',
        },
      ],
    },
    nav: {
      id: 'nav',
      number: '03 // NAV',
      name: isRu ? 'Баллистик' : 'Navigator',
      title: isRu ? 'Навигация и баллистика орбит' : 'Orbital Dynamics & Flight Trajectory',
      badge: isRu ? 'NAV // БАЛЛИСТИКА' : 'NAV // FLIGHT DYNAMICS',
      accentBg: 'from-[#581c87] via-[#3b0764] to-[#1e1b4b]',
      accentBorder: 'border-purple-500',
      accentText: 'text-purple-400',
      quote: isRu
        ? '«Баллистика: орбита 30°–35° LEO обеспечивает покрытие всех океанических бассейнов штормов.»'
        : '«Navigation: 30°–35° low inclination ensures full revisits over equatorial storm nurseries.»',
      resources: [
        {
          id: 'delta_v',
          label: isRu ? 'ЗАПАС DELTA-V' : 'DELTA-V BUDGET',
          value: isRu ? '1,420 м/с' : '1,420 m/s',
          subValue: isRu ? '[ДОСТАТОЧНО]' : '[OPTIMAL]',
          isPositive: true,
          themeColor: 'emerald',
          popoverTitle: isRu ? 'БАЛЛИСТИЧЕСКИЙ БЮДЖЕТ // РАЗГОН' : 'PROPULSION MARGIN // DELTA-V',
          popoverDetails: [
            { label: isRu ? 'Довыведение РБ (Kick Stage):' : 'Kick Stage Circularization:', value: isRu ? '380 м/с' : '380 m/s', color: 'text-slate-300' },
            { label: isRu ? 'Фазирование созвездия КА:' : 'Constellation Phasing Maneuver:', value: isRu ? '450 м/с' : '450 m/s', color: 'text-cyan-400' },
            { label: isRu ? 'Удержание наклонения:' : 'Inclination Station-Keeping:', value: isRu ? '410 м/с' : '410 m/s', color: 'text-amber-400' },
            { label: isRu ? 'Резерв утилизации с орбиты:' : 'De-orbit Reserve (NASA Std):', value: isRu ? '180 м/с' : '180 m/s', color: 'text-emerald-400' },
          ],
          popoverNote: isRu ? 'Баллистический бюджет полностью удовлетворяет требованиям NASA.' : 'Total delta-V satisfies NASA orbital lifetime regulations.',
        },
        {
          id: 'orbit',
          label: isRu ? 'ВЫСОТА ОРБИТЫ' : 'ORBIT ALTITUDE',
          value: '550 km',
          subValue: isRu ? 'НАКЛОН 30°' : '30° INC',
          themeColor: 'cyan',
          popoverTitle: isRu ? 'ПАРАМЕТРЫ ЦЕЛЕВОЙ ОРБИТЫ' : 'TARGET ORBITAL PARAMETERS',
          popoverDetails: [
            { label: isRu ? 'Перигей:' : 'Perigee:', value: '550.0 km', color: 'text-cyan-400' },
            { label: isRu ? 'Апогей:' : 'Apogee:', value: '550.0 km', color: 'text-slate-300' },
            { label: isRu ? 'Наклонение плоскости:' : 'Orbital Inclination:', value: '30.0° Tropical LEO', color: 'text-purple-400' },
            { label: isRu ? 'Период обращения:' : 'Period:', value: '95.6 min', color: 'text-slate-300' },
          ],
          popoverNote: isRu ? 'Орбита обеспечивает частые пролеты каждые 50-60 минут.' : 'Enables rapid storm revisit rates under 60 minutes.',
        },
        {
          id: 'sync',
          label: isRu ? 'GPS-СИНХРОНИЗАЦИЯ' : 'GPS SYNC LOCK',
          value: '99.9%',
          subValue: 'GPS L1/L2',
          isPositive: true,
          themeColor: 'purple',
          popoverTitle: isRu ? 'GPS-НАВИГАЦИЯ // ПРИЕМНИК' : 'GPS NAVIGATION // RECEIVER',
          popoverDetails: [
            { label: isRu ? 'Точность эфемерид:' : 'Position Accuracy 3D 1-sigma:', value: '< 1.5 m', color: 'text-purple-400' },
            { label: isRu ? 'Спутников GPS в захвате:' : 'Tracked GPS Constellation:', value: '12 / 12', color: 'text-emerald-400' },
            { label: isRu ? 'Временная метка PPS:' : 'PPS Timestamp Precision:', value: '< 5 ns', color: 'text-slate-300' },
          ],
          popoverNote: isRu ? 'Синхронизация геолокации глаза циклона обеспечена.' : 'Precision time-tagging anchors storm-eye geolocation.',
        },
        {
          id: 'window_nav',
          label: isRu ? 'ОКНО ПУСКА' : 'T-CLOCK',
          value: '48:00:00',
          subValue: 'HOLD',
          isWarning: true,
          themeColor: 'amber',
          popoverTitle: isRu ? 'СТАРТОВЫЙ ТАЙМЕР // ТРАЕКТОРИЯ' : 'RANGE SAFETY & TRAJECTORY CLOCK',
          popoverDetails: [
            { label: isRu ? 'Стартовый коридор:' : 'Flight Corridor:', value: 'Wallops LC-2 Azimuth 110°', color: 'text-amber-400' },
            { label: isRu ? 'Погодный лимит на старте:' : 'Range Safety Weather Criteria:', value: isRu ? 'Ветер < 18 узлов (НОРМА)' : 'Wind < 18 kts (GO)', color: 'text-emerald-400' },
            { label: isRu ? 'Резервная дата:' : 'Backup Range Slot:', value: '+24 hours', color: 'text-slate-300' },
          ],
          popoverNote: isRu ? 'Полетная программа загружена в бортовой компьютер РН.' : 'Mission trajectory parameters loaded into launch vehicle flight computer.',
        },
      ],
    },
    eng: {
      id: 'eng',
      number: '04 // ENG',
      name: isRu ? 'Бортинженер' : 'Engineer',
      title: isRu ? 'Инженерные системы и платформа' : 'Flight Systems & Spacecraft Bus',
      badge: isRu ? 'ENG // ИНЖЕНЕРИЯ' : 'ENG // SYSTEMS ENGINEERING',
      accentBg: 'from-[#9a3412] via-[#7c2d12] to-[#431407]',
      accentBorder: 'border-amber-500',
      accentText: 'text-amber-400',
      quote: isRu
        ? '«Инженерная служба: солнечные панели и силовая шина CubeSat готовы к нагрузкам.»'
        : '«Systems Engineering: Power bus and CubeSat solar wings ready for deployment.»',
      resources: [
        {
          id: 'hull',
          label: isRu ? 'ЦЕЛОСТНОСТЬ' : 'BUS INTEGRITY',
          value: '100%',
          subValue: isRu ? '[НОРМА]' : '[NOMINAL]',
          isPositive: true,
          themeColor: 'emerald',
          popoverTitle: isRu ? 'ТЕХНИЧЕСКИЙ СТАТУС // ШАССИ' : 'HARDWARE HEALTH // STRUCTURE',
          popoverDetails: [
            { label: isRu ? 'Вибропрочность (тест NASA GEVS):' : 'NASA GEVS Vibration Qualification:', value: 'Passed (+3 dB margin)', color: 'text-emerald-400' },
            { label: isRu ? 'Узлы раскрытия панелей:' : 'Deployment Hinges & Frangibolts:', value: 'Armed & Tested', color: 'text-emerald-300' },
            { label: isRu ? 'Герметичность сенсорного отсека:' : 'Payload Bay Enclosure:', value: 'Outgassing Negligible', color: 'text-slate-300' },
          ],
          popoverNote: isRu ? 'Все узлы прошли квалификацию по стандарту NASA.' : 'Spacecraft bus qualified per NASA CubeSat flight standards.',
        },
        {
          id: 'fuel',
          label: isRu ? 'БАТАРЕИ КА' : 'BATTERY SOC',
          value: '100%',
          subValue: isRu ? 'ОСТАТОК 64 Вт·ч' : '64 Wh RESERVE',
          themeColor: 'cyan',
          popoverTitle: isRu ? 'ЭНЕРГЕТИКА // ЛИТИЙ-ИОННЫЙ БЛОК' : 'EPS // LI-ION BATTERY STORAGE',
          popoverDetails: [
            { label: isRu ? 'Емкость аккумулятора:' : 'Total Battery Capacity:', value: '64 Wh (8S2P pack)', color: 'text-cyan-400' },
            { label: isRu ? 'Глубина разряда в тени (DOD):' : 'Max Eclipse Depth of Discharge:', value: '18% DOD', color: 'text-cyan-300' },
            { label: isRu ? 'Напряжение шины питания:' : 'Regulated Bus Voltage:', value: '12.0 V ± 0.2V', color: 'text-slate-300' },
          ],
          popoverNote: isRu ? 'Энергетический баланс положителен во всех режимах полета.' : 'Energy balance positive across all sun angles and beta profiles.',
        },
        {
          id: 'temp',
          label: isRu ? 'ТЕМПЕРАТУРА' : 'THERMAL LOOP',
          value: '+21 °C',
          subValue: isRu ? 'СТАБИЛЬНО' : 'STABLE',
          themeColor: 'blue',
          popoverTitle: isRu ? 'ТЕПЛОВОЙ КОНТУР // РАДИАТОРЫ' : 'THERMAL CONTROL // RADIATORS',
          popoverDetails: [
            { label: isRu ? 'Приемник полезной нагрузки:' : 'RF Payload Receiver LNA:', value: '+18.5 °C', color: 'text-blue-400' },
            { label: isRu ? 'Маховики ADCS:' : 'Reaction Wheel Bearings:', value: '+22.0 °C', color: 'text-amber-400' },
            { label: isRu ? 'Батарейный термостат:' : 'Battery Heaters:', value: 'Active (Standby)', color: 'text-emerald-400' },
          ],
          popoverNote: isRu ? 'Пассивный теплоотвод с MLI-экранами удерживает прибор в комфортной зоне.' : 'Passive MLI blankets maintain instrumentation inside nominal limits.',
        },
        {
          id: 'reactors',
          label: isRu ? 'ГЕНЕРАЦИЯ СБ' : 'SOLAR ARRAY',
          value: '45 W',
          subValue: isRu ? 'ПИК' : 'PEAK',
          themeColor: 'amber',
          popoverTitle: isRu ? 'СОЛНЕЧНЫЕ БАТАРЕИ // ЭЛЕМЕНТЫ GaAs' : 'PHOTOVOLTAIC PANELS // GAAS TRIPLE',
          popoverDetails: [
            { label: isRu ? 'Эффективность элементов GaAs:' : 'Triple-Junction Cell Efficiency:', value: '30.2%', color: 'text-amber-400' },
            { label: isRu ? 'Солнечная генерация на свету:' : 'Peak Sunlight Power:', value: '45.0 W', color: 'text-emerald-400' },
            { label: isRu ? 'Угол падения лучей (Sun Angle):' : 'Solar Vector Alignment:', value: 'Optimal (+85°)', color: 'text-slate-300' },
          ],
          popoverNote: isRu ? 'Двусторонние раскрываемые крылья солнечных батарей развернуты.' : 'Dual deployable articulated solar wings verified.',
        },
      ],
    },
  };
}

export const CREW_MEMBERS: Record<CrewRole, CrewMember> = getLocalizedCrewMembers('en');
