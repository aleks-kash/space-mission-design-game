import React from 'react';
import { AlertReport } from './types';

interface AlertsViewProps {
  isDark: boolean;
  reports: AlertReport[];
  selectedReportId: string | null;
  onSelectReport: (id: string) => void;
  onAcceptReport: (report: AlertReport) => void;
  onRejectReport: (report: AlertReport) => void;
  currentBudgetCr: number;
}

export const AlertsView: React.FC<AlertsViewProps> = ({
  isDark,
  reports,
  selectedReportId,
  onSelectReport,
  onAcceptReport,
  onRejectReport,
  currentBudgetCr,
}) => {
  const activeReport =
    reports.find((r) => r.id === selectedReportId) || reports[0] || null;

  const pendingCount = reports.filter((r) => r.status === 'pending').length;

  return (
    <div
      className={`relative flex-1 w-full h-full rounded-2xl border overflow-hidden flex flex-col transition-colors shadow-2xl ${
        isDark ? 'bg-slate-900/95 border-slate-700/80 text-slate-200' : 'bg-white border-slate-200 text-slate-800'
      }`}
    >
      <header
        style={{
          paddingTop: '18px',
          paddingBottom: '18px',
          paddingLeft: '28px',
          paddingRight: '28px',
        }}
        className={`border-b flex items-center justify-between shrink-0 z-20 ${
          isDark ? 'bg-slate-950/80 border-slate-800' : 'bg-slate-50 border-slate-200'
        }`}
      >
        <div className="flex items-center" style={{ gap: '14px' }}>
          <span
            style={{
              width: '12px',
              height: '12px',
              borderRadius: '50%',
              backgroundColor: '#10b981',
              boxShadow: '0 0 10px rgba(16, 185, 129, 0.7)',
              display: 'inline-block',
            }}
          />
          <div>
            <h1 style={{ fontSize: '17px', letterSpacing: '0.05em' }} className="font-mono font-bold text-emerald-400 uppercase">
              Оповещения и инженерные отчеты специалистов
            </h1>
          </div>
        </div>
        <div className="flex items-center gap-3 font-mono text-xs">
          <span className="text-slate-400">
            ОЖИДАЮТ РЕШЕНИЯ: <span className="text-emerald-400 font-bold">{pendingCount}</span>
          </span>
        </div>
      </header>

      {reports.length === 0 ? (
        <div style={{ padding: '40px' }} className="flex-1 flex flex-col items-center justify-center text-center">
          <div
            style={{ width: '72px', height: '72px', borderRadius: '20px', marginBottom: '20px' }}
            className="border-2 border-dashed border-slate-700 flex items-center justify-center text-slate-500 text-2xl"
          >
            📡
          </div>
          <h2 style={{ fontSize: '22px', fontWeight: 700, marginBottom: '8px' }} className="text-slate-300 font-sans">
            НЕТ ВХОДЯЩИХ СПЕЦИФИКАЦИЙ
          </h2>
          <p style={{ fontSize: '15px', maxWidth: '460px', lineHeight: 1.5 }} className="text-slate-400 font-sans">
            Нажмите на карточку <strong>«УЧЕНЫЙ»</strong> в нижней панели экипажа и поручите подбор прибора для выбранной миссии.
          </p>
        </div>
      ) : (
        <div className="flex-1 flex overflow-hidden">
          {/* Левый список входящих пакетов/отчетов */}
          <div
            style={{ width: '320px' }}
            className={`border-r flex flex-col shrink-0 overflow-y-auto ${
              isDark ? 'border-slate-800 bg-slate-950/40' : 'border-slate-200 bg-slate-50/60'
            }`}
          >
            {reports.map((rep) => {
              const isSelected = activeReport?.id === rep.id;
              const roleBadgeColor =
                rep.senderRole === 'SCI'
                  ? 'text-emerald-400'
                  : rep.senderRole === 'ENG'
                    ? 'text-amber-400'
                    : 'text-purple-400';

              return (
                <div
                  key={rep.id}
                  onClick={() => onSelectReport(rep.id)}
                  style={{ padding: '16px 20px' }}
                  className={`border-b border-l-4 cursor-pointer transition-colors ${
                    isSelected
                      ? isDark
                        ? 'bg-emerald-950/30 border-slate-800/80 border-l-emerald-400'
                        : 'bg-emerald-50 border-slate-200 border-l-emerald-600'
                      : isDark
                        ? 'border-slate-800/80 border-l-transparent hover:bg-slate-800/30'
                        : 'border-slate-200 border-l-transparent hover:bg-slate-100'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-1.5">
                    <span className={`font-bold ${roleBadgeColor}`}>
                      {rep.senderRole} // {rep.senderName}
                    </span>
                    <span>{rep.time}</span>
                  </div>
                  <div style={{ fontSize: '15px', fontWeight: 700, marginBottom: '6px' }} className="font-sans line-clamp-1">
                    {rep.spec.name}
                  </div>
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-slate-400">{rep.priorityLabel}</span>
                    {rep.status === 'pending' && (
                      <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-400 font-bold">
                        НОВЫЙ
                      </span>
                    )}
                    {rep.status === 'accepted' && (
                      <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-bold">
                        ✓ ПРИНЯТО
                      </span>
                    )}
                    {rep.status === 'rejected' && (
                      <span className="px-2 py-0.5 rounded bg-rose-500/20 text-rose-400 font-bold">
                        ОТКЛОНЕНО
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Правая детальная карточка отчета */}
          {activeReport && (
            <div
              style={{ padding: '28px 36px' }}
              className={`flex-1 flex flex-col justify-between overflow-y-auto ${
                isDark ? 'bg-slate-900/60' : 'bg-white'
              }`}
            >
              <div>
                <div
                  style={{ paddingBottom: '16px', marginBottom: '20px' }}
                  className={`border-b ${isDark ? 'border-slate-800' : 'border-slate-200'}`}
                >
                  <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-2">
                    <span>
                      ОТДЕЛ: {activeReport.senderRole} // {activeReport.senderName.toUpperCase()}
                    </span>
                    <span className="text-cyan-400 font-bold">КОД: {activeReport.spec.code}</span>
                  </div>
                  <h2 style={{ fontSize: '24px', fontWeight: 800, lineHeight: 1.3 }} className="font-sans">
                    {activeReport.spec.name}
                  </h2>
                  <p style={{ fontSize: '14px', marginTop: '6px' }} className="text-emerald-400 font-mono font-bold">
                    Критерий ТЗ: {activeReport.priorityLabel}
                  </p>
                </div>

                <div style={{ gap: '20px' }} className="flex flex-col">
                  <p style={{ fontSize: '16px', lineHeight: 1.6 }} className="text-slate-300 font-sans">
                    {activeReport.spec.details}
                  </p>

                  {/* Таблица технических характеристик оборудования */}
                  <div
                    style={{ padding: '22px 26px', borderRadius: '16px' }}
                    className={`border font-mono ${
                      isDark ? 'bg-slate-950/80 border-slate-800' : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <div
                      style={{ fontSize: '13px', paddingBottom: '10px', marginBottom: '14px' }}
                      className={`font-bold border-b uppercase tracking-wider ${
                        isDark ? 'text-slate-400 border-slate-800' : 'text-slate-500 border-slate-200'
                      }`}
                    >
                      Спецификация оборудования и нагрузка на систему
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4" style={{ fontSize: '14px' }}>
                      <div className="flex items-center justify-between p-3 rounded-lg bg-slate-900/60 border border-slate-800/80">
                        <span className="text-slate-400">Масса (Вес):</span>
                        <span className="font-bold text-white" style={{ fontSize: '16px' }}>
                          {activeReport.spec.massKg} кг
                        </span>
                      </div>

                      <div className="flex items-center justify-between p-3 rounded-lg bg-slate-900/60 border border-slate-800/80">
                        <span className="text-slate-400">Габаритный объем:</span>
                        <span className="font-bold text-cyan-300" style={{ fontSize: '16px' }}>
                          {activeReport.spec.volumeU}
                        </span>
                      </div>

                      <div className="flex items-center justify-between p-3 rounded-lg bg-slate-900/60 border border-slate-800/80">
                        <span className="text-slate-400">Энергопотребление:</span>
                        <span className="font-bold text-amber-400" style={{ fontSize: '16px' }}>
                          {activeReport.spec.powerW > 0 ? `${activeReport.spec.powerW} Вт` : 'Автономно (РН)'}
                        </span>
                      </div>

                      <div className="flex items-center justify-between p-3 rounded-lg bg-slate-900/60 border border-slate-800/80">
                        <span className="text-slate-400">Качество исследования:</span>
                        <span className="font-bold text-emerald-400" style={{ fontSize: '16px' }}>
                          {activeReport.spec.researchQuality}%
                        </span>
                      </div>
                    </div>

                    {/* Блок стоимости и предупреждение о кредите/долге */}
                    <div
                      style={{ marginTop: '16px', paddingTop: '14px' }}
                      className="border-t border-slate-800 flex flex-wrap items-center justify-between gap-3"
                    >
                      <div>
                        <span className="text-xs text-slate-400 block">СТОИМОСТЬ ПРОИЗВОДСТВА И ИНТЕГРАЦИИ (USD):</span>
                        <span style={{ fontSize: '20px' }} className="font-black text-cyan-400">
                          ${activeReport.spec.costCr.toLocaleString('en-US')}
                        </span>
                      </div>

                      {currentBudgetCr - activeReport.spec.costCr < 0 && activeReport.status === 'pending' && (
                        <div
                          style={{ padding: '8px 14px', borderRadius: '10px', fontSize: '12px' }}
                          className="bg-rose-950/60 border border-rose-500/50 text-rose-300 font-mono"
                        >
                          ⚠️ Превышение бюджета: списание пойдет <strong>в долг (Кредит NASA HQ)</strong> со снижением доверия!
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Кнопки решения Руководителя */}
              <div
                style={{ paddingTop: '20px', marginTop: '24px' }}
                className={`border-t flex flex-wrap items-center justify-between gap-4 ${
                  isDark ? 'border-slate-800' : 'border-slate-200'
                }`}
              >
                {activeReport.status === 'pending' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => onRejectReport(activeReport)}
                      style={{ padding: '13px 24px', borderRadius: '10px', fontSize: '13px' }}
                      className="font-mono font-bold border border-rose-500/50 bg-rose-950/30 hover:bg-rose-900/50 text-rose-300 transition-all cursor-pointer"
                    >
                      ✕ Отклонить / Другое ТЗ
                    </button>

                    <button
                      type="button"
                      onClick={() => onAcceptReport(activeReport)}
                      style={{ padding: '14px 36px', borderRadius: '10px', fontSize: '15px' }}
                      className="font-mono font-bold bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-lg shadow-emerald-500/25 transition-all cursor-pointer active:scale-95"
                    >
                      ✓ Принять
                    </button>
                  </>
                ) : (
                  <div className="w-full flex items-center justify-between font-mono text-sm">
                    <span className={activeReport.status === 'accepted' ? 'text-emerald-400 font-bold' : 'text-rose-400 font-bold'}>
                      {activeReport.status === 'accepted'
                        ? '✓ ОБОРУДОВАНИЕ УТВЕРЖДЕНО И ПЕРЕДАНО В ПРОГРЕСС МИССИИ'
                        : '✕ ОТЧЕТ ОТКЛОНЕН РУКОВОДИТЕЛЕМ'}
                    </span>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
