import React, { useState, useEffect } from 'react';
import { SLIDES_DATA, SlideContent } from './slidesData';

export const App: React.FC = () => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState<number>(0);
  const [lang, setLang] = useState<'en' | 'ru'>('ru');
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [isZoomModalOpen, setIsZoomModalOpen] = useState<boolean>(false);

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
      } else if (e.key === 'Escape') {
        setIsZoomModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [totalSlides]);

  return (
    <div className="w-screen h-screen flex flex-col bg-[#0b0f19] text-slate-100 font-sans select-none overflow-hidden relative">
      {/* Top Standard Presentation Bar */}
      <header className="h-14 bg-[#111827] border-b border-slate-700/80 px-6 flex items-center justify-between shrink-0 z-20 shadow-md">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded bg-cyan-600 flex items-center justify-center font-bold text-white shadow-sm text-sm">
            🚀
          </div>
          <div>
            <span className="font-semibold text-sm text-white tracking-wide block">
              Space Mission Design Game — Project Demo
            </span>
            <span className="text-[11px] text-slate-400 font-mono">
              {lang === 'ru' ? 'Стандартный формат презентации (7 слайдов)' : 'Standard Presentation Format (7 Slides)'}
            </span>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-3 text-xs font-mono">
          {/* Language Selector */}
          <div className="flex items-center bg-slate-800 border border-slate-700 rounded-md p-0.5">
            <button
              onClick={() => setLang('ru')}
              className={`px-3 py-1 rounded text-xs font-bold transition-all cursor-pointer ${
                lang === 'ru' ? 'bg-cyan-600 text-white shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              RU
            </button>
            <button
              onClick={() => setLang('en')}
              className={`px-3 py-1 rounded text-xs font-bold transition-all cursor-pointer ${
                lang === 'en' ? 'bg-cyan-600 text-white shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              EN
            </button>
          </div>

          {/* Fullscreen Button */}
          <button
            onClick={toggleFullscreen}
            className="px-3 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-all cursor-pointer flex items-center gap-1.5"
            title="Fullscreen (F)"
          >
            <span>{isFullscreen ? '🗗' : '⛶'}</span>
            <span className="hidden sm:inline">{isFullscreen ? (lang === 'ru' ? 'Окно' : 'Exit') : (lang === 'ru' ? 'Во весь экран' : 'Fullscreen')}</span>
          </button>
        </div>
      </header>

      {/* Main Slide Presentation Stage (16:9 Canvas) */}
      <main className="flex-1 flex items-center justify-center p-4 sm:p-6 overflow-hidden">
        {/* Slide Canvas Card */}
        <div className="w-full max-w-6xl h-full max-h-[760px] bg-[#161f30] border border-slate-700/80 rounded-xl shadow-2xl flex flex-col overflow-hidden relative">
          
          {/* Slide Header Strip */}
          <div className="h-16 border-b border-slate-700/80 px-6 sm:px-8 bg-[#131b2b] flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              <span className="px-2.5 py-1 rounded bg-cyan-950 text-cyan-400 border border-cyan-800 font-mono text-[11px] font-bold tracking-wider uppercase">
                {slide.category}
              </span>
              <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                {slide.title}
              </h2>
            </div>
            <div className="font-mono text-sm font-bold text-slate-400 bg-slate-800/80 px-3 py-1 rounded border border-slate-700">
              {slide.slideNumber}
            </div>
          </div>

          {/* Subtitle banner */}
          <div className="px-6 sm:px-8 py-2 bg-cyan-950/20 border-b border-cyan-900/30 flex items-center justify-between shrink-0">
            <p className="text-xs sm:text-sm text-cyan-300 font-medium font-sans">
              {slide.subtitle}
            </p>
            <span className="text-[11px] text-slate-400 font-mono hidden md:inline">
              NASA Earth Venture • SmallSat Edition
            </span>
          </div>

          {/* Slide Content Split (Left: Content / Right: Screenshot) */}
          <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 p-6 sm:p-8 min-h-0 overflow-y-auto">
            {/* Left Column: Bullet points and summary (7 cols) */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-4">
              <div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans mb-4 p-3 rounded-lg bg-slate-900/60 border border-slate-800">
                  {slide.summary}
                </p>

                {/* 3 Structured Core Points */}
                <div className="space-y-3">
                  {slide.bullets.map((b, idx) => (
                    <div key={idx} className="flex items-start gap-3 p-3 rounded-lg bg-slate-800/40 border border-slate-700/50">
                      <div className="w-5 h-5 rounded-full bg-cyan-600/30 text-cyan-300 border border-cyan-500/40 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                        {idx + 1}
                      </div>
                      <div className="space-y-0.5">
                        <h4 className="text-xs sm:text-sm font-bold text-slate-100">
                          {b.title}
                        </h4>
                        <p className="text-xs text-slate-300 leading-relaxed">
                          {b.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Key Takeaway Highlight */}
              <div className="p-3 rounded-lg border border-cyan-500/30 bg-cyan-950/20 text-xs font-mono text-cyan-200">
                <span className="font-bold text-cyan-400">💡 {lang === 'ru' ? 'Ключевой вывод' : 'Takeaway'}: </span>
                <span>{slide.keyTakeaway}</span>
              </div>
            </div>

            {/* Right Column: Screenshot & Data Specs (5 cols) */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
              {/* Screenshot Frame with Zoom Action */}
              <div className="space-y-2">
                <div 
                  onClick={() => setIsZoomModalOpen(true)}
                  className="rounded-lg border-2 border-slate-700 overflow-hidden bg-black/60 shadow-lg relative group cursor-pointer aspect-video flex items-center justify-center"
                >
                  <img
                    src={slide.screenshotUrl}
                    alt={slide.screenshotCaption}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 text-white font-mono text-xs font-bold">
                    <span>🔍 {lang === 'ru' ? 'Увеличить скриншот' : 'Zoom Screenshot'}</span>
                  </div>
                </div>
                <p className="text-[11px] text-slate-400 font-mono italic leading-snug">
                  {slide.screenshotCaption}
                </p>
              </div>

              {/* Stats badges */}
              {slide.stats && (
                <div className="grid grid-cols-3 gap-2 p-2.5 rounded-lg bg-slate-900/80 border border-slate-800">
                  {slide.stats.map((s, idx) => (
                    <div key={idx} className="text-center font-mono">
                      <div className="text-xs sm:text-sm font-bold text-cyan-400">
                        {s.value}
                      </div>
                      <div className="text-[10px] text-slate-400 leading-tight">
                        {s.label}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Bottom Navigation Toolbar */}
      <footer className="h-16 bg-[#111827] border-t border-slate-700/80 px-6 flex items-center justify-between shrink-0 z-20">
        <button
          onClick={prevSlide}
          className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-mono text-xs font-bold border border-slate-700 transition-all cursor-pointer flex items-center gap-2"
        >
          <span>←</span>
          <span>{lang === 'ru' ? 'Предыдущий' : 'Previous'}</span>
        </button>

        {/* 7 Slide Navigation Pills */}
        <div className="flex items-center gap-2 sm:gap-3">
          {slides.map((s, idx) => {
            const isActive = idx === currentSlideIndex;
            return (
              <button
                key={s.id}
                onClick={() => setCurrentSlideIndex(idx)}
                className={`px-3 py-1 rounded text-xs font-mono font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  isActive
                    ? 'bg-cyan-600 text-white shadow-md border border-cyan-400 scale-105'
                    : 'bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-700'
                }`}
              >
                <span>{s.id}</span>
              </button>
            );
          })}
        </div>

        <button
          onClick={nextSlide}
          className="px-4 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-mono text-xs font-bold border border-cyan-500 transition-all cursor-pointer flex items-center gap-2 shadow"
        >
          <span>{lang === 'ru' ? 'Следующий' : 'Next'}</span>
          <span>→</span>
        </button>
      </footer>

      {/* Screenshot Zoom Modal */}
      {isZoomModalOpen && (
        <div 
          onClick={() => setIsZoomModalOpen(false)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 cursor-pointer"
        >
          <div className="max-w-5xl max-h-[90vh] bg-slate-900 border border-slate-700 rounded-xl overflow-hidden shadow-2xl flex flex-col">
            <div className="p-3 bg-slate-800 border-b border-slate-700 flex justify-between items-center text-xs font-mono">
              <span className="font-bold text-slate-200">{slide.screenshotCaption}</span>
              <button 
                onClick={() => setIsZoomModalOpen(false)}
                className="text-slate-400 hover:text-white px-2 py-1 rounded"
              >
                ✕ {lang === 'ru' ? 'Закрыть' : 'Close'}
              </button>
            </div>
            <img
              src={slide.screenshotUrl}
              alt={slide.screenshotCaption}
              className="max-h-[80vh] w-auto object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
