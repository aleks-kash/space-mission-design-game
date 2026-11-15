import React, { useRef, useEffect } from 'react';

export interface RadioMessage {
  id: string;
  senderRole: 'CMD' | 'SCI' | 'NAV' | 'ENG';
  senderName: string;
  text: string;
  time: string;
  accentColor: string;
  alertReportId?: string;
}

interface RadioFeedBlockProps {
  messages: RadioMessage[];
  isDark: boolean;
  isCollapsed: boolean;
  onClickMessage?: (msg: RadioMessage) => void;
  openAlertLabel?: string;
  radioTitleLabel?: string;
  onlineLabel?: string;
}

export const RadioFeedBlock: React.FC<RadioFeedBlockProps> = ({
  messages,
  isDark,
  isCollapsed,
  onClickMessage,
  openAlertLabel = '→ Open Report in Alerts',
  radioTitleLabel = 'RADIO NET',
  onlineLabel = 'ONLINE',
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  // Автоматическая прокрутка вниз при поступлении новых сообщений
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages.length]);

  if (isCollapsed) {
    return (
      <div
        className={`p-2 rounded-xl border flex flex-col items-center justify-center shrink-0 transition-all ${
          isDark
            ? 'bg-slate-900/80 border-slate-800 text-slate-300'
            : 'bg-white border-slate-200 text-slate-800 shadow-xs'
        }`}
        title="Радиоэфир"
      >
        <div className="relative">
          <span className="text-base">📻</span>
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse absolute -top-1 -right-1" />
        </div>
        <span className="text-[8px] font-mono mt-1 font-bold text-slate-400">ЭФИР</span>
      </div>
    );
  }

  return (
    <div
      className={`rounded-2xl border p-3.5 flex flex-col font-mono shrink-0 transition-colors shadow-lg h-56 sm:h-64 ${
        isDark
          ? 'bg-slate-950/90 border-slate-800 text-slate-200'
          : 'bg-white border-slate-200 text-slate-800 shadow-sm'
      }`}
    >
      {/* Header блока радиоэфира */}
      <div
        className={`pb-2.5 mb-2.5 border-b flex items-center justify-between shrink-0 ${
          isDark ? 'border-slate-800' : 'border-slate-200'
        }`}
      >
        <div className="flex items-center gap-2">
          <span className="text-base">📻</span>
          <span className="text-xs sm:text-sm font-black uppercase tracking-wider text-blue-500">
            {radioTitleLabel}
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs text-emerald-500 font-bold uppercase tracking-wider">
            {onlineLabel}
          </span>
        </div>
      </div>

      {/* Прокручиваемый список сообщений радиоэфира */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto pr-1.5 space-y-2.5 select-text leading-relaxed custom-scrollbar"
      >
        {messages.map((msg) => {
          const isInteractive = Boolean(msg.alertReportId);
          return (
            <div
              key={msg.id}
              onClick={() => {
                if (isInteractive && onClickMessage) {
                  onClickMessage(msg);
                }
              }}
              className={`p-2.5 rounded-lg border transition-all ${
                isInteractive
                  ? isDark
                    ? 'bg-cyan-950/40 border-cyan-500/70 hover:bg-cyan-900/40 hover:border-cyan-400 cursor-pointer shadow-sm'
                    : 'bg-cyan-50 border-cyan-400 hover:bg-cyan-100 cursor-pointer'
                  : isDark
                    ? 'bg-slate-900/70 border-slate-800/80 hover:border-slate-700'
                    : 'bg-slate-50 border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span
                  className={`font-black uppercase px-2 py-0.5 rounded font-mono text-[11px] sm:text-xs ${msg.accentColor}`}
                >
                  {msg.senderRole} // {msg.senderName}
                </span>
                <span className="text-slate-400 text-[11px] font-mono">{msg.time}</span>
              </div>
              <p className="text-sm text-slate-200 font-sans leading-snug">
                {msg.text}
              </p>
              {isInteractive && (
                <div className="mt-1.5 text-[11px] font-mono font-bold text-cyan-400 flex items-center justify-between">
                  <span>{openAlertLabel}</span>
                  <span className="animate-pulse">●</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
