import React, { useState, useEffect } from 'react';
import { SLIDES_DATA, SlideContent } from './slidesData';

export const App: React.FC = () => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState<number>(0);
  const [lang, setLang] = useState<'en' | 'ru'>('en');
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
    <div
      style={{
        width: '100vw',
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: '#0b0f19',
        color: '#f1f5f9',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
        userSelect: 'none',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      {/* Top Standard Presentation Bar */}
      <header
        style={{
          height: '56px',
          backgroundColor: '#111827',
          borderBottom: '1px solid rgba(51, 65, 85, 0.8)',
          paddingLeft: '24px',
          paddingRight: '24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexShrink: 0,
          zIndex: 20,
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '6px',
              backgroundColor: '#0891b2',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 'bold',
              color: '#ffffff',
              fontSize: '14px',
              boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
            }}
          >
            🚀
          </div>
          <div>
            <span
              style={{
                fontWeight: 600,
                fontSize: '14px',
                color: '#ffffff',
                letterSpacing: '0.025em',
                display: 'block',
                lineHeight: 1.2,
              }}
            >
              Space Mission Design Game — Project Demo
            </span>
            <span
              style={{
                fontSize: '11px',
                color: '#94a3b8',
                fontFamily: 'monospace',
              }}
            >
              {lang === 'ru' ? 'Стандартный формат презентации (7 слайдов)' : 'Standard Presentation Format (7 Slides)'}
            </span>
          </div>
        </div>

        {/* Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '12px', fontFamily: 'monospace' }}>
          {/* Language Selector */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              backgroundColor: '#1e293b',
              border: '1px solid #334155',
              borderRadius: '6px',
              padding: '2px',
            }}
          >
            <button
              onClick={() => setLang('ru')}
              style={{
                paddingTop: '4px',
                paddingBottom: '4px',
                paddingLeft: '12px',
                paddingRight: '12px',
                borderRadius: '4px',
                fontSize: '12px',
                fontWeight: 'bold',
                cursor: 'pointer',
                transition: 'all 0.15s ease',
                border: 'none',
                backgroundColor: lang === 'ru' ? '#0891b2' : 'transparent',
                color: lang === 'ru' ? '#ffffff' : '#94a3b8',
              }}
            >
              RU
            </button>
            <button
              onClick={() => setLang('en')}
              style={{
                paddingTop: '4px',
                paddingBottom: '4px',
                paddingLeft: '12px',
                paddingRight: '12px',
                borderRadius: '4px',
                fontSize: '12px',
                fontWeight: 'bold',
                cursor: 'pointer',
                transition: 'all 0.15s ease',
                border: 'none',
                backgroundColor: lang === 'en' ? '#0891b2' : 'transparent',
                color: lang === 'en' ? '#ffffff' : '#94a3b8',
              }}
            >
              EN
            </button>
          </div>

          {/* Fullscreen Button */}
          <button
            onClick={toggleFullscreen}
            style={{
              paddingTop: '6px',
              paddingBottom: '6px',
              paddingLeft: '12px',
              paddingRight: '12px',
              borderRadius: '6px',
              backgroundColor: '#1e293b',
              color: '#cbd5e1',
              border: '1px solid #334155',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
            }}
            title="Fullscreen (F)"
          >
            <span>{isFullscreen ? '🗗' : '⛶'}</span>
            <span>{isFullscreen ? (lang === 'ru' ? 'Окно' : 'Exit') : (lang === 'ru' ? 'Во весь экран' : 'Fullscreen')}</span>
          </button>
        </div>
      </header>

      {/* Main Slide Presentation Stage (16:9 Canvas) */}
      <main
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          paddingTop: '20px',
          paddingBottom: '20px',
          paddingLeft: '24px',
          paddingRight: '24px',
          overflow: 'hidden',
        }}
      >
        {/* Slide Canvas Card */}
        <div
          style={{
            width: '100%',
            maxWidth: '1200px',
            height: '100%',
            maxHeight: '780px',
            backgroundColor: '#161f30',
            border: '1px solid rgba(51, 65, 85, 0.8)',
            borderRadius: '12px',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            position: 'relative',
          }}
        >
          {/* Slide Header Strip */}
          <div
            style={{
              height: '64px',
              borderBottom: '1px solid rgba(51, 65, 85, 0.8)',
              paddingLeft: '32px',
              paddingRight: '32px',
              backgroundColor: '#131b2b',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexShrink: 0,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              <span
                style={{
                  paddingTop: '4px',
                  paddingBottom: '4px',
                  paddingLeft: '10px',
                  paddingRight: '10px',
                  borderRadius: '4px',
                  backgroundColor: '#083344',
                  color: '#22d3ee',
                  border: '1px solid #155e75',
                  fontFamily: 'monospace',
                  fontSize: '11px',
                  fontWeight: 'bold',
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase',
                }}
              >
                {slide.category}
              </span>
              <h2 style={{ fontSize: '20px', fontWeight: 'bold', color: '#ffffff', letterSpacing: '-0.025em', margin: 0 }}>
                {slide.title}
              </h2>
            </div>
            <div
              style={{
                fontFamily: 'monospace',
                fontSize: '14px',
                fontWeight: 'bold',
                color: '#94a3b8',
                backgroundColor: 'rgba(30, 41, 59, 0.8)',
                paddingTop: '4px',
                paddingBottom: '4px',
                paddingLeft: '12px',
                paddingRight: '12px',
                borderRadius: '4px',
                border: '1px solid #334155',
              }}
            >
              {slide.slideNumber}
            </div>
          </div>

          {/* Subtitle banner */}
          <div
            style={{
              paddingTop: '10px',
              paddingBottom: '10px',
              paddingLeft: '32px',
              paddingRight: '32px',
              backgroundColor: 'rgba(8, 51, 68, 0.25)',
              borderBottom: '1px solid rgba(22, 78, 99, 0.4)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexShrink: 0,
            }}
          >
            <p style={{ fontSize: '14px', color: '#67e8f9', fontWeight: 500, margin: 0 }}>
              {slide.subtitle}
            </p>
            <span style={{ fontSize: '11px', color: '#94a3b8', fontFamily: 'monospace' }}>
              NASA Earth Venture • SmallSat Edition
            </span>
          </div>

          {/* Slide Content Split (Left: Content / Right: Screenshot) */}
          <div
            style={{
              flex: 1,
              display: 'grid',
              gridTemplateColumns: 'minmax(0, 1.25fr) minmax(0, 1fr)',
              gap: '28px',
              paddingTop: '24px',
              paddingBottom: '24px',
              paddingLeft: '32px',
              paddingRight: '32px',
              minHeight: 0,
              overflowY: 'auto',
            }}
          >
            {/* Left Column: Bullet points and summary */}
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '16px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <p
                  style={{
                    fontSize: '13px',
                    color: '#cbd5e1',
                    lineHeight: 1.6,
                    padding: '12px 16px',
                    borderRadius: '8px',
                    backgroundColor: 'rgba(15, 23, 42, 0.6)',
                    border: '1px solid #1e293b',
                    margin: 0,
                  }}
                >
                  {slide.summary}
                </p>

                {/* 3 Structured Core Points */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {slide.bullets.map((b, idx) => (
                    <div
                      key={idx}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '12px',
                        padding: '12px 14px',
                        borderRadius: '8px',
                        backgroundColor: 'rgba(30, 41, 59, 0.4)',
                        border: '1px solid rgba(51, 65, 85, 0.5)',
                      }}
                    >
                      <div
                        style={{
                          width: '22px',
                          height: '22px',
                          borderRadius: '50%',
                          backgroundColor: 'rgba(8, 145, 178, 0.3)',
                          color: '#67e8f9',
                          border: '1px solid rgba(6, 182, 212, 0.5)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '12px',
                          fontWeight: 'bold',
                          flexShrink: 0,
                          marginTop: '2px',
                        }}
                      >
                        {idx + 1}
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
                        <h4 style={{ fontSize: '13px', fontWeight: 'bold', color: '#f8fafc', margin: 0 }}>
                          {b.title}
                        </h4>
                        <p style={{ fontSize: '12px', color: '#cbd5e1', lineHeight: 1.5, margin: 0 }}>
                          {b.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Key Takeaway Highlight */}
              <div
                style={{
                  padding: '12px 16px',
                  borderRadius: '8px',
                  border: '1px solid rgba(6, 182, 212, 0.35)',
                  backgroundColor: 'rgba(8, 51, 68, 0.25)',
                  fontSize: '12px',
                  fontFamily: 'monospace',
                  color: '#a5f3fc',
                  lineHeight: 1.5,
                }}
              >
                <span style={{ fontWeight: 'bold', color: '#22d3ee' }}>💡 {lang === 'ru' ? 'Ключевой вывод' : 'Takeaway'}: </span>
                <span>{slide.keyTakeaway}</span>
              </div>
            </div>

            {/* Right Column: Screenshot & Data Specs */}
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '16px' }}>
              {/* Screenshot Frame with Zoom Action */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div
                  onClick={() => setIsZoomModalOpen(true)}
                  style={{
                    borderRadius: '8px',
                    border: '2px solid #334155',
                    overflow: 'hidden',
                    backgroundColor: 'rgba(0, 0, 0, 0.6)',
                    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.3)',
                    position: 'relative',
                    cursor: 'pointer',
                    aspectRatio: '16 / 9',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <img
                    src={slide.screenshotUrl}
                    alt={slide.screenshotCaption}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      display: 'block',
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      bottom: '8px',
                      right: '8px',
                      backgroundColor: 'rgba(15, 23, 42, 0.85)',
                      padding: '4px 8px',
                      borderRadius: '4px',
                      fontSize: '11px',
                      color: '#ffffff',
                      fontFamily: 'monospace',
                      border: '1px solid #334155',
                    }}
                  >
                    🔍 {lang === 'ru' ? 'Увеличить' : 'Zoom'}
                  </div>
                </div>
                <p style={{ fontSize: '11px', color: '#94a3b8', fontFamily: 'monospace', fontStyle: 'italic', margin: 0, lineHeight: 1.4 }}>
                  {slide.screenshotCaption}
                </p>
              </div>

              {/* Stats badges */}
              {slide.stats && (
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, 1fr)',
                    gap: '10px',
                    padding: '12px 14px',
                    borderRadius: '8px',
                    backgroundColor: 'rgba(15, 23, 42, 0.8)',
                    border: '1px solid #1e293b',
                  }}
                >
                  {slide.stats.map((s, idx) => (
                    <div key={idx} style={{ textAlign: 'center', fontFamily: 'monospace' }}>
                      <div style={{ fontSize: '13px', fontWeight: 'bold', color: '#22d3ee' }}>
                        {s.value}
                      </div>
                      <div style={{ fontSize: '10px', color: '#94a3b8', lineHeight: 1.3, marginTop: '2px' }}>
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
      <footer
        style={{
          height: '64px',
          backgroundColor: '#111827',
          borderTop: '1px solid rgba(51, 65, 85, 0.8)',
          paddingLeft: '24px',
          paddingRight: '24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexShrink: 0,
          zIndex: 20,
        }}
      >
        <button
          onClick={prevSlide}
          style={{
            paddingTop: '8px',
            paddingBottom: '8px',
            paddingLeft: '16px',
            paddingRight: '16px',
            borderRadius: '6px',
            backgroundColor: '#1e293b',
            color: '#f1f5f9',
            fontFamily: 'monospace',
            fontSize: '12px',
            fontWeight: 'bold',
            border: '1px solid #334155',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          <span>←</span>
          <span>{lang === 'ru' ? 'Предыдущий' : 'Previous'}</span>
        </button>

        {/* 7 Slide Navigation Pills */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          {slides.map((s, idx) => {
            const isActive = idx === currentSlideIndex;
            return (
              <button
                key={s.id}
                onClick={() => setCurrentSlideIndex(idx)}
                style={{
                  paddingTop: '6px',
                  paddingBottom: '6px',
                  paddingLeft: '14px',
                  paddingRight: '14px',
                  borderRadius: '6px',
                  fontSize: '12px',
                  fontFamily: 'monospace',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  transition: 'all 0.15s ease',
                  backgroundColor: isActive ? '#0891b2' : '#1e293b',
                  color: isActive ? '#ffffff' : '#94a3b8',
                  border: isActive ? '1px solid #22d3ee' : '1px solid #334155',
                  boxShadow: isActive ? '0 0 10px rgba(6, 182, 212, 0.5)' : 'none',
                }}
              >
                <span>{s.id}</span>
              </button>
            );
          })}
        </div>

        <button
          onClick={nextSlide}
          style={{
            paddingTop: '8px',
            paddingBottom: '8px',
            paddingLeft: '16px',
            paddingRight: '16px',
            borderRadius: '6px',
            backgroundColor: '#0891b2',
            color: '#ffffff',
            fontFamily: 'monospace',
            fontSize: '12px',
            fontWeight: 'bold',
            border: '1px solid #06b6d4',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
          }}
        >
          <span>{lang === 'ru' ? 'Следующий' : 'Next'}</span>
          <span>→</span>
        </button>
      </footer>

      {/* Screenshot Zoom Modal */}
      {isZoomModalOpen && (
        <div
          onClick={() => setIsZoomModalOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 50,
            backgroundColor: 'rgba(0, 0, 0, 0.85)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px',
            cursor: 'pointer',
          }}
        >
          <div
            style={{
              maxWidth: '1100px',
              maxHeight: '90vh',
              backgroundColor: '#0f172a',
              border: '1px solid #334155',
              borderRadius: '12px',
              overflow: 'hidden',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.75)',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <div
              style={{
                padding: '12px 16px',
                backgroundColor: '#1e293b',
                borderBottom: '1px solid #334155',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                fontSize: '12px',
                fontFamily: 'monospace',
              }}
            >
              <span style={{ fontWeight: 'bold', color: '#e2e8f0' }}>{slide.screenshotCaption}</span>
              <button
                onClick={() => setIsZoomModalOpen(false)}
                style={{
                  color: '#94a3b8',
                  backgroundColor: 'transparent',
                  border: 'none',
                  padding: '4px 8px',
                  borderRadius: '4px',
                  cursor: 'pointer',
                }}
              >
                ✕ {lang === 'ru' ? 'Закрыть' : 'Close'}
              </button>
            </div>
            <img
              src={slide.screenshotUrl}
              alt={slide.screenshotCaption}
              style={{
                maxHeight: '80vh',
                width: 'auto',
                objectFit: 'contain',
                display: 'block',
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
