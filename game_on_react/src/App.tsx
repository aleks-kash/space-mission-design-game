import { useState, useEffect } from 'react'
import MainMenu from './screens/MainMenu'
import CommandCenterScreen from './screens/command_center/CommandCenterScreen'

type ScreenState = 'menu' | 'mission' | 'vab' | 'settings'

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenState>('menu')
  const [isDarkTheme, setIsDarkTheme] = useState<boolean>(true)

  const toggleTheme = () => setIsDarkTheme(prev => !prev)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', isDarkTheme ? 'dark' : 'light')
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
            <button 
              className="btn-secondary" 
              onClick={() => setCurrentScreen('menu')}
              style={{ width: '100%' }}
            >
              ← В Главное Меню
            </button>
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

