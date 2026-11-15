import { Language, translations } from './command_center/i18n';

interface MainMenuProps {
  onStartMission: () => void;
  onOpenVAB: () => void;
  onOpenSettings: () => void;
  language?: Language;
}

export default function MainMenu({
  onStartMission,
  onOpenVAB,
  onOpenSettings,
  language = 'en',
}: MainMenuProps) {
  const t = translations[language];

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      padding: '20px',
      position: 'relative'
    }}>
      {/* Decorative Orbit Rings Background */}
      <div style={{
        position: 'absolute',
        width: '560px',
        height: '560px',
        borderRadius: '50%',
        border: '1px dashed rgba(0, 240, 255, 0.14)',
        pointerEvents: 'none',
        animation: 'spin 120s linear infinite'
      }} />
      <div style={{
        position: 'absolute',
        width: '400px',
        height: '400px',
        borderRadius: '50%',
        border: '1px solid rgba(245, 158, 11, 0.1)',
        pointerEvents: 'none',
        animation: 'spin 60s linear infinite reverse'
      }} />

      {/* Main Menu Box */}
      <div className="panel" style={{
        width: '100%',
        maxWidth: '460px',
        textAlign: 'center',
        padding: '38px 32px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '24px',
        zIndex: 1
      }}>
        {/* Emblem */}
        <div style={{
          width: '76px',
          height: '76px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, rgba(0, 240, 255, 0.22), rgba(0, 168, 255, 0.05))',
          border: '1px solid var(--cyan)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '2.2rem',
          boxShadow: '0 0 24px var(--cyan-glow)'
        }}>
          🛰️
        </div>

        {/* Title */}
        <div>
          <h1 style={{
            fontSize: '1.75rem',
            fontWeight: 800,
            letterSpacing: '2px',
            textTransform: 'uppercase',
            color: 'var(--text-main)',
            lineHeight: 1.2
          }}>
            Space Mission
          </h1>
          <div style={{
            fontSize: '1.15rem',
            fontWeight: 600,
            letterSpacing: '3px',
            color: 'var(--cyan)',
            marginTop: '3px',
            textTransform: 'uppercase'
          }}>
            Design Game
          </div>
          <p style={{
            fontSize: '0.8rem',
            color: 'var(--text-muted)',
            marginTop: '8px',
            letterSpacing: '1px',
            textTransform: 'uppercase'
          }}>
            {t.menuSubtitle}
          </p>
        </div>

        {/* Menu Buttons Group */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '14px',
          width: '100%',
          marginTop: '6px'
        }}>
          <button 
            className="btn-primary"
            onClick={onStartMission}
          >
            {t.menuStartCommandCenter}
          </button>

          <button 
            className="btn-secondary"
            onClick={onOpenVAB}
          >
            {t.menuOpenVAB}
          </button>

          <button 
            className="btn-secondary"
            onClick={onOpenSettings}
          >
            {t.menuOpenSettings}
          </button>
        </div>

        {/* Version info footer */}
        <div style={{
          fontSize: '0.72rem',
          color: 'var(--text-muted)',
          letterSpacing: '1px',
          marginTop: '4px'
        }}>
          {t.menuVersion}
        </div>
      </div>
    </div>
  );
}

