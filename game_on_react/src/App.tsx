import { useState, useEffect } from 'react'
import MainMenu from './screens/MainMenu'
import CommandCenterScreen from './screens/command_center/CommandCenterScreen'
import { Language, LANGUAGE_STORAGE_KEY, translations } from './screens/command_center/i18n'

type ScreenState = 'menu' | 'mission' | 'vab' | 'settings'

const THEME_STORAGE_KEY = 'aurora7_theme'
const FONT_SCALE_STORAGE_KEY = 'aurora7_font_scale'

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenState>('menu')

  // Язык интерфейса: по умолчанию 'en' (английский), доступен 'ru' (русский)
  const [language, setLanguage] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY)
      return saved === 'ru' || saved === 'en' ? saved : 'en'
    } catch {
      return 'en'
    }
  })

  const [isDarkTheme, setIsDarkTheme] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY)
      return saved !== null ? saved === 'dark' : true
    } catch {
      return true
    }
  })

  // Масштаб шрифта: 1 (по умолчанию), 1.5, 2
  const [fontScale, setFontScale] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(FONT_SCALE_STORAGE_KEY)
      return saved !== null ? parseFloat(saved) : 1
    } catch {
      return 1
    }
  })

  const t = translations[language]

  const toggleTheme = () => setIsDarkTheme(prev => !prev)

  const resetSettings = () => {
    try {
      localStorage.removeItem(THEME_STORAGE_KEY)
      localStorage.removeItem(FONT_SCALE_STORAGE_KEY)
      localStorage.removeItem(LANGUAGE_STORAGE_KEY)
    } catch {
      // ignore
    }
    setIsDarkTheme(true)
    setFontScale(1)
    setLanguage('en')
  }

  useEffect(() => {
    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, language)
    } catch {
      // ignore
    }
  }, [language])

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', isDarkTheme ? 'dark' : 'light')
    try {
      localStorage.setItem(THEME_STORAGE_KEY, isDarkTheme ? 'dark' : 'light')
    } catch {
      // ignore
    }
  }, [isDarkTheme])

  useEffect(() => {
    document.documentElement.style.setProperty('--ui-scale', fontScale.toString())
    try {
      localStorage.setItem(FONT_SCALE_STORAGE_KEY, fontScale.toString())
    } catch {
      // ignore
    }
  }, [fontScale])

  return (
    <div 
      data-theme={isDarkTheme ? 'dark' : 'light'}
      style={{ width: '100vw', height: '100vh', overflow: 'hidden' }}
    >
      {currentScreen === 'menu' && (
        <MainMenu
          onStartMission={() => setCurrentScreen('mission')}
          onOpenVAB={() => setCurrentScreen('vab')}
          onOpenSettings={() => setCurrentScreen('settings')}
          language={language}
        />
      )}

      {currentScreen === 'mission' && (
        <CommandCenterScreen 
          onBackToMenu={() => setCurrentScreen('menu')}
          isDarkTheme={isDarkTheme}
          language={language}
        />
      )}

      {currentScreen === 'settings' && (
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          height: '100%',
          gap: '20px'
        }}>
          <div className="panel" style={{ padding: '36px 44px', textAlign: 'center', maxWidth: '640px', width: '92%' }}>
            <h2 style={{ color: 'var(--cyan)', marginBottom: '20px', fontSize: '1.4rem' }}>
              {t.settingsTitle}
            </h2>

            {/* Выбор языка: English (default) и Русский */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '16px 20px',
              borderRadius: '10px',
              background: isDarkTheme ? 'rgba(15, 23, 42, 0.6)' : 'rgba(241, 245, 249, 0.8)',
              border: isDarkTheme ? '1px solid rgba(0, 240, 255, 0.2)' : '1px solid rgba(2, 132, 199, 0.2)',
              marginBottom: '16px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontWeight: 'bold', fontSize: '1.25rem' }}>{t.settingsLanguage}</span>
                <span 
                  className="group relative inline-flex items-center justify-center cursor-help shrink-0"
                  style={{
                    width: '18px',
                    height: '18px',
                    borderRadius: '50%',
                    border: '1px solid var(--cyan)',
                    color: 'var(--cyan)',
                    fontSize: '11px',
                    fontFamily: 'monospace',
                    fontWeight: 'bold',
                    lineHeight: 1
                  }}
                >
                  i
                  <span 
                    className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-full mb-2 hidden group-hover:block z-50 whitespace-nowrap rounded-lg shadow-xl"
                    style={{
                      fontSize: '1.1rem',
                      padding: '6px 12px',
                      backgroundColor: isDarkTheme ? '#0f172a' : '#ffffff',
                      color: isDarkTheme ? '#f1f5f9' : '#0f172a',
                      border: isDarkTheme ? '1px solid #334155' : '1px solid #cbd5e1',
                      boxShadow: '0 8px 20px rgba(0,0,0,0.4)',
                    }}
                  >
                    {t.settingsLanguageHint}
                  </span>
                </span>
              </div>

              {/* Селектор/переключатель языков: English | Русский */}
              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  type="button"
                  onClick={() => setLanguage('en')}
                  style={{
                    padding: '8px 16px',
                    borderRadius: '8px',
                    fontSize: '0.95rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    transition: 'all 0.15s ease',
                    border: language === 'en' ? '2px solid var(--cyan)' : '1px solid rgba(148, 163, 184, 0.3)',
                    background: language === 'en' ? 'rgba(0, 240, 255, 0.18)' : 'transparent',
                    color: language === 'en' ? 'var(--cyan)' : 'inherit',
                  }}
                >
                  🇺🇸 English
                </button>
                <button
                  type="button"
                  onClick={() => setLanguage('ru')}
                  style={{
                    padding: '8px 16px',
                    borderRadius: '8px',
                    fontSize: '0.95rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    transition: 'all 0.15s ease',
                    border: language === 'ru' ? '2px solid var(--cyan)' : '1px solid rgba(148, 163, 184, 0.3)',
                    background: language === 'ru' ? 'rgba(0, 240, 255, 0.18)' : 'transparent',
                    color: language === 'ru' ? 'var(--cyan)' : 'inherit',
                  }}
                >
                  🇷🇺 Русский
                </button>
              </div>
            </div>

            {/* Переключатель темы */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '16px 20px',
              borderRadius: '10px',
              background: isDarkTheme ? 'rgba(15, 23, 42, 0.6)' : 'rgba(241, 245, 249, 0.8)',
              border: isDarkTheme ? '1px solid rgba(0, 240, 255, 0.2)' : '1px solid rgba(2, 132, 199, 0.2)',
              marginBottom: '16px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontWeight: 'bold', fontSize: '1.25rem' }}>{t.settingsTheme}</span>
                <span 
                  className="group relative inline-flex items-center justify-center cursor-help shrink-0"
                  style={{
                    width: '18px',
                    height: '18px',
                    borderRadius: '50%',
                    border: '1px solid var(--cyan)',
                    color: 'var(--cyan)',
                    fontSize: '11px',
                    fontFamily: 'monospace',
                    fontWeight: 'bold',
                    lineHeight: 1
                  }}
                >
                  i
                  <span 
                    className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-full mb-2 hidden group-hover:block z-50 whitespace-nowrap rounded-lg shadow-xl"
                    style={{
                      fontSize: '1.1rem',
                      padding: '6px 12px',
                      backgroundColor: isDarkTheme ? '#0f172a' : '#ffffff',
                      color: isDarkTheme ? '#f1f5f9' : '#0f172a',
                      border: isDarkTheme ? '1px solid #334155' : '1px solid #cbd5e1',
                      boxShadow: '0 8px 20px rgba(0,0,0,0.4)',
                    }}
                  >
                    {t.settingsThemeHint}
                  </span>
                </span>
              </div>
              <button
                className="btn-primary"
                onClick={toggleTheme}
                style={{ width: 'auto', padding: '8px 20px', fontSize: '0.95rem' }}
              >
                {isDarkTheme ? t.settingsThemeDark : t.settingsThemeLight}
              </button>
            </div>

            {/* Ползунок масштаба текста: 1 - 1.5 - 2 */}
            <div style={{
              padding: '16px 20px',
              borderRadius: '10px',
              background: isDarkTheme ? 'rgba(15, 23, 42, 0.6)' : 'rgba(241, 245, 249, 0.8)',
              border: isDarkTheme ? '1px solid rgba(0, 240, 255, 0.2)' : '1px solid rgba(2, 132, 199, 0.2)',
              marginBottom: '24px',
              textAlign: 'left'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                <span style={{ fontWeight: 'bold', fontSize: '1.25rem' }}>{t.settingsScale}</span>
                <span 
                  className="group relative inline-flex items-center justify-center cursor-help shrink-0"
                  style={{
                    width: '18px',
                    height: '18px',
                    borderRadius: '50%',
                    border: '1px solid var(--cyan)',
                    color: 'var(--cyan)',
                    fontSize: '11px',
                    fontFamily: 'monospace',
                    fontWeight: 'bold',
                    lineHeight: 1
                  }}
                >
                  i
                  <span 
                    className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-full mb-2 hidden group-hover:block z-50 whitespace-nowrap rounded-lg shadow-xl"
                    style={{
                      fontSize: '1.1rem',
                      padding: '6px 12px',
                      backgroundColor: isDarkTheme ? '#0f172a' : '#ffffff',
                      color: isDarkTheme ? '#f1f5f9' : '#0f172a',
                      border: isDarkTheme ? '1px solid #334155' : '1px solid #cbd5e1',
                      boxShadow: '0 8px 20px rgba(0,0,0,0.4)',
                    }}
                  >
                    {t.settingsScaleHint}
                  </span>
                </span>
              </div>

              {/* Горизонтальный слайдер */}
              <input 
                type="range"
                min="1"
                max="2"
                step="0.5"
                value={fontScale}
                onChange={(e) => setFontScale(parseFloat(e.target.value))}
                style={{
                  width: '100%',
                  accentColor: 'var(--cyan)',
                  cursor: 'pointer',
                  margin: '4px 0 6px 0'
                }}
              />

              {/* Деления под ползунком: только цифры 1, 1.5, 2 */}
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '0.85rem',
                color: 'var(--text-muted)',
                fontWeight: 700,
                fontFamily: 'monospace',
                padding: '0 2px'
              }}>
                <span 
                  onClick={() => setFontScale(1)}
                  style={{ cursor: 'pointer', color: fontScale === 1 ? 'var(--cyan)' : 'inherit' }}
                >
                  1
                </span>
                <span 
                  onClick={() => setFontScale(1.5)}
                  style={{ cursor: 'pointer', color: fontScale === 1.5 ? 'var(--cyan)' : 'inherit' }}
                >
                  1.5
                </span>
                <span 
                  onClick={() => setFontScale(2)}
                  style={{ cursor: 'pointer', color: fontScale === 2 ? 'var(--cyan)' : 'inherit' }}
                >
                  2
                </span>
              </div>
            </div>

            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '12px'
            }}>
              <button 
                onClick={resetSettings}
                style={{
                  width: '100%',
                  padding: '11px 18px',
                  borderRadius: '8px',
                  border: '1px dashed rgba(239, 68, 68, 0.5)',
                  background: isDarkTheme ? 'rgba(239, 68, 68, 0.08)' : 'rgba(254, 226, 226, 0.6)',
                  color: isDarkTheme ? '#fca5a5' : '#b91c1c',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  letterSpacing: '1px',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  textTransform: 'uppercase'
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = isDarkTheme ? 'rgba(239, 68, 68, 0.18)' : 'rgba(254, 202, 202, 0.8)'
                  e.currentTarget.style.borderColor = '#ef4444'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = isDarkTheme ? 'rgba(239, 68, 68, 0.08)' : 'rgba(252, 165, 165, 0.4)'
                  e.currentTarget.style.borderColor = 'rgba(239, 68, 68, 0.5)'
                }}
              >
                {t.settingsReset}
              </button>

              <button 
                className="btn-secondary" 
                onClick={() => setCurrentScreen('menu')}
                style={{ width: '100%', fontSize: '1.2rem', padding: '12px 20px', fontWeight: 600 }}
              >
                {t.settingsBackToMenu}
              </button>
            </div>
          </div>
        </div>
      )}

      {currentScreen === 'vab' && (
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          height: '100%',
          gap: '20px'
        }}>
          <div className="panel" style={{ padding: '30px 40px', textAlign: 'center' }}>
            <h2 style={{ color: 'var(--cyan)', marginBottom: '10px' }}>
              🛠️ {language === 'ru' ? 'Конструктор ракет (VAB)' : 'Vehicle Assembly Building (VAB)'}
            </h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>
              {language === 'ru'
                ? 'Раздел находится в разработке (следующие шаги).'
                : 'Subsystem under development for future mission design milestones.'}
            </p>
            <button 
              className="btn-primary" 
              onClick={() => setCurrentScreen('menu')}
              style={{ minWidth: '180px' }}
            >
              {t.settingsBackToMenu}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
