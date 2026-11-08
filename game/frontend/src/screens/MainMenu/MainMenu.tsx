interface MainMenuProps {
  onOpenTelemetry: () => void
}

export default function MainMenu({ onOpenTelemetry }: MainMenuProps) {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '80vh',
      padding: '20px',
      position: 'relative'
    }}>
      {/* Decorative Orbit Rings Background */}
      <div style={{
        position: 'absolute',
        width: '540px',
        height: '540px',
        borderRadius: '50%',
        border: '1px dashed rgba(0, 240, 255, 0.12)',
        pointerEvents: 'none',
        animation: 'spin 120s linear infinite'
      }} />
      <div style={{
        position: 'absolute',
        width: '380px',
        height: '380px',
        borderRadius: '50%',
        border: '1px solid rgba(245, 158, 11, 0.08)',
        pointerEvents: 'none'
      }} />

      {/* Main Menu Box */}
      <div className="panel" style={{
        width: '100%',
        maxWidth: '440px',
        textAlign: 'center',
        padding: '36px 32px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '24px',
        boxShadow: '0 12px 40px rgba(0, 0, 0, 0.6), 0 0 30px rgba(0, 240, 255, 0.15)'
      }}>
        {/* Emblem */}
        <div style={{
          width: '72px',
          height: '72px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, rgba(0, 240, 255, 0.2), rgba(0, 168, 255, 0.05))',
          border: '1px solid var(--cyan)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '2rem',
          boxShadow: '0 0 24px var(--cyan-glow)'
        }}>
          🛰️
        </div>

        {/* Title */}
        <div>
          <h1 style={{
            fontSize: '1.6rem',
            fontWeight: 700,
            letterSpacing: '2px',
            textTransform: 'uppercase',
            color: 'var(--text-main)',
            lineHeight: 1.2
          }}>
            Space Mission
          </h1>
          <div style={{
            fontSize: '1.1rem',
            fontWeight: 600,
            letterSpacing: '3px',
            color: 'var(--cyan)',
            marginTop: '2px',
            textTransform: 'uppercase'
          }}>
            Design Game
          </div>
          <p style={{
            fontSize: '0.78rem',
            color: 'var(--text-muted)',
            marginTop: '8px',
            letterSpacing: '1px',
            textTransform: 'uppercase'
          }}>
            Центр управления космическими полетами
          </p>
        </div>

        {/* Menu Buttons Group */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '14px',
          width: '100%',
          marginTop: '8px'
        }}>
          {/* 1. New Game (Disabled) */}
          <button
            className="btn btn-secondary"
            disabled
            style={{
              width: '100%',
              padding: '14px',
              fontSize: '0.95rem',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              opacity: 0.45,
              cursor: 'not-allowed'
            }}
          >
            <span>🚀 Новая</span>
            <span className="badge" style={{ fontSize: '0.65rem', background: 'rgba(255,255,255,0.06)' }}>
              Скоро
            </span>
          </button>

          {/* 2. Telemetry Panel (Active) */}
          <button
            className="btn btn-primary"
            onClick={onOpenTelemetry}
            style={{
              width: '100%',
              padding: '14px',
              fontSize: '0.95rem',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}
          >
            <span>📡 Панель телеметрии</span>
            <span style={{ fontSize: '1rem' }}>➔</span>
          </button>

          {/* 3. Exit (Disabled) */}
          <button
            className="btn btn-secondary"
            disabled
            style={{
              width: '100%',
              padding: '14px',
              fontSize: '0.95rem',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              opacity: 0.45,
              cursor: 'not-allowed'
            }}
          >
            <span>🚪 Выход</span>
            <span className="badge" style={{ fontSize: '0.65rem', background: 'rgba(255,255,255,0.06)' }}>
              Недоступно
            </span>
          </button>
        </div>

        {/* Footer info */}
        <div style={{
          borderTop: '1px solid rgba(255, 255, 255, 0.08)',
          width: '100%',
          paddingTop: '14px',
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: '0.72rem',
          color: 'var(--text-muted)',
          fontFamily: 'var(--font-mono)'
        }}>
          <span>СТАТУС: ГОТОВ</span>
          <span>ITCH.IO EDITION</span>
        </div>
      </div>
    </div>
  )
}
