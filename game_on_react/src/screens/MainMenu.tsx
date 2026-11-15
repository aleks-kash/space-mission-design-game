import { Language, translations } from './command_center/i18n';

interface MainMenuProps {
  onStartMission: () => void;
  onOpenSettings: () => void;
  language?: Language;
}

export default function MainMenu({
  onStartMission,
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
          gap: '12px',
          width: '100%',
          marginTop: '6px'
        }}>
          {/* New Game (Singleplayer) */}
          <button 
            className="btn-primary"
            onClick={onStartMission}
          >
            {t.menuStartCommandCenter}
          </button>

          {/* Cooperative Mode (Disabled, Coming Soon) */}
          <button 
            disabled
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              padding: '12px 18px',
              borderRadius: '8px',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              background: 'rgba(15, 23, 42, 0.45)',
              color: 'var(--text-muted, #64748b)',
              fontSize: '0.85rem',
              fontWeight: 600,
              letterSpacing: '0.5px',
              cursor: 'not-allowed',
              opacity: 0.65,
              position: 'relative',
              userSelect: 'none',
            }}
          >
            <span>{t.menuCoop}</span>
            <span style={{
              fontSize: '0.65rem',
              fontWeight: 800,
              padding: '2px 6px',
              borderRadius: '4px',
              background: 'rgba(234, 179, 8, 0.15)',
              color: '#facc15',
              border: '1px solid rgba(234, 179, 8, 0.3)',
              letterSpacing: '1px',
              textTransform: 'uppercase'
            }}>
              [{t.menuComingSoonBadge}]
            </span>
          </button>

          {/* Load Game (Disabled, Coming Soon) */}
          <button 
            disabled
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              padding: '12px 18px',
              borderRadius: '8px',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              background: 'rgba(15, 23, 42, 0.45)',
              color: 'var(--text-muted, #64748b)',
              fontSize: '0.85rem',
              fontWeight: 600,
              letterSpacing: '0.5px',
              cursor: 'not-allowed',
              opacity: 0.65,
              position: 'relative',
              userSelect: 'none',
            }}
          >
            <span>{t.menuLoadGame}</span>
            <span style={{
              fontSize: '0.65rem',
              fontWeight: 800,
              padding: '2px 6px',
              borderRadius: '4px',
              background: 'rgba(234, 179, 8, 0.15)',
              color: '#facc15',
              border: '1px solid rgba(234, 179, 8, 0.3)',
              letterSpacing: '1px',
              textTransform: 'uppercase'
            }}>
              [{t.menuComingSoonBadge}]
            </span>
          </button>

          {/* Settings */}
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

