import React, { useState } from 'react';
import { Language } from './i18n';

interface ConflictViewProps {
  isDark: boolean;
  language?: Language;
}

export const ConflictView: React.FC<ConflictViewProps> = ({ isDark, language = 'en' }) => {
  const isRu = language === 'ru';
  const [selectedOption, setSelectedOption] = useState<'A' | 'B'>('A');

  return (
    <div
      className={`relative flex-1 w-full h-full rounded-2xl border overflow-hidden flex flex-col transition-colors shadow-2xl ${
        isDark ? 'bg-slate-900/95 border-red-900/60 text-slate-200' : 'bg-white border-red-200 text-slate-800'
      }`}
    >
      <header
        className={`h-14 border-b px-4 flex items-center justify-between shrink-0 z-20 ${
          isDark ? 'bg-red-950/40 border-red-900/50' : 'bg-red-50/70 border-red-200'
        }`}
      >
        <div className="flex items-center gap-3">
          <span className="h-3 w-3 bg-red-500 rounded-xs animate-ping" />
          <div>
            <h1 className="text-sm font-mono font-bold tracking-wider text-red-500 uppercase">
              {isRu
                ? 'ПРОТОКОЛ БИОБЕЗОПАСНОСТИ // ТАКТИЧЕСКИЙ КОНФЛИКТ #01'
                : 'PLANETARY PROTECTION PROTOCOL // TACTICAL DISPUTE #01'}
            </h1>
            <p className="text-[11px] text-red-400/90 font-mono">
              {isRu
                ? 'УГРОЗА КОНТАМИНАЦИИ РЕЛИКТОВОГО ЛЬДА • РЕШЕНИЕ ЭКИПАЖА'
                : 'CONTAMINATION RISK TO ANCIENT CRYO-STRATA • CREW CONSENSUS'}
            </p>
          </div>
        </div>
        <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-red-600 text-white animate-pulse">
          {isRu ? 'ПРОТОКОЛ COSPAR // CAT-IV' : 'COSPAR PROTOCOL // CAT-IV'}
        </span>
      </header>

      <div className="flex-1 p-6 flex flex-col justify-between overflow-y-auto">
        <div>
          {/* Dilemma Header Box */}
          <div
            className={`border-2 rounded-xl p-4 mb-5 flex items-start gap-4 shadow-lg ${
              isDark
                ? 'bg-red-950/40 border-red-600/70 shadow-red-950/50'
                : 'bg-red-50 border-red-300 shadow-red-100'
            }`}
          >
            <div className="w-10 h-10 rounded-full bg-red-600 flex items-center justify-center shrink-0 text-white font-black text-lg">
              !
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold font-mono text-red-500 mb-1">
                {isRu
                  ? 'Дилемма: Нарушение протокола стерилизации бурового зонда ради ускорения забора проб'
                  : 'Dilemma: Abbreviated drill probe sterilization cycle to beat orbital eclipse window'}
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                {isRu
                  ? 'Приближается вход в тень планеты (осталось 1 ч 40 мин). Полный 60-минутный плазменный цикл автоклава задержит бурение керна №3, из-за чего зонд может замерзнуть в скважине. Инженер предлагает сократить цикл до 12 минут, однако Ученый предупреждает о риске занесения земных микроорганизмов в подледный реликтовый океан.'
                  : 'Approaching planetary eclipse ingress (T-1h 40m). The full 60-minute autoclave plasma sterilization cycle will delay ice core drilling #3, risking mechanism freeze-up. Systems Engineer proposes shortening to 12 minutes; Scientist warns of terrestrial bio-forward contamination into ancient sub-ice reserves.'}
              </p>
            </div>
          </div>

          {/* Dilemma Choices */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div
              onClick={() => setSelectedOption('A')}
              className={`border-2 rounded-xl p-4 cursor-pointer transition-all ${
                selectedOption === 'A'
                  ? isDark
                    ? 'border-emerald-500 bg-emerald-950/30 shadow-lg'
                    : 'border-emerald-600 bg-emerald-50 shadow-md'
                  : isDark
                    ? 'border-slate-800 bg-slate-950/60 hover:border-slate-700'
                    : 'border-slate-200 bg-slate-50 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold border ${
                    isDark
                      ? 'bg-emerald-950 text-emerald-300 border-emerald-700/60'
                      : 'bg-emerald-100 text-emerald-800 border-emerald-300'
                  }`}
                >
                  {isRu ? 'ВАРИАНТ А' : 'OPTION A'}
                </span>
                <span className="text-[11px] font-mono text-emerald-500 font-bold">
                  {isRu ? 'Рекомендация Ученого' : 'Scientist Recommendation'}
                </span>
              </div>
              <h4 className="text-sm font-bold mb-2 font-mono">
                {isRu ? 'Полная 100% стерилизация зонда' : 'Full 100% Autoclave Sterilization'}
              </h4>
              <p className="text-xs text-slate-400 mb-3">
                {isRu
                  ? 'Соблюдение жесткого регламента COSPAR Cat-IV. Гарантия чистоты научных открытий.'
                  : 'Strict compliance with COSPAR Category-IV bio-containment guidelines. Preserves pristine science.'}
              </p>
              <div className="text-[11px] font-mono border-t border-slate-800/40 pt-2 text-slate-400 space-y-1">
                <div className="flex justify-between">
                  <span>{isRu ? 'Риск контаминации:' : 'Contamination Risk:'}</span>
                  <span className="text-emerald-500 font-bold">0.00%</span>
                </div>
                <div className="flex justify-between">
                  <span>{isRu ? 'Задержка бурения:' : 'Drill Schedule Delay:'}</span>
                  <span className="text-amber-500 font-bold">{isRu ? '+48 мин' : '+48 min'}</span>
                </div>
              </div>
            </div>

            <div
              onClick={() => setSelectedOption('B')}
              className={`border-2 rounded-xl p-4 cursor-pointer transition-all ${
                selectedOption === 'B'
                  ? isDark
                    ? 'border-orange-500 bg-orange-950/30 shadow-lg'
                    : 'border-orange-600 bg-orange-50 shadow-md'
                  : isDark
                    ? 'border-slate-800 bg-slate-950/60 hover:border-slate-700'
                    : 'border-slate-200 bg-slate-50 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold border ${
                    isDark
                      ? 'bg-orange-950 text-orange-300 border-orange-700/60'
                      : 'bg-orange-100 text-orange-800 border-orange-300'
                  }`}
                >
                  {isRu ? 'ВАРИАНТ Б' : 'OPTION B'}
                </span>
                <span className="text-[11px] font-mono text-orange-500 font-bold">
                  {isRu ? 'Рекомендация Инженера' : 'Engineer Recommendation'}
                </span>
              </div>
              <h4 className="text-sm font-bold mb-2 font-mono">
                {isRu ? 'Экспресс-прожиг сопла (12 мин)' : 'Flash Thermal Pulse (12 min)'}
              </h4>
              <p className="text-xs text-slate-400 mb-3">
                {isRu
                  ? 'Быстрый спуск до захода в тень. Риск ложноположительных биомаркеров в пробах.'
                  : 'Fast core sampling before thermal shadow ingress. Risk of false-positive biomarker signals.'}
              </p>
              <div className="text-[11px] font-mono border-t border-slate-800/40 pt-2 text-slate-400 space-y-1">
                <div className="flex justify-between">
                  <span>{isRu ? 'Риск контаминации:' : 'Contamination Risk:'}</span>
                  <span className="text-rose-500 font-bold">{isRu ? 'Высокий (18.4%)' : 'High (18.4%)'}</span>
                </div>
                <div className="flex justify-between">
                  <span>{isRu ? 'Задержка бурения:' : 'Drill Schedule Delay:'}</span>
                  <span className="text-emerald-500 font-bold">{isRu ? '0 мин' : '0 min'}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action decision footer */}
        <div
          className={`mt-4 p-3 border rounded-lg flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-mono ${
            isDark ? 'bg-slate-950/80 border-slate-800' : 'bg-slate-50 border-slate-200'
          }`}
        >
          <span className="text-slate-400">
            {isRu
              ? 'Голосование экипажа: Ученый (А), Инженер (Б), Баллистик (А)'
              : 'Crew Deliberation: Scientist (A), Engineer (B), Navigator (A)'}
          </span>
          <button
            className={`px-4 py-2 rounded-lg font-mono text-xs font-bold transition-all text-white cursor-pointer shadow-md ${
              selectedOption === 'A' ? 'bg-emerald-600 hover:bg-emerald-500' : 'bg-orange-600 hover:bg-orange-500'
            }`}
          >
            {isRu
              ? `✓ Утвердить ${selectedOption === 'A' ? 'Вариант А (Стерилизация)' : 'Вариант Б (Экспресс)'}`
              : `✓ Ratify ${selectedOption === 'A' ? 'Option A (Sterilization)' : 'Option B (Fast-Track)'}`}
          </button>
        </div>
      </div>
    </div>
  );
};
