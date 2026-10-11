import { useState, useEffect, useRef } from 'react'

interface StageConfig {
  name: string
  dry_mass: number
  fuel_mass: number
  isp: number
  thrust: number
}

interface Mission {
  id: string
  title: string
  category: string
  target_altitude_km: number
  required_deltav_ms: number
  payload_mass_kg: number
  description: string
  reward_credits: number
}

interface TelemetryPoint {
  time: number
  altitude_km: number
  downrange_km: number
  velocity_ms: number
  vertical_speed_ms: number
  horizontal_speed_ms: number
  q_kpa: number
  pitch_deg: number
  stage: number
  mass_t: number
}

interface RagMatch {
  relevance: number
  source: string
  line: number
  header: string
  category: string
  content: string
}

export default function App() {
  const [activeTab, setActiveTab] = useState<'flight' | 'staging' | 'transfer' | 'knowledge'>('flight')
  const [isBackendOnline, setIsBackendOnline] = useState<boolean>(false)

  // Mission Selection
  const [missions] = useState<Mission[]>([
    {
      id: "leo-insertion",
      title: "Low Earth Orbit (LEO) Insertion",
      category: "Tier 1: Qualification",
      target_altitude_km: 200,
      required_deltav_ms: 9400,
      payload_mass_kg: 2500,
      description: "Ascend through atmosphere and circularize into 200 km parking orbit.",
      reward_credits: 100000
    },
    {
      id: "gto-comms",
      title: "Geostationary Transfer Insertion",
      category: "Tier 2: Cislunar",
      target_altitude_km: 35786,
      required_deltav_ms: 11800,
      payload_mass_kg: 4200,
      description: "Inject communications satellite into elliptical geostationary transfer orbit.",
      reward_credits: 250000
    },
    {
      id: "lunar-transfer",
      title: "Trans-Lunar Injection (TLI)",
      category: "Tier 3: Lunar",
      target_altitude_km: 384400,
      required_deltav_ms: 12600,
      payload_mass_kg: 1800,
      description: "Escape burn from LEO parking orbit toward Lunar encounter.",
      reward_credits: 600000
    }
  ])
  const [selectedMission, setSelectedMission] = useState<Mission>(missions[0])

  // Vehicle Staging
  const [payloadMass, setPayloadMass] = useState<number>(2500)
  const [stages, setStages] = useState<StageConfig[]>([
    { name: "Stage 1 (Kerolox Booster)", dry_mass: 25000, fuel_mass: 420000, isp: 312, thrust: 7800000 },
    { name: "Stage 2 (Vacuum Methalox)", dry_mass: 4200, fuel_mass: 92000, isp: 375, thrust: 980000 }
  ])

  // Flight Simulation
  const [isLaunching, setIsLaunching] = useState<boolean>(false)
  const [currentTelemetry, setCurrentTelemetry] = useState<TelemetryPoint | null>(null)
  const [flightStatus, setFlightStatus] = useState<'READY' | 'FLIGHT_ACTIVE' | 'ORBIT_ACHIEVED' | 'SUBORBITAL_FAILURE'>('READY')


  // Transfer Calculator
  const [transferR1, setTransferR1] = useState<number>(6571)
  const [transferR2, setTransferR2] = useState<number>(42164)
  const [transferResult, setTransferResult] = useState<any>(null)

  // Knowledge RAG
  const [searchQuery, setSearchQuery] = useState<string>("Hydrolox specific impulse upper stage")
  const [ragMatches, setRagMatches] = useState<RagMatch[]>([])
  const [isSearching, setIsSearching] = useState<boolean>(false)

  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  // 1. Initial Health Check
  useEffect(() => {
    fetch('/api/status/')
      .then(res => res.json())
      .then(() => setIsBackendOnline(true))
      .catch(() => setIsBackendOnline(false))
  }, [])

  // 2. Client-side fallback physics calculations for itch.io standalone mode
  const calculateDeltaVOffline = () => {
    const G0 = 9.80665
    let cumulative = payloadMass
    let totalDv = 0
    const processed = []

    for (let i = stages.length - 1; i >= 0; i--) {
      const s = stages[i]
      const finalMass = s.dry_mass + cumulative
      const initialMass = finalMass + s.fuel_mass
      const dv = s.isp * G0 * Math.log(initialMass / finalMass)
      const burnTime = s.thrust > 0 ? (s.fuel_mass / (s.thrust / (s.isp * G0))) : 0
      const initialTwr = s.thrust / (initialMass * G0)

      processed.unshift({
        name: s.name,
        dv: Math.round(dv),
        burnTime: Math.round(burnTime),
        twr: initialTwr.toFixed(2),
        initialMass: Math.round(initialMass),
        finalMass: Math.round(finalMass)
      })
      totalDv += dv
      cumulative = initialMass
    }

    return { totalDv: Math.round(totalDv), liftoffMass: Math.round(cumulative), stages: processed }
  }

  const stageCalculations = calculateDeltaVOffline()

  // 3. Launch Simulation
  const handleLaunch = async () => {
    setIsLaunching(true)
    setFlightStatus('FLIGHT_ACTIVE')
    setCurrentTelemetry(null)

    let simData: TelemetryPoint[] = []


    if (isBackendOnline) {
      try {
        const res = await fetch('/api/simulate-ascent/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            payload_mass: payloadMass,
            target_orbit_km: selectedMission.target_altitude_km,
            stages: stages
          })
        })
        const data = await res.json()
        simData = data.telemetry || []
      } catch {
        simData = generateOfflineTelemetry()
      }
    } else {
      simData = generateOfflineTelemetry()
    }

    // Playback telemetry animation
    let idx = 0
    const interval = setInterval(() => {
      if (idx < simData.length) {
        const pt = simData[idx]
        setCurrentTelemetry(pt)
        idx++
      } else {
        clearInterval(interval)
        setIsLaunching(false)
        const last = simData[simData.length - 1]
        if (last && last.altitude_km >= selectedMission.target_altitude_km * 0.9 && last.velocity_ms >= 7500) {
          setFlightStatus('ORBIT_ACHIEVED')
        } else {
          setFlightStatus('SUBORBITAL_FAILURE')
        }
      }
    }, 80)
  }

  const generateOfflineTelemetry = (): TelemetryPoint[] => {
    const points: TelemetryPoint[] = []
    let t = 0
    let alt = 0
    let downrange = 0
    let vel = 0
    const maxTime = 300

    while (t <= maxTime) {
      alt = Math.min(selectedMission.target_altitude_km, Math.pow(t / 20, 2.2) * 5)
      downrange = Math.pow(t / 15, 2.4) * 8
      vel = Math.min(7800, t * 26)
      const q = t < 80 ? Math.sin((t / 80) * Math.PI) * 35 : Math.max(0, 35 - (t - 80) * 0.8)

      points.push({
        time: t,
        altitude_km: Math.round(alt * 10) / 10,
        downrange_km: Math.round(downrange * 10) / 10,
        velocity_ms: Math.round(vel),
        vertical_speed_ms: Math.round(vel * (1 - t / 300)),
        horizontal_speed_ms: Math.round(vel * (t / 300)),
        q_kpa: Math.round(q * 10) / 10,
        pitch_deg: Math.max(0, Math.round(90 - (t / 250) * 90)),
        stage: t < 150 ? 1 : 2,
        mass_t: Math.max(15, Math.round(450 - t * 1.3))
      })
      t += 5
    }
    return points
  }

  // 4. Draw Orbit Simulation Canvas
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    ctx.clearRect(0, 0, canvas.width, canvas.height)
    const cx = canvas.width / 2
    const cy = canvas.height / 2

    // Background Stars Grid
    ctx.strokeStyle = 'rgba(0, 240, 255, 0.05)'
    ctx.lineWidth = 1
    for (let x = 0; x < canvas.width; x += 40) {
      ctx.beginPath()
      ctx.moveTo(x, 0)
      ctx.lineTo(x, canvas.height)
      ctx.stroke()
    }
    for (let y = 0; y < canvas.height; y += 40) {
      ctx.beginPath()
      ctx.moveTo(0, y)
      ctx.lineTo(canvas.width, y)
      ctx.stroke()
    }

    // Earth
    const earthRadius = 60
    const grad = ctx.createRadialGradient(cx, cy, 10, cx, cy, earthRadius)
    grad.addColorStop(0, '#1e3a8a')
    grad.addColorStop(0.8, '#0284c7')
    grad.addColorStop(1, '#38bdf8')

    ctx.fillStyle = grad
    ctx.beginPath()
    ctx.arc(cx, cy, earthRadius, 0, Math.PI * 2)
    ctx.fill()
    ctx.strokeStyle = '#00f0ff'
    ctx.lineWidth = 1.5
    ctx.stroke()

    // Atmosphere Glow
    ctx.beginPath()
    ctx.arc(cx, cy, earthRadius + 12, 0, Math.PI * 2)
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.25)'
    ctx.lineWidth = 4
    ctx.stroke()

    // Target Orbit Ring
    const orbitScale = Math.min(180, earthRadius + (selectedMission.target_altitude_km / 200) * 35)
    ctx.beginPath()
    ctx.arc(cx, cy, orbitScale, 0, Math.PI * 2)
    ctx.setLineDash([6, 6])
    ctx.strokeStyle = 'rgba(245, 158, 11, 0.5)'
    ctx.lineWidth = 1.5
    ctx.stroke()
    ctx.setLineDash([])

    // Label Target Orbit
    ctx.fillStyle = '#f59e0b'
    ctx.font = '10px JetBrains Mono'
    ctx.fillText(`TARGET: ${selectedMission.title} (${selectedMission.target_altitude_km} km)`, cx - 110, cy - orbitScale - 8)

    // Current Spacecraft Trajectory
    if (currentTelemetry) {
      const progress = Math.min(1, currentTelemetry.altitude_km / selectedMission.target_altitude_km)
      const currentR = earthRadius + progress * (orbitScale - earthRadius)
      const angle = -Math.PI / 2 + (currentTelemetry.downrange_km / 1200) * Math.PI

      const sx = cx + currentR * Math.cos(angle)
      const sy = cy + currentR * Math.sin(angle)

      // Trajectory Tail
      ctx.strokeStyle = '#00f0ff'
      ctx.lineWidth = 2.5
      ctx.beginPath()
      ctx.arc(cx, cy, currentR, -Math.PI / 2, angle, false)
      ctx.stroke()

      // Craft Marker
      ctx.fillStyle = '#00f0ff'
      ctx.shadowColor = '#00f0ff'
      ctx.shadowBlur = 12
      ctx.beginPath()
      ctx.arc(sx, sy, 5, 0, Math.PI * 2)
      ctx.fill()
      ctx.shadowBlur = 0
    }
  }, [selectedMission, currentTelemetry])

  // 5. Hohmann Transfer Calculator
  const handleCalculateTransfer = () => {
    const mu = 3.986004418e14
    const r1 = transferR1 * 1000
    const r2 = transferR2 * 1000
    const v1 = Math.sqrt(mu / r1)
    const v2 = Math.sqrt(mu / r2)
    const a = (r1 + r2) / 2
    const v1t = Math.sqrt(mu * (2 / r1 - 1 / a))
    const v2t = Math.sqrt(mu * (2 / r2 - 1 / a))
    const dv1 = Math.abs(v1t - v1)
    const dv2 = Math.abs(v2 - v2t)
    const timeS = Math.PI * Math.sqrt(Math.pow(a, 3) / mu)

    setTransferResult({
      dv1: Math.round(dv1),
      dv2: Math.round(dv2),
      totalDv: Math.round(dv1 + dv2),
      timeHours: (timeS / 3600).toFixed(2)
    })
  }

  // 6. ChromaDB Knowledge Search
  const handleSearchKnowledge = async () => {
    if (!searchQuery.trim()) return
    setIsSearching(true)

    if (isBackendOnline) {
      try {
        const res = await fetch('/api/rag-search/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ query: searchQuery, n_results: 4 })
        })
        const data = await res.json()
        setRagMatches(data.matches || [])
      } catch {
        setRagMatches(getMockKnowledge(searchQuery))
      }
    } else {
      setRagMatches(getMockKnowledge(searchQuery))
    }
    setIsSearching(false)
  }

  const getMockKnowledge = (_q: string): RagMatch[] => {
    return [
      {
        relevance: 94.2,
        source: "mission_command_center/wiki/systems/propulsion_systems.md",
        line: 32,
        header: "2.3 Hydrolox (LH2 / LOX)",
        category: "WIKI",
        content: "Liquid Hydrogen + Liquid Oxygen achieves extreme vacuum Isp (440 - 455 s). Highly optimal for upper stages and deep space orbital transfers, but requires bulky cryogenic insulation."
      },
      {
        relevance: 88.5,
        source: "mission_command_center/wiki/mechanics/delta_v_and_staging.md",
        line: 14,
        header: "2. The Tsiolkovsky Equation",
        category: "WIKI",
        content: "Delta-V = Isp * g0 * ln(m0 / mf). Because mass ratios grow exponentially with delta-v, staging discards structural dead mass to reset mass ratio for subsequent stages."
      }
    ]
  }

  return (
    <div style={{ maxWidth: '1440px', margin: '0 auto', padding: '24px' }}>
      {/* Top Header */}
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }} className="panel">
        <div>
          <h1 style={{ fontSize: '1.4rem', fontWeight: 700, letterSpacing: '1px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span>🛰️</span> SPACE MISSION DESIGN GAME
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem', marginTop: '4px' }}>
            Mission Command Center & Astrodynamics Trajectory Director
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span className={`badge ${isBackendOnline ? 'badge-green' : 'badge-amber'}`}>
            {isBackendOnline ? '● BACKEND ONLINE (DJANGO)' : '● STANDALONE MODE (ITCH.IO HTML5)'}
          </span>
          <span className="badge badge-cyan">
            SYS: KEPLERIAN-V1
          </span>
        </div>
      </header>

      {/* Navigation Bar */}
      <nav style={{ display: 'flex', gap: '8px', marginBottom: '24px' }}>
        <button
          className={`btn ${activeTab === 'flight' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setActiveTab('flight')}
        >
          🚀 Flight Operations & HUD
        </button>
        <button
          className={`btn ${activeTab === 'staging' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setActiveTab('staging')}
        >
          📐 Vehicle Staging Designer
        </button>
        <button
          className={`btn ${activeTab === 'transfer' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setActiveTab('transfer')}
        >
          🪐 Hohmann Transfer Planner
        </button>
        <button
          className={`btn ${activeTab === 'knowledge' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setActiveTab('knowledge')}
        >
          🧠 ChromaDB Knowledge Archive
        </button>
      </nav>

      {/* Main Tab Views */}
      {activeTab === 'flight' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '24px' }}>
          {/* Orbital Canvas Column */}
          <div className="panel">
            <div className="panel-header">
              <span className="panel-title">🪐 Orbital Trajectory Display</span>
              <span className="badge badge-cyan">{selectedMission.title}</span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', background: '#040711', borderRadius: '8px', padding: '10px' }}>
              <canvas ref={canvasRef} width={560} height={420} style={{ width: '100%', height: 'auto', maxHeight: '420px' }} />
            </div>

            {/* Launch Action */}
            <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>VEHICLE DELTA-V BUDGET</div>
                <div style={{ fontSize: '1.3rem', fontFamily: 'var(--font-mono)', fontWeight: 700, color: stageCalculations.totalDv >= selectedMission.required_deltav_ms ? 'var(--green)' : 'var(--amber)' }}>
                  {stageCalculations.totalDv.toLocaleString()} m/s
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginLeft: '8px' }}>
                    (Req: {selectedMission.required_deltav_ms.toLocaleString()} m/s)
                  </span>
                </div>
              </div>

              <button
                className="btn btn-launch"
                onClick={handleLaunch}
                disabled={isLaunching}
              >
                {isLaunching ? 'COMMENCING FLIGHT...' : 'IGNITE LAUNCH SEQUENCE'}
              </button>
            </div>
          </div>

          {/* Telemetry Readouts Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {/* Status Banner */}
            <div className="panel">
              <div className="panel-header">
                <span className="panel-title">📡 Real-Time Telemetry</span>
                <span className={`badge ${
                  flightStatus === 'READY' ? 'badge-cyan' :
                  flightStatus === 'FLIGHT_ACTIVE' ? 'badge-amber' :
                  flightStatus === 'ORBIT_ACHIEVED' ? 'badge-green' : 'badge-red'
                }`}>
                  {flightStatus}
                </span>
              </div>

              <div className="telemetry-grid">
                <div className="telemetry-item">
                  <div className="telemetry-label">MET (Time)</div>
                  <div className="telemetry-value">T+ {currentTelemetry ? currentTelemetry.time : 0}s</div>
                </div>
                <div className="telemetry-item">
                  <div className="telemetry-label">Altitude</div>
                  <div className="telemetry-value">{currentTelemetry ? currentTelemetry.altitude_km : 0} km</div>
                </div>
                <div className="telemetry-item">
                  <div className="telemetry-label">Velocity</div>
                  <div className="telemetry-value">{currentTelemetry ? currentTelemetry.velocity_ms : 0} m/s</div>
                </div>
                <div className="telemetry-item">
                  <div className="telemetry-label">Max Q</div>
                  <div className="telemetry-value">{currentTelemetry ? currentTelemetry.q_kpa : 0} kPa</div>
                </div>
                <div className="telemetry-item">
                  <div className="telemetry-label">Pitch Angle</div>
                  <div className="telemetry-value">{currentTelemetry ? currentTelemetry.pitch_deg : 90}°</div>
                </div>
                <div className="telemetry-item">
                  <div className="telemetry-label">Active Stage</div>
                  <div className="telemetry-value">Stage {currentTelemetry ? currentTelemetry.stage : 1}</div>
                </div>
              </div>
            </div>

            {/* Mission Selector */}
            <div className="panel">
              <div className="panel-header">
                <span className="panel-title">🎯 Campaign Mission Profiles</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {missions.map(m => (
                  <div
                    key={m.id}
                    onClick={() => setSelectedMission(m)}
                    style={{
                      padding: '12px 16px',
                      borderRadius: '8px',
                      background: selectedMission.id === m.id ? 'rgba(0, 240, 255, 0.12)' : 'rgba(255, 255, 255, 0.03)',
                      border: `1px solid ${selectedMission.id === m.id ? 'var(--cyan)' : 'rgba(255, 255, 255, 0.08)'}`,
                      cursor: 'pointer',
                      transition: 'all 0.2s'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontWeight: 700 }}>{m.title}</span>
                      <span className="badge badge-amber">{m.target_altitude_km.toLocaleString()} KM</span>
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                      {m.description}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'staging' && (
        <div className="panel">
          <div className="panel-header">
            <span className="panel-title">📐 Vehicle Staging Architect & Tsiolkovsky Solver</span>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <span className="badge badge-cyan">PAYLOAD: {payloadMass.toLocaleString()} KG</span>
              <span className="badge badge-green">LIFTOFF MASS: {stageCalculations.liftoffMass.toLocaleString()} KG</span>
            </div>
          </div>

          <div style={{ marginBottom: '16px', background: 'rgba(0,0,0,0.3)', padding: '12px 16px', borderRadius: '8px', maxWidth: '320px' }}>
            <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Payload Mass (kg)</label>
            <input
              type="number"
              className="input-control"
              value={payloadMass}
              onChange={e => setPayloadMass(Number(e.target.value))}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px', marginTop: '16px' }}>
            {stages.map((stage, idx) => (
              <div key={idx} style={{ background: 'rgba(0, 0, 0, 0.4)', padding: '16px', borderRadius: '8px', border: '1px solid rgba(255, 255, 255, 0.1)' }}>
                <h3 style={{ color: 'var(--cyan)', marginBottom: '12px' }}>Stage {idx + 1}: {stage.name}</h3>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <div>
                    <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Dry Mass (kg)</label>
                    <input
                      type="number"
                      className="input-control"
                      value={stage.dry_mass}
                      onChange={e => {
                        const updated = [...stages]
                        updated[idx].dry_mass = Number(e.target.value)
                        setStages(updated)
                      }}
                    />
                  </div>

                  <div>
                    <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Propellant Mass (kg)</label>
                    <input
                      type="number"
                      className="input-control"
                      value={stage.fuel_mass}
                      onChange={e => {
                        const updated = [...stages]
                        updated[idx].fuel_mass = Number(e.target.value)
                        setStages(updated)
                      }}
                    />
                  </div>

                  <div>
                    <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Specific Impulse (Isp, seconds)</label>
                    <input
                      type="number"
                      className="input-control"
                      value={stage.isp}
                      onChange={e => {
                        const updated = [...stages]
                        updated[idx].isp = Number(e.target.value)
                        setStages(updated)
                      }}
                    />
                  </div>

                  <div>
                    <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Thrust (Newtons)</label>
                    <input
                      type="number"
                      className="input-control"
                      value={stage.thrust}
                      onChange={e => {
                        const updated = [...stages]
                        updated[idx].thrust = Number(e.target.value)
                        setStages(updated)
                      }}
                    />
                  </div>
                </div>

                <div style={{ marginTop: '14px', paddingTop: '10px', borderTop: '1px solid rgba(255, 255, 255, 0.08)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                    <span>Stage Delta-V:</span>
                    <strong style={{ color: 'var(--cyan)' }}>{stageCalculations.stages[idx]?.dv.toLocaleString()} m/s</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginTop: '4px' }}>
                    <span>Initial TWR:</span>
                    <strong>{stageCalculations.stages[idx]?.twr}</strong>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'transfer' && (
        <div className="panel">
          <div className="panel-header">
            <span className="panel-title">🪐 Hohmann Astrodynamics Transfer Solver</span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Departure Orbit Radius (r1, km)</label>
                <input
                  type="number"
                  className="input-control"
                  value={transferR1}
                  onChange={e => setTransferR1(Number(e.target.value))}
                />
              </div>

              <div>
                <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Destination Orbit Radius (r2, km)</label>
                <input
                  type="number"
                  className="input-control"
                  value={transferR2}
                  onChange={e => setTransferR2(Number(e.target.value))}
                />
              </div>

              <button className="btn btn-primary" onClick={handleCalculateTransfer}>
                COMPUTE TRANSFER BURN
              </button>
            </div>

            {transferResult && (
              <div style={{ background: 'rgba(0, 0, 0, 0.4)', padding: '16px', borderRadius: '8px' }}>
                <h3 style={{ color: 'var(--amber)', marginBottom: '12px' }}>Maneuver Delta-V Requirements</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontFamily: 'var(--font-mono)' }}>
                  <div>Δv1 (Departure Burn): <strong>{transferResult.dv1} m/s</strong></div>
                  <div>Δv2 (Circularize Burn): <strong>{transferResult.dv2} m/s</strong></div>
                  <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.1)', paddingTop: '8px', color: 'var(--cyan)' }}>
                    Total Δv: <strong>{transferResult.totalDv} m/s</strong>
                  </div>
                  <div>Transfer Duration: <strong>{transferResult.timeHours} Hours</strong></div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'knowledge' && (
        <div className="panel">
          <div className="panel-header">
            <span className="panel-title">🧠 ChromaDB Knowledge Archive & Semantic Search</span>
            <span className="badge badge-cyan">VECTOR ARCHIVE: ACTIVE</span>
          </div>

          <div style={{ display: 'flex', gap: '12px', marginTop: '16px' }}>
            <input
              type="text"
              className="input-control"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Ask an engineering or mechanics question..."
            />
            <button className="btn btn-primary" onClick={handleSearchKnowledge} disabled={isSearching}>
              {isSearching ? 'SEARCHING...' : 'SEARCH ARCHIVE'}
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '20px' }}>
            {ragMatches.map((m, idx) => (
              <div key={idx} style={{ background: 'rgba(0, 0, 0, 0.35)', padding: '16px', borderRadius: '8px', border: '1px solid rgba(0, 240, 255, 0.15)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontWeight: 700, color: 'var(--cyan)' }}>{m.header}</span>
                  <span className="badge badge-green">{m.relevance}% RELEVANCE</span>
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                  {m.source} (line {m.line})
                </div>
                <div style={{ marginTop: '10px', fontSize: '0.9rem', lineHeight: 1.5, color: '#e2e8f0' }}>
                  {m.content}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
