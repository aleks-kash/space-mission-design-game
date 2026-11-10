import React, { useState } from 'react';

interface MissionViewProps {
  isDark: boolean;
}

export const MissionView: React.FC<MissionViewProps> = ({ isDark }) => {
  const [activeProgram, setActiveProgram] = useState<string>('ice-purity');

  const programs = [
    {
      id: 'ice-purity',
      code: 'ПРОГРАММА 01 // ПРИОРИТЕТ',
      title: 'Анализ чистоты подповерхностного льда',
      desc: 'Определение глубины залегания чистого водяного льда для снабжения базы. Устранение риска включений солей и тяжелых металлов.',
      depth: 'до 18.5 м',
      yield: '+320 RP / +450k Cr',
      accentColor: 'emerald',
    },
    {
      id: 'methane-pockets',
      code: 'ПРОГРАММА 02',
      title: 'Поиск эндогенных метановых карманов',
      desc: 'Детекция полостей высокого давления под криопленкой. Оценка потенциала для добычи углеводородного ракетного топлива на месте.',
      depth: 'до 42.0 м',
      yield: '+280 RP / Топливный бонус',
      accentColor: 'amber',
    },
    {
      id: 'crystallohydrates',
      code: 'ПРОГРАММА 03',
      title: 'Синтез кристаллогидратов',
      desc: 'Исследование стабильности криоструктур в условиях радиационного фона. Разработка новых сверхпрочных композитных экранов.',
      depth: 'Спектр криосферы',
      yield: '+410 RP / Патент',
      accentColor: 'cyan',
    },
    {
      id: 'radiation-map',
      code: 'ПРОГРАММА 04',
      title: 'Оценка радиационного фона мезосферы',
      desc: 'Непрерывный мониторинг космических лучей и ионизации льда для обеспечения биобезопасности будущей базы экспедиции.',
      depth: 'Орбитальный лидар',
      yield: '+190 RP / Грант ЦУП',
      accentColor: 'purple',
    },
  ];

  const currentProg = programs.find((p) => p.id === activeProgram) || programs[0];

  return (
    <div
      className={`relative flex-1 w-full h-full rounded-2xl border overflow-hidden flex flex-col transition-colors shadow-2xl ${
        isDark ? 'bg-slate-900/95 border-slate-700/80 text-slate-200' : 'bg-white border-slate-200 text-slate-800'
      }`}
    >
      <header
        className={`h-14 border-b px-4 flex items-center justify-between shrink-0 z-20 ${
          isDark ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50 border-slate-200'
        }`}
      >
        <div className="flex items-center gap-3">
          <span className="h-3 w-3 bg-emerald-400 rounded-xs" />
          <div>
            <h1 className="text-sm font-mono font-bold tracking-wider text-emerald-500 uppercase">
              Научные цели // Исследовательские программы
            </h1>
            <p className="text-[11px] text-slate-400 font-mono">
              КОМПЛЕКС ИЗУЧЕНИЯ ПОДПОВЕРХНОСТНОГО ЛЬДА И ЭКЗОБИОЛОГИИ
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 font-mono text-xs">
          <span className="text-slate-400 hidden sm:inline">ПРИОРИТЕТНАЯ ПРОГРАММА:</span>
          <span
            className={`px-2.5 py-0.5 rounded font-bold border ${
              isDark
                ? 'bg-emerald-950 text-emerald-400 border-emerald-600/50'
                : 'bg-emerald-50 text-emerald-700 border-emerald-300'
            }`}
          >
            {currentProg.title}
          </span>
        </div>
      </header>

      <div className="flex-1 p-5 overflow-y-auto flex flex-col justify-between gap-4">
        {/* Intro banner */}
        <div
          className={`border rounded-xl p-4 ${
            isDark ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50 border-slate-200'
          }`}
        >
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-lg bg-emerald-500/20 text-emerald-500 border border-emerald-500/40 flex items-center justify-center shrink-0">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 16v-4" />
                <path d="M12 8h.01" />
              </svg>
            </div>
            <div className="flex-1">
              <h3 className="text-sm font-bold font-mono mb-1">
                Научно-исследовательские директивы экспедиции
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-sans font-medium">
                Ученый определяет ключевые научные приоритеты зондирования криосферы. От выбора программ зависят
                необходимые энергетические мощности, выделение грантов Академии и глубина бурения.
              </p>
              <div className="mt-2 text-xs font-mono text-emerald-500 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <span>Выберите целевую научную программу для текущего витка:</span>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Program cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {programs.map((prog) => {
            const isSelected = activeProgram === prog.id;
            return (
              <div
                key={prog.id}
                onClick={() => setActiveProgram(prog.id)}
                className={`border-2 rounded-xl p-4 transition-all relative flex flex-col justify-between cursor-pointer ${
                  isSelected
                    ? isDark
                      ? 'border-emerald-500 bg-slate-950/90 shadow-emerald-950/50 shadow-lg'
                      : 'border-emerald-600 bg-emerald-50/50 shadow-md'
                    : isDark
                      ? 'border-slate-800 bg-slate-950/50 hover:border-slate-700'
                      : 'border-slate-200 bg-slate-50 hover:border-slate-300'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold border ${
                        isDark
                          ? 'bg-emerald-950 text-emerald-300 border-emerald-600/60'
                          : 'bg-emerald-100 text-emerald-800 border-emerald-300'
                      }`}
                    >
                      {prog.code}
                    </span>
                    {isSelected && (
                      <span className="text-xs font-mono font-bold text-emerald-500">
                        ✓ АКТИВНА
                      </span>
                    )}
                  </div>
                  <h4 className="text-sm sm:text-base font-bold font-mono mb-1">{prog.title}</h4>
                  <p className="text-xs text-slate-400 leading-normal mb-3">{prog.desc}</p>
                  <div className="space-y-1 text-[11px] font-mono">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Глубина зондирования:</span>
                      <span className="text-emerald-500 font-bold">{prog.depth}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Научная отдача:</span>
                      <span className="text-cyan-500 font-bold">{prog.yield}</span>
                    </div>
                  </div>
                </div>

                <button
                  className={`mt-4 w-full py-2 rounded-lg font-mono text-xs font-bold transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-md'
                      : isDark
                        ? 'bg-slate-800 hover:bg-slate-700 text-slate-300'
                        : 'bg-slate-200 hover:bg-slate-300 text-slate-800'
                  }`}
                >
                  {isSelected ? 'Выбрано в качестве основной' : 'Активировать программу'}
                </button>
              </div>
            );
          })}
        </div>

        {/* Footer summary */}
        <div
          className={`p-3 border rounded-lg flex flex-col sm:flex-row items-center justify-between text-xs font-mono gap-2 ${
            isDark ? 'bg-slate-950/80 border-slate-800' : 'bg-slate-50 border-slate-200'
          }`}
        >
          <span className="text-slate-400">
            Текущая программа: <strong className="text-emerald-500">{currentProg.title}</strong>
          </span>
          <div className="flex items-center gap-2">
            <span className="text-slate-400">СТАТУС ЛАБОРАТОРИИ:</span>
            <span className="text-emerald-500 font-bold">ГОТОВА К ЗОНДИРОВАНИЮ</span>
          </div>
        </div>
      </div>
    </div>
  );
};

