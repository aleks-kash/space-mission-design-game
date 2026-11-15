import React, { useState, useEffect } from 'react';
import { SLIDES_DATA, SlideContent } from './slidesData';

export const App: React.FC = () => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState<number>(0);
  const [lang, setLang] = useState<'en' | 'ru'>('en');
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [autoplay, setAutoplay] = useState<boolean>(false);

  const slides: SlideContent[] = SLIDES_DATA[lang];
  const slide = slides[currentSlideIndex];
  const totalSlides = slides.length;

  const nextSlide = () => {
    setCurrentSlideIndex((prev) => (prev < totalSlides - 1 ? prev + 1 : 0));
  };

  const prevSlide = () => {
    setCurrentSlideIndex((prev) => (prev > 0 ? prev - 1 : totalSlides - 1));
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().then(() => setIsFullscreen(true)).catch(() => {});
    } else {
      document.exitFullscreen().then(() => setIsFullscreen(false)).catch(() => {});
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'Space') {
        e.preventDefault();
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevSlide();
      } else if (e.key === 'f' || e.key === 'F') {
        toggleFullscreen();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [totalSlides]);

  // Autoplay mode
  useEffect(() => {
    if (!autoplay) return;
    const interval = setInterval(() => {
      setCurrentSlideIndex((prev) => (prev < totalSlides - 1 ? prev + 1 : 0));
    }, 10000);
    return () => clearInterval(interval);
  }, [autoplay, totalSlides]);

  return (
    <div className="w-screen h-screen flex flex-col bg-[#070b14] text-slate-100 font-sans select-none overflow-hidden relative">
      {/* Background Grid & Space Accents */}
      <div
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          backgroundImage: `
            radial-gradient(circle at 50% 15%, rgba(0, 240, 255, 0.12) 0%, transparent 60%),
            radial-gradient(circle at 85% 85%, rgba(139, 92, 246, 0.08) 0%, transparent 50%),
            linear-gradient(to right, rgba(56, 189, 248, 0.04) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(56, 189, 248, 0.04) 1px, transparent 1px)
          `,
          backgroundSize: 'auto, auto, 28px 28px, 28px 28px',
        }}
      />

      {/* Top Header Controls Bar */}
      <header className="h-14 border-b border-cyan-500/20 bg-[#0a1224]/80 backdrop-blur-md px-6 flex items-center justify-between z-20 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-400/40 flex items-center justify-center text-cyan-300 font-bold text-sm shadow-[0_0_12px_rgba(0,240,255,0.3)]">
            🚀
          </div>
          <div>
            <span className="font-mono text-xs font-bold text-cyan-400 tracking-wider uppercase block">
              Space Mission Design Game
            </span>
            <span className="font-mono text-[10px] text-slate-400 tracking-widest uppercase">
              {lang === 'ru' ? 'ОФИЦИАЛЬНАЯ ПРЕЗЕНТАЦИЯ ПРОЕКТА // 7 СЛАЙДОВ' : 'OFFICIAL PROJECT DEMONSTRATION // 7 SLIDES'}
            </span>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-3 font-mono text-xs">
          {/* Autoplay Toggle */}
          <button
            onClick={() => setAutoplay((prev) => !prev)}
            className={`px-3 py-1.5 rounded-lg border transition-all cursor-pointer flex items-center gap-1.5 ${
              autoplay
                ? 'bg-amber-500/20 border-amber-400 text-amber-300 shadow-[0_0_10px_rgba(245,158,11,0.3)]'
                : 'bg-slate-800/60 border-slate-700 text-slate-400 hover:text-slate-200'
            }`}
          >
            <span>{autoplay ? '⏸ ' + (lang === 'ru' ? 'ПАУЗА' : 'PAUSE') : '▶ ' + (lang === 'ru' ? 'АВТО (10с)' : 'AUTOPLAY')}</span>
          </button>

          {/* Language Switcher */}
          <div className="flex items-center bg-slate-900 border border-slate-700 rounded-lg p-0.5">
            <button
              onClick={() => setLang('en')}
              className={`px-2.5 py-1 rounded-md transition-all cursor-pointer font-bold ${
                lang === 'en' ? 'bg-cyan-500 text-slate-950 shadow-[0_0_8px_rgba(0,240,255,0.5)]' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              EN
            </button>
            <button
              onClick={() => setLang('ru')}
              className={`px-2.5 py-1 rounded-md transition-all cursor-pointer font-bold ${
                lang === 'ru' ? 'bg-cyan-500 text-slate-950 shadow-[0_0_8px_rgba(0,240,255,0.5)]' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              RU
            </button>
          </div>

          {/* Fullscreen Button */}
          <button
            onClick={toggleFullscreen}
            className="px-2.5 py-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-all cursor-pointer"
            title="Toggle Fullscreen (F)"
          >
            {isFullscreen ? '🗗' : '⛶'}
          </button>
        </div>
      </header>

      {/* Main Slide Presentation Stage */}
      <main className="flex-1 flex flex-col p-6 sm:p-10 max-w-6xl w-full mx-auto justify-between z-10 overflow-y-auto">
        {/* Slide Header */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="px-3 py-1 rounded-md bg-cyan-950/80 border border-cyan-500/50 text-cyan-300 font-mono text-xs font-bold tracking-widest uppercase shadow-[0_0_10px_rgba(0,240,255,0.2)]">
              {slide.badge}
            </span>
            <span className="font-mono text-sm font-bold text-slate-400">
              {slide.id} <span className="text-cyan-500">/</span> {totalSlides}
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
            {slide.title}
          </h1>
          <p className="text-cyan-400/90 font-mono text-sm sm:text-base font-semibold tracking-wide">
            {slide.subtitle}
          </p>
          <p className="text-slate-400 text-xs sm:text-sm italic">
            "{slide.tagline}"
          </p>
        </div>

        {/* Slide Body: 3 Structured Points */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-6">
          {slide.points.map((pt, idx) => (
            <div
              key={idx}
              className="p-5 rounded-xl border border-cyan-500/20 bg-[#0d172a]/70 backdrop-blur-md flex flex-col gap-3 transition-all hover:border-cyan-400/50 hover:shadow-[0_0_20px_rgba(0,240,255,0.15)] group"
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/30 group-hover:scale-110 transition-transform">
                  {pt.icon}
                </span>
                <h3 className="font-bold text-slate-100 text-sm sm:text-base tracking-wide">
                  {pt.label}
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
                {pt.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Slide Footer: Highlights & Metrics or Quotes */}
        <div className="space-y-4">
          {slide.metrics && (
            <div className="grid grid-cols-3 gap-3 p-3.5 rounded-xl border border-slate-800 bg-[#060d1a]/80 backdrop-blur-md">
              {slide.metrics.map((m, idx) => (
                <div key={idx} className="text-center font-mono">
                  <div className={`text-base sm:text-xl font-black ${m.color}`}>
                    {m.value}
                  </div>
                  <div className="text-[10px] sm:text-xs text-slate-400 uppercase tracking-wider">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          )}

          {slide.quote && (
            <div className="p-3.5 rounded-xl border border-blue-500/30 bg-blue-950/20 text-center font-mono text-xs text-blue-200">
              <span className="italic">«{slide.quote}»</span>
              {slide.author && <span className="block text-slate-400 mt-1 text-[11px]">— {slide.author}</span>}
            </div>
          )}
        </div>
      </main>

      {/* Bottom Timeline & Navigation Dock */}
      <footer className="h-18 border-t border-cyan-500/20 bg-[#0a1224]/90 backdrop-blur-md px-6 flex items-center justify-between z-20 shrink-0">
        {/* Previous Button */}
        <button
          onClick={prevSlide}
          className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-mono text-xs font-bold border border-slate-700 transition-all cursor-pointer flex items-center gap-2 hover:border-cyan-500/50"
        >
          <span>←</span>
          <span className="hidden sm:inline">{lang === 'ru' ? 'Назад' : 'Prev'}</span>
        </button>

        {/* 7 Slide Pills Indicators */}
        <div className="flex items-center gap-2 sm:gap-3">
          {slides.map((s, idx) => {
            const isActive = idx === currentSlideIndex;
            return (
              <button
                key={s.id}
                onClick={() => setCurrentSlideIndex(idx)}
                className={`transition-all cursor-pointer flex flex-col items-center gap-1 ${
                  isActive ? 'scale-110' : 'opacity-50 hover:opacity-80'
                }`}
              >
                <div
                  className={`h-2.5 rounded-full transition-all ${
                    isActive
                      ? 'w-8 bg-cyan-400 shadow-[0_0_12px_rgba(0,240,255,0.8)]'
                      : 'w-2.5 bg-slate-600'
                  }`}
                />
                <span className={`text-[10px] font-mono font-bold ${isActive ? 'text-cyan-400' : 'text-slate-400'}`}>
                  0{s.id}
                </span>
              </button>
            );
          })}
        </div>

        {/* Next Button */}
        <button
          onClick={nextSlide}
          className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-mono text-xs font-bold border border-cyan-400 transition-all cursor-pointer flex items-center gap-2 shadow-[0_0_14px_rgba(0,240,255,0.4)]"
        >
          <span className="hidden sm:inline">{lang === 'ru' ? 'Далее' : 'Next'}</span>
          <span>→</span>
        </button>
      </footer>
    </div>
  );
};

export default App;

