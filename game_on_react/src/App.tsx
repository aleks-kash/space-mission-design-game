import { useState } from 'react'
import MainMenu from './screens/MainMenu'
import CommandCenterScreen from './screens/command_center/CommandCenterScreen'

type ScreenState = 'menu' | 'mission' | 'vab' | 'settings'

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenState>('menu')

  return (
    <div style={{ width: '100vw', height: '100vh', overflow: 'hidden' }}>
      {currentScreen === 'menu' && (
        <MainMenu
          onStartMission={() => setCurrentScreen('mission')}
          onOpenVAB={() => setCurrentScreen('vab')}
          onOpenSettings={() => setCurrentScreen('settings')}
        />
      )}

      {currentScreen === 'mission' && (
        <CommandCenterScreen onBackToMenu={() => setCurrentScreen('menu')} />
      )}

      {currentScreen !== 'menu' && currentScreen !== 'mission' && (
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
              {currentScreen === 'vab' && '🛠️ Конструктор ракеты (VAB)'}
              {currentScreen === 'settings' && '⚙️ Настройки и сохранения'}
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

