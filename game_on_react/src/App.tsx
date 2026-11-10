import { useState, useEffect } from 'react'
import MainMenu from './screens/MainMenu'
import CommandCenterScreen from './screens/command_center/CommandCenterScreen'

type ScreenState = 'menu' | 'mission' | 'vab' | 'settings'

const THEME_STORAGE_KEY = 'aurora7_theme'

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenState>('menu')
  const [isDarkTheme, setIsDarkTheme] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY)
      return saved !== null ? saved === 'dark' : true
    } catch {
      return true
    }
  })

  const toggleTheme = () => setIsDarkTheme(prev => !prev)

  const resetSettings = () => {
    try {
      localStorage.removeItem(THEME_STORAGE_KEY)
    } catch {
      // ignore
    }
    setIsDarkTheme(true) // По умолчанию тёмная тема
  }

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', isDarkTheme ? 'dark' : 'light')
    try {
      localStorage.setItem(THEME_STORAGE_KEY, isDarkTheme ? 'dark' : 'light')
    } catch {
      // ignore
    }
  }, [isDarkTheme])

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
        />
      )}

      {currentScreen === 'mission' && (
        <CommandCenterScreen 
          onBackToMenu={() => setCurrentScreen('menu')}
          isDarkTheme={isDarkTheme}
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
          <div className="panel" style={{ padding: '36px 44px', textAlign: 'center', maxWidth: '440px', width: '100%' }}>
            <h2 style={{ color: 'var(--cyan)', marginBottom: '14px', fontSize: '1.4rem' }}>
              ⚙️ Настройки Системы
            </h2>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '14px 18px',
              borderRadius: '10px',
              background: isDarkTheme ? 'rgba(15, 23, 42, 0.6)' : 'rgba(241, 245, 249, 0.8)',
              border: isDarkTheme ? '1px solid rgba(0, 240, 255, 0.2)' : '1px solid rgba(2, 132, 199, 0.2)',
              marginBottom: '24px'
            }}>
              <div style={{ textAlign: 'left' }}>
                <div style={{ fontWeight: 'bold', fontSize: '0.95rem' }}>Тема оформления</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Вся система и командный центр</div>
              </div>
              <button
                className="btn-primary"
                onClick={toggleTheme}
                style={{ width: 'auto', padding: '8px 16px', fontSize: '0.8rem' }}
              >
                {isDarkTheme ? '🌙 ТЁМНАЯ' : '☀️ СВЕТЛАЯ'}
              </button>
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
                🔄 Сбросить настройки по умолчанию
              </button>

              <button 
                className="btn-secondary" 
                onClick={() => setCurrentScreen('menu')}
                style={{ width: '100%' }}
              >
                ← В Главное Меню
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
              🛠️ Конструктор ракеты (VAB)
            </h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>
              Раздел находится в разработке (следующие шаги).
            </p>
            <button 
              className="btn-primary" 
              onClick={() => setCurrentScreen('menu')}
              style={{ minWidth: '180px' }}
            >
              ← В Главное Меню
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

