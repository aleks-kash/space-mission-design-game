import { useState } from 'react'
import MainMenu from './screens/MainMenu/MainMenu'
import TelemetryDashboard from './screens/TelemetryDashboard/TelemetryDashboard'

export default function App() {
  const [s_current_screen, set_s_current_screen] = useState<'main_menu' | 'telemetry'>('main_menu')

  return (
    <div className="app-container">
      {s_current_screen === 'main_menu' && (
        <MainMenu onOpenTelemetry={() => set_s_current_screen('telemetry')} />
      )}

      {s_current_screen === 'telemetry' && (
        <TelemetryDashboard onBackToMenu={() => set_s_current_screen('main_menu')} />
      )}
    </div>
  )
}
