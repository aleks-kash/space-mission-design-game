import React, { useRef, useEffect } from 'react';

export interface RadioMessage {
  id: string;
  senderRole: 'CMD' | 'SCI' | 'NAV' | 'ENG';
  senderName: string;
  text: string;
  time: string;
  accentColor: string;
}

interface RadioFeedBlockProps {
  messages: RadioMessage[];
  isDark: boolean;
  isCollapsed: boolean;
}

export const RadioFeedBlock: React.FC<RadioFeedBlockProps> = ({
  messages,
  isDark,
  isCollapsed,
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
      className={`rounded-2xl border p-3 flex flex-col font-mono shrink-0 transition-colors shadow-lg h-44 sm:h-52 ${
        isDark
          ? 'bg-slate-950/90 border-slate-800 text-slate-200'
          : 'bg-white border-slate-200 text-slate-800 shadow-sm'
      }`}
    >
      {/* Header блока радиоэфира */}
      <div
        className={`pb-2 mb-2 border-b flex items-center justify-between text-xs shrink-0 ${
          isDark ? 'border-slate-800' : 'border-slate-200'
        }`}
      >
        <div className="flex items-center gap-1.5">
          <span className="text-sm">📻</span>
          <span className="text-[10px] font-black uppercase tracking-wider text-blue-500">
            РАДИОЭФИР // КАНАЛ СВЯЗИ
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-[9px] text-emerald-500 font-bold uppercase tracking-wider">
            ОНЛАЙН
          </span>
        </div>
      </div>

      {/* Прокручиваемый список сообщений радиоэфира */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto pr-1 space-y-2 select-text text-xs leading-relaxed"
        style={{
          scrollbarWidth: 'thin',
        }}
      >
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`p-2 rounded-lg border transition-colors ${
              isDark
                ? 'bg-slate-900/70 border-slate-800/80 hover:border-slate-700'
                : 'bg-slate-50 border-slate-200 hover:border-slate-300'
            }`}
          >
            <div className="flex items-center justify-between text-[9px] mb-1">
              <span
                className={`font-black uppercase px-1.5 py-0.2 rounded font-mono ${msg.accentColor}`}
              >
                {msg.senderRole} // {msg.senderName}
              </span>
              <span className="text-slate-400 text-[9px]">{msg.time}</span>
            </div>
            <p className="text-[11px] text-slate-300 font-sans leading-snug">
              {msg.text}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

