import React from 'react';

interface AlertsViewProps {
  isDark: boolean;
}

export const AlertsView: React.FC<AlertsViewProps> = ({ isDark }) => {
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
              НАУЧНЫЙ ТЕРМИНАЛ // ДИРЕКТИВЫ И ЛАБОРАТОРНЫЕ ПРОТОКОЛЫ
            </h1>
            <p className="text-[11px] text-slate-400 font-mono">
              СПЕКТРОМЕТРИЯ КРИОСФЕРЫ • БИОХИМИЧЕСКИЙ АНАЛИЗАТОР «АРКТИКА-IX»
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3 font-mono text-xs">
          <span className="text-slate-400">
            НЕОБРАБОТАННЫХ ПАКЕТОВ: <span className="text-emerald-500 font-bold">3</span>
          </span>
          <div className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Left list of packets */}
        <div
          className={`w-72 sm:w-80 border-r flex flex-col shrink-0 overflow-y-auto ${
            isDark ? 'border-slate-800 bg-slate-950/40' : 'border-slate-200 bg-slate-50/60'
          }`}
        >
          <div
            className={`p-3.5 border-b border-l-4 cursor-pointer transition-colors ${
              isDark
                ? 'bg-emerald-950/30 border-slate-800/80 border-l-emerald-500'
                : 'bg-emerald-50 border-slate-200 border-l-emerald-600'
            }`}
          >
            <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 mb-1">
              <span className="text-emerald-500 font-bold">ПАКЕТ НИИ КРИОСФЕРЫ #01</span>
              <span>10:42 UTC</span>
            </div>
            <div className="text-xs font-bold line-clamp-1 mb-1">
              Спектральный анализ образца Льда-IX и органических маркеров
            </div>
            <p className="text-[11px] text-slate-400 line-clamp-2 leading-tight">
              Обнаружены аномальные пики поглощения на длине волны 3.2 мкм. Требуется повторный анализ...
            </p>
          </div>

          <div
            className={`p-3.5 border-b border-l-4 border-l-transparent cursor-pointer transition-colors ${
              isDark ? 'border-slate-800/80 hover:bg-slate-800/30' : 'border-slate-200 hover:bg-slate-100'
            }`}
          >
            <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 mb-1">
              <span className="text-cyan-500 font-bold">ЗАПРОС КАЛИБРОВКИ #02</span>
              <span>09:15 UTC</span>
            </div>
            <div className="text-xs font-bold line-clamp-1 mb-1">
              Калибровка масс-спектрометра радиоизотопного зонда
            </div>
            <p className="text-[11px] text-slate-400 line-clamp-2 leading-tight">
              Лаборатория просит синхронизировать частоты детектора дейтерия перед сходом...
            </p>
          </div>

          <div
            className={`p-3.5 border-b border-l-4 border-l-transparent cursor-pointer transition-colors ${
              isDark ? 'border-slate-800/80 hover:bg-slate-800/30' : 'border-slate-200 hover:bg-slate-100'
            }`}
          >
            <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 mb-1">
              <span className="text-amber-500 font-bold">ТРЕВОГА КРИОСТАТА #03</span>
              <span>07:58 UTC</span>
            </div>
            <div className="text-xs font-bold line-clamp-1 mb-1">
              Температурная аномалия в криокамере Сектора B
            </div>
            <p className="text-[11px] text-slate-400 line-clamp-2 leading-tight">
              Микроскачок до -208.1°C в камере хранения глубинного керна №3. Контур стабилизирован.
            </p>
          </div>
        </div>

        {/* Right detailed directive view */}
        <div
          className={`flex-1 flex flex-col justify-between p-6 overflow-y-auto ${
            isDark ? 'bg-slate-900/60' : 'bg-white'
          }`}
        >
          <div>
            <div className={`border-b pb-3 mb-4 ${isDark ? 'border-slate-800' : 'border-slate-200'}`}>
              <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-2">
                <span>ОТ: ИНСТИТУТ КРИОСФЕРЫ // СЕКТОР АВРОРА-7</span>
                <span className="text-emerald-500 font-bold">10:42 UTC // КАНАЛ LAB-NET</span>
              </div>
              <h2 className="text-base sm:text-lg font-bold font-mono">
                ДИРЕКТИВА: Спектральный анализ образца Льда-IX и органических маркеров
              </h2>
            </div>

            <div className="space-y-3 text-sm leading-relaxed">
              <div
                className={`p-3 rounded-lg border font-mono text-xs ${
                  isDark
                    ? 'bg-emerald-950/30 border-emerald-800/50 text-emerald-300'
                    : 'bg-emerald-50 border-emerald-200 text-emerald-800'
                }`}
              >
                [ЛАБОРАТОРНЫЙ СТАТУС: ЧИСТОТА ОБРАЗЦА 99.4% // ДЕТЕКЦИЯ ЛАЗЕРОМ NIR-800 // КОД: BIO-ALICE-3]
              </div>

              <p className="text-xs sm:text-sm text-slate-400">
                Научному отделу экспедиции «Аврора-7». По данным радиоволнового зондирования мезосферы и верхнего
                криослоя Сектора С-2 зарегистрированы устойчивые кристаллогидраты с включением высокомолекулярных
                соединений углерода.
              </p>

              {/* Mass-spectrometry table */}
              <div
                className={`border rounded-xl p-3 font-mono text-xs space-y-2 ${
                  isDark ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50 border-slate-200'
                }`}
              >
                <div
                  className={`flex justify-between font-bold border-b pb-1 ${
                    isDark ? 'text-slate-400 border-slate-800' : 'text-slate-500 border-slate-200'
                  }`}
                >
                  <span>ПАРАМЕТР МАСС-СПЕКТРА</span>
                  <span>ПОКАЗАТЕЛЬ КЕРНА №3</span>
                  <span>НОРМА</span>
                </div>
                <div className="flex justify-between text-emerald-500">
                  <span>Изотопное отношение D/H (дейтерий)</span>
                  <span className="font-bold">1.82 × 10⁻⁴</span>
                  <span>1.56 × 10⁻⁴ [АНОМАЛИЯ]</span>
                </div>
                <div className="flex justify-between text-cyan-500">
                  <span>Кристаллическая решетка</span>
                  <span className="font-bold">Тетрагональная (Лед-IX)</span>
                  <span>Гексагональная (Лед-Ih)</span>
                </div>
                <div className="flex justify-between text-purple-500">
                  <span>Биомаркеры (аминогруппы)</span>
                  <span className="font-bold">0.041 мг/кг</span>
                  <span>&lt; 0.005 мг/кг</span>
                </div>
              </div>

              <p className="text-xs text-slate-400">
                Необходимо активировать спектрофотометр высокого разрешения и произвести лазерную абляцию контрольного
                среза перед спуском основного бурового модуля.
              </p>
            </div>
          </div>

          <div
            className={`pt-4 border-t flex flex-col sm:flex-row items-center justify-between gap-3 mt-4 ${
              isDark ? 'border-slate-800' : 'border-slate-200'
            }`}
          >
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-[11px] font-mono text-emerald-500 font-semibold">
                СТАТУС: ГОТОВНОСТЬ К СИНТЕЗУ ДАННЫХ
              </span>
            </div>
            <button className="w-full sm:w-auto px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-mono text-xs font-bold transition-all shadow-md cursor-pointer">
              ✓ Авторизовать лазерную спектроскопию
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

