import { useState, useEffect, useRef } from 'react'

export interface StageConfig {
  name: string
  dry_mass: number
  fuel_mass: number
  isp: number
  thrust: number
}

export interface Mission {
  s_id: string
  text_title: string
  text_category: string
  f_target_altitude_km: number
  f_required_deltav_ms: number
  f_payload_mass_kg: number
  text_description: string
  m_reward_credits: number
}

export interface TelemetryPoint {
  f_time: number
  f_altitude_km: number
  f_downrange_km: number
  f_velocity_ms: number
  f_vertical_speed_ms: number
  f_horizontal_speed_ms: number
  f_q_kpa: number
  f_pitch_deg: number
  i_stage: number
  f_mass_t: number
}

export interface RagMatch {
  f_relevance: number
  s_source: string
  i_line: number
  text_header: string
  text_category: string
  text_content: string
}

interface TelemetryDashboardProps {
  onBackToMenu: () => void
}

export default function TelemetryDashboard({ onBackToMenu }: TelemetryDashboardProps) {
  const [s_active_tab, set_s_active_tab] = useState<'flight' | 'staging' | 'transfer' | 'knowledge'>('flight')
  const [is_backend_online, set_is_backend_online] = useState<boolean>(false)

  // Missions List
  const [a_missions] = useState<Mission[]>([
    {
      s_id: "leo-insertion",
      text_title: "Выход на низкую околоземную орбиту (НОО)",
      text_category: "Уровень 1: Квалификация",
      f_target_altitude_km: 200,
      f_required_deltav_ms: 9400,
      f_payload_mass_kg: 2500,
      text_description: "Преодолеть атмосферу Земли и совершить скругление на орбиту 200 км.",
      m_reward_credits: 100000
    },
    {
      s_id: "gto-comms",
      text_title: "Геопереходная орбита (ГПО)",
      text_category: "Уровень 2: Цислунарное пространство",
      f_target_altitude_km: 35786,
      f_required_deltav_ms: 11800,
      f_payload_mass_kg: 4200,
      text_description: "Выведение спутника связи на эллиптическую переходную траекторию.",
      m_reward_credits: 250000
    },
    {
      s_id: "lunar-transfer",
      text_title: "Транслунная инъекция (TLI)",
      text_category: "Уровень 3: Лунная экспедиция",
      f_target_altitude_km: 384400,
      f_required_deltav_ms: 12600,
      f_payload_mass_kg: 1800,
      text_description: "Разгонный импульс с опорной орбиты к точке сближения с Луной.",
      m_reward_credits: 600000
    }
  ])
  const [o_selected_mission, set_o_selected_mission] = useState<Mission>(a_missions[0])

  // Vehicle Staging
  const [f_payload_mass, set_f_payload_mass] = useState<number>(2500)
  const [a_stages, set_a_stages] = useState<StageConfig[]>([
    { name: "Ступень А (Керолокс Бустер)", dry_mass: 25000, fuel_mass: 420000, isp: 312, thrust: 7800000 },
    { name: "Ступень Б (Вакуумный Металокс)", dry_mass: 4200, fuel_mass: 92000, isp: 375, thrust: 980000 }
  ])

  // Flight Simulation
  const [is_launching, set_is_launching] = useState<boolean>(false)
  const [o_current_telemetry, set_o_current_telemetry] = useState<TelemetryPoint | null>(null)
  const [s_flight_status, set_s_flight_status] = useState<'READY' | 'FLIGHT_ACTIVE' | 'ORBIT_ACHIEVED' | 'SUBORBITAL_FAILURE'>('READY')

  // Transfer Calculator
  const [f_transfer_r_departure, set_f_transfer_r_departure] = useState<number>(6571)
  const [f_transfer_r_destination, set_f_transfer_r_destination] = useState<number>(42164)
  const [o_transfer_result, set_o_transfer_result] = useState<any>(null)

  // Knowledge RAG Search
  const [text_search_query, set_text_search_query] = useState<string>("Hydrolox specific impulse upper stage")
  const [a_rag_matches, set_a_rag_matches] = useState<RagMatch[]>([])
  const [is_searching, set_is_searching] = useState<boolean>(false)

  const o_canvas_ref = useRef<HTMLCanvasElement | null>(null)

  // 1. Initial Health Check
  useEffect(() => {
    fetch('/api/status/')
      .then(res => res.json())
      .then(() => set_is_backend_online(true))
      .catch(() => set_is_backend_online(false))
  }, [])

  // 2. Client-side fallback calculation
  const calculateDeltaVOffline = () => {
    const f_g_zero = 9.80665
    let f_cumulative_mass = f_payload_mass
    let f_total_dv = 0
    const a_processed_stages = []

    for (let i_stage_idx = a_stages.length - 1; i_stage_idx >= 0; i_stage_idx--) {
      const o_st = a_stages[i_stage_idx]
      const f_final_m = o_st.dry_mass + f_cumulative_mass
      const f_initial_m = f_final_m + o_st.fuel_mass
      const f_dv = o_st.isp * f_g_zero * Math.log(f_initial_m / f_final_m)
      const f_burn_time = o_st.thrust > 0 ? (o_st.fuel_mass / (o_st.thrust / (o_st.isp * f_g_zero))) : 0
      const f_initial_twr = o_st.thrust / (f_initial_m * f_g_zero)

      a_processed_stages.unshift({
        name: o_st.name,
        dv: Math.round(f_dv),
        burnTime: Math.round(f_burn_time),
        twr: f_initial_twr.toFixed(2),
        initialMass: Math.round(f_initial_m),
        finalMass: Math.round(f_final_m)
      })
      f_total_dv += f_dv
      f_cumulative_mass = f_initial_m
    }

    return { totalDv: Math.round(f_total_dv), liftoffMass: Math.round(f_cumulative_mass), stages: a_processed_stages }
  }

  const o_stage_calculations = calculateDeltaVOffline()

  // 3. Launch Simulation
  const handleLaunch = async () => {
    set_is_launching(true)
    set_s_flight_status('FLIGHT_ACTIVE')
    set_o_current_telemetry(null)

    let a_sim_data: TelemetryPoint[] = []

    if (is_backend_online) {
      try {
        const o_res = await fetch('/api/simulate-ascent/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            payload_mass: f_payload_mass,
            target_orbit_km: o_selected_mission.f_target_altitude_km,
            stages: a_stages
          })
        })
        const o_data = await o_res.json()
        if (o_data && o_data.telemetry) {
          a_sim_data = o_data.telemetry.map((pt: any) => ({
            f_time: pt.time,
            f_altitude_km: pt.altitude_km,
            f_downrange_km: pt.downrange_km,
            f_velocity_ms: pt.velocity_ms,
            f_vertical_speed_ms: pt.vertical_speed_ms,
            f_horizontal_speed_ms: pt.horizontal_speed_ms,
            f_q_kpa: pt.q_kpa,
            f_pitch_deg: pt.pitch_deg,
            i_stage: pt.stage,
            f_mass_t: pt.mass_t
          }))
        }
      } catch {
        a_sim_data = generateOfflineTelemetry()
      }
    } else {
      a_sim_data = generateOfflineTelemetry()
    }

    let i_playback_idx = 0
    const o_interval = setInterval(() => {
      if (i_playback_idx < a_sim_data.length) {
        const o_pt = a_sim_data[i_playback_idx]
        set_o_current_telemetry(o_pt)
        i_playback_idx++
      } else {
        clearInterval(o_interval)
        set_is_launching(false)
        const o_last_pt = a_sim_data[a_sim_data.length - 1]
        if (o_last_pt && o_last_pt.f_altitude_km >= o_selected_mission.f_target_altitude_km * 0.9 && o_last_pt.f_velocity_ms >= 7500) {
          set_s_flight_status('ORBIT_ACHIEVED')
        } else {
          set_s_flight_status('SUBORBITAL_FAILURE')
        }
      }
    }, 80)
  }

  const generateOfflineTelemetry = (): TelemetryPoint[] => {
    const a_points: TelemetryPoint[] = []
    let f_curr_time = 0
    const f_max_time = 300

    while (f_curr_time <= f_max_time) {
      const f_alt = Math.min(o_selected_mission.f_target_altitude_km, Math.pow(f_curr_time / 20, 2.2) * 5)
      const f_down = Math.pow(f_curr_time / 15, 2.4) * 8
      const f_vel = Math.min(7800, f_curr_time * 26)
      const f_q_dyn = f_curr_time < 80 ? Math.sin((f_curr_time / 80) * Math.PI) * 35 : Math.max(0, 35 - (f_curr_time - 80) * 0.8)

      a_points.push({
        f_time: f_curr_time,
        f_altitude_km: Math.round(f_alt * 10) / 10,
        f_downrange_km: Math.round(f_down * 10) / 10,
        f_velocity_ms: Math.round(f_vel),
        f_vertical_speed_ms: Math.round(f_vel * (1 - f_curr_time / 300)),
        f_horizontal_speed_ms: Math.round(f_vel * (f_curr_time / 300)),
        f_q_kpa: Math.round(f_q_dyn * 10) / 10,
        f_pitch_deg: Math.max(0, Math.round(90 - (f_curr_time / 250) * 90)),
        i_stage: f_curr_time < 150 ? 1 : 2,
        f_mass_t: Math.max(15, Math.round(450 - f_curr_time * 1.3))
      })
      f_curr_time += 5
    }
    return a_points
  }

  // 4. Draw Orbit Simulation Canvas
  useEffect(() => {
    const o_canvas = o_canvas_ref.current
    if (!o_canvas) return
    const o_ctx = o_canvas.getContext('2d')
    if (!o_ctx) return

    o_ctx.clearRect(0, 0, o_canvas.width, o_canvas.height)
    const f_center_x = o_canvas.width / 2
    const f_center_y = o_canvas.height / 2

    // Stars Grid
    o_ctx.strokeStyle = 'rgba(0, 240, 255, 0.05)'
    o_ctx.lineWidth = 1
    for (let x = 0; x < o_canvas.width; x += 40) {
      o_ctx.beginPath()
      o_ctx.moveTo(x, 0)
      o_ctx.lineTo(x, o_canvas.height)
      o_ctx.stroke()
    }
    for (let y = 0; y < o_canvas.height; y += 40) {
      o_ctx.beginPath()
      o_ctx.moveTo(0, y)
      o_ctx.lineTo(o_canvas.width, y)
      o_ctx.stroke()
    }

    // Earth Body
    const f_earth_r = 60
    const o_grad = o_ctx.createRadialGradient(f_center_x, f_center_y, 10, f_center_x, f_center_y, f_earth_r)
    o_grad.addColorStop(0, '#1e3a8a')
    o_grad.addColorStop(0.8, '#0284c7')
    o_grad.addColorStop(1, '#38bdf8')

    o_ctx.fillStyle = o_grad
    o_ctx.beginPath()
    o_ctx.arc(f_center_x, f_center_y, f_earth_r, 0, Math.PI * 2)
    o_ctx.fill()
    o_ctx.strokeStyle = '#00f0ff'
    o_ctx.lineWidth = 1.5
    o_ctx.stroke()

    // Atmosphere Ring
    o_ctx.beginPath()
    o_ctx.arc(f_center_x, f_center_y, f_earth_r + 12, 0, Math.PI * 2)
    o_ctx.strokeStyle = 'rgba(56, 189, 248, 0.25)'
    o_ctx.lineWidth = 4
    o_ctx.stroke()

    // Target Orbit Ring
    const f_orbit_scaled_r = Math.min(180, f_earth_r + (o_selected_mission.f_target_altitude_km / 200) * 35)
    o_ctx.beginPath()
    o_ctx.arc(f_center_x, f_center_y, f_orbit_scaled_r, 0, Math.PI * 2)
    o_ctx.setLineDash([6, 6])
    o_ctx.strokeStyle = 'rgba(245, 158, 11, 0.5)'
    o_ctx.lineWidth = 1.5
    o_ctx.stroke()
    o_ctx.setLineDash([])

    o_ctx.fillStyle = '#f59e0b'
    o_ctx.font = '10px JetBrains Mono'
    o_ctx.fillText(`ЦЕЛЬ: ${o_selected_mission.text_title} (${o_selected_mission.f_target_altitude_km} км)`, f_center_x - 110, f_center_y - f_orbit_scaled_r - 8)

    // Current Spacecraft Trajectory
    if (o_current_telemetry) {
      const f_progress = Math.min(1, o_current_telemetry.f_altitude_km / o_selected_mission.f_target_altitude_km)
      const f_current_r = f_earth_r + f_progress * (f_orbit_scaled_r - f_earth_r)
      const f_angle = -Math.PI / 2 + (o_current_telemetry.f_downrange_km / 1200) * Math.PI

      const f_craft_x = f_center_x + f_current_r * Math.cos(f_angle)
      const f_craft_y = f_center_y + f_current_r * Math.sin(f_angle)

      o_ctx.strokeStyle = '#00f0ff'
      o_ctx.lineWidth = 2.5
      o_ctx.beginPath()
      o_ctx.arc(f_center_x, f_center_y, f_current_r, -Math.PI / 2, f_angle, false)
      o_ctx.stroke()

      o_ctx.fillStyle = '#00f0ff'
      o_ctx.shadowColor = '#00f0ff'
      o_ctx.shadowBlur = 12
      o_ctx.beginPath()
      o_ctx.arc(f_craft_x, f_craft_y, 5, 0, Math.PI * 2)
      o_ctx.fill()
      o_ctx.shadowBlur = 0
    }
  }, [o_selected_mission, o_current_telemetry])

  // 5. Hohmann Transfer Calculator
  const handleCalculateTransfer = () => {
    const f_mu_earth = 3.986004418e14
    const f_r_dep = f_transfer_r_departure * 1000
    const f_r_dest = f_transfer_r_destination * 1000
    const f_v_circ_dep = Math.sqrt(f_mu_earth / f_r_dep)
    const f_v_circ_dest = Math.sqrt(f_mu_earth / f_r_dest)
    const f_semi_major = (f_r_dep + f_r_dest) / 2
    const f_v_trans_dep = Math.sqrt(f_mu_earth * (2 / f_r_dep - 1 / f_semi_major))
    const f_v_trans_dest = Math.sqrt(f_mu_earth * (2 / f_r_dest - 1 / f_semi_major))
    const f_dv_dep = Math.abs(f_v_trans_dep - f_v_circ_dep)
    const f_dv_arr = Math.abs(f_v_circ_dest - f_v_trans_dest)
    const f_time_sec = Math.PI * Math.sqrt(Math.pow(f_semi_major, 3) / f_mu_earth)

    set_o_transfer_result({
      f_dv_departure: Math.round(f_dv_dep),
      f_dv_arrival: Math.round(f_dv_arr),
      f_total_dv: Math.round(f_dv_dep + f_dv_arr),
      f_time_hours: (f_time_sec / 3600).toFixed(2)
    })
  }

  // 6. ChromaDB Knowledge Search
  const handleSearchKnowledge = async () => {
    if (!text_search_query.trim()) return
    set_is_searching(true)

    if (is_backend_online) {
      try {
        const o_res = await fetch('/api/rag-search/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ query: text_search_query, n_results: 4 })
        })
        const o_data = await o_res.json()
        if (o_data && o_data.matches) {
          set_a_rag_matches(o_data.matches.map((m: any) => ({
            f_relevance: m.relevance,
            s_source: m.source,
            i_line: m.line,
            text_header: m.header,
            text_category: m.category,
            text_content: m.content
          })))
        }
      } catch {
        set_a_rag_matches(getMockKnowledge(text_search_query))
      }
    } else {
      set_a_rag_matches(getMockKnowledge(text_search_query))
    }
    set_is_searching(false)
  }

  const getMockKnowledge = (_text_query: string): RagMatch[] => {
    return [
      {
        f_relevance: 94.2,
        s_source: "mission_command_center/wiki/systems/propulsion_systems.md",
        i_line: 32,
        text_header: "2.3 Hydrolox (LH2 / LOX)",
        text_category: "WIKI",
        text_content: "Жидкий водород + жидкий кислород обеспечивает экстремальный удельный импульс в вакууме (440 - 455 с). Идеально для верхних ступеней и межпланетных переходов."
      },
      {
        f_relevance: 88.5,
        s_source: "mission_command_center/wiki/mechanics/delta_v_and_staging.md",
        i_line: 14,
        text_header: "2. Уравнение Циолковского",
        text_category: "WIKI",
        text_content: "Delta-V = Isp * g0 * ln(m0 / mf). Ступени сбрасывают сухую структурную массу, чтобы обнулить экспоненциальный штраф для последующих ступеней."
      }
    ]
  }

  return (
    <div style={{ maxWidth: '1440px', margin: '0 auto', padding: '24px' }}>
      {/* Top Header */}
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }} className="panel">
        <div>
          <h1 style={{ fontSize: '1.4rem', fontWeight: 700, letterSpacing: '1px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span>🛰️</span> ПАНЕЛЬ ТЕЛЕМЕТРИИ — ЦУП
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem', marginTop: '4px' }}>
            Центр управления полётом & Астродинамический траекторный симулятор
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button className="btn btn-secondary" onClick={onBackToMenu} style={{ fontSize: '0.8rem' }}>
            ⬅ Главное меню
          </button>
          <span className={`badge ${is_backend_online ? 'badge-green' : 'badge-amber'}`}>
            {is_backend_online ? '● БЭКЕНД: DJANGO REST' : '● АВТОНОМНЫЙ: ITCH.IO HTML5'}
          </span>
          <span className="badge badge-cyan">
            СИМУЛЯТОР: V1
          </span>
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav style={{ display: 'flex', gap: '8px', marginBottom: '24px' }}>
        <button
          className={`btn ${s_active_tab === 'flight' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => set_s_active_tab('flight')}
        >
          🚀 Полетные операции & HUD
        </button>
        <button
          className={`btn ${s_active_tab === 'staging' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => set_s_active_tab('staging')}
        >
          📐 Конструктор ступеней
        </button>
        <button
          className={`btn ${s_active_tab === 'transfer' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => set_s_active_tab('transfer')}
        >
          🪐 Планировщик Гомана
        </button>
        <button
          className={`btn ${s_active_tab === 'knowledge' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => set_s_active_tab('knowledge')}
        >
          🧠 ChromaDB База знаний
        </button>
      </nav>

      {/* 1. Tab: Flight Operations */}
      {s_active_tab === 'flight' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '24px' }}>
          {/* Orbital Canvas Column */}
          <div className="panel">
            <div className="panel-header">
              <span className="panel-title">🪐 Орбитальная траектория</span>
              <span className="badge badge-cyan">{o_selected_mission.text_title}</span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', background: '#040711', borderRadius: '8px', padding: '10px' }}>
              <canvas ref={o_canvas_ref} width={560} height={420} style={{ width: '100%', height: 'auto', maxHeight: '420px' }} />
            </div>

            {/* Launch Action */}
            <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>БЮДЖЕТ СКОРОСТИ (DELTA-V)</div>
                <div style={{ fontSize: '1.3rem', fontFamily: 'var(--font-mono)', fontWeight: 700, color: o_stage_calculations.totalDv >= o_selected_mission.f_required_deltav_ms ? 'var(--green)' : 'var(--amber)' }}>
                  {o_stage_calculations.totalDv.toLocaleString()} м/с
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginLeft: '8px' }}>
                    (Нужно: {o_selected_mission.f_required_deltav_ms.toLocaleString()} м/с)
                  </span>
                </div>
              </div>

              <button
                className="btn btn-launch"
                onClick={handleLaunch}
                disabled={is_launching}
              >
                {is_launching ? 'ИДЕТ ВЫВЕДЕНИЕ...' : 'ЗАПУСК РАКЕТЫ'}
              </button>
            </div>
          </div>

          {/* Telemetry Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div className="panel">
              <div className="panel-header">
                <span className="panel-title">📡 Телеметрия реального времени</span>
                <span className={`badge ${
                  s_flight_status === 'READY' ? 'badge-cyan' :
                  s_flight_status === 'FLIGHT_ACTIVE' ? 'badge-amber' :
                  s_flight_status === 'ORBIT_ACHIEVED' ? 'badge-green' : 'badge-red'
                }`}>
                  {s_flight_status === 'READY' ? 'ГОТОВНОСТЬ' :
                   s_flight_status === 'FLIGHT_ACTIVE' ? 'ПОЛЕТ' :
                   s_flight_status === 'ORBIT_ACHIEVED' ? 'ОРБИТА ДОСТИГНУТА' : 'СУБОРБИТАЛЬНОЕ ПАДЕНИЕ'}
                </span>
              </div>

              <div className="telemetry-grid">
                <div className="telemetry-item">
                  <div className="telemetry-label">Время (MET)</div>
                  <div className="telemetry-value">T+ {o_current_telemetry ? o_current_telemetry.f_time : 0} с</div>
                </div>
                <div className="telemetry-item">
                  <div className="telemetry-label">Высота</div>
                  <div className="telemetry-value">{o_current_telemetry ? o_current_telemetry.f_altitude_km : 0} км</div>
                </div>
                <div className="telemetry-item">
                  <div className="telemetry-label">Скорость</div>
                  <div className="telemetry-value">{o_current_telemetry ? o_current_telemetry.f_velocity_ms : 0} м/с</div>
                </div>
                <div className="telemetry-item">
                  <div className="telemetry-label">Давление Max Q</div>
                  <div className="telemetry-value">{o_current_telemetry ? o_current_telemetry.f_q_kpa : 0} кПа</div>
                </div>
                <div className="telemetry-item">
                  <div className="telemetry-label">Тангаж</div>
                  <div className="telemetry-value">{o_current_telemetry ? o_current_telemetry.f_pitch_deg : 90}°</div>
                </div>
                <div className="telemetry-item">
                  <div className="telemetry-label">Активная ступень</div>
                  <div className="telemetry-value">Ступень {o_current_telemetry ? o_current_telemetry.i_stage : 1}</div>
                </div>
              </div>
            </div>

            {/* Missions List */}
            <div className="panel">
              <div className="panel-header">
                <span className="panel-title">🎯 Профили миссий</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {a_missions.map(o_m => (
                  <div
                    key={o_m.s_id}
                    onClick={() => set_o_selected_mission(o_m)}
                    style={{
                      padding: '12px 16px',
                      borderRadius: '8px',
                      background: o_selected_mission.s_id === o_m.s_id ? 'rgba(0, 240, 255, 0.12)' : 'rgba(255, 255, 255, 0.03)',
                      border: `1px solid ${o_selected_mission.s_id === o_m.s_id ? 'var(--cyan)' : 'rgba(255, 255, 255, 0.08)'}`,
                      cursor: 'pointer',
                      transition: 'all 0.2s'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontWeight: 700 }}>{o_m.text_title}</span>
                      <span className="badge badge-amber">{o_m.f_target_altitude_km.toLocaleString()} КМ</span>
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                      {o_m.text_description}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. Tab: Staging Architect */}
      {s_active_tab === 'staging' && (
        <div className="panel">
          <div className="panel-header">
            <span className="panel-title">📐 Архитектор ступеней и формула Циолковского</span>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <span className="badge badge-cyan">ПОЛЕЗНАЯ НАГРУЗКА: {f_payload_mass.toLocaleString()} КГ</span>
              <span className="badge badge-green">СТАРТОВАЯ МАССА: {o_stage_calculations.liftoffMass.toLocaleString()} КГ</span>
            </div>
          </div>

          <div style={{ marginBottom: '16px', background: 'rgba(0,0,0,0.3)', padding: '12px 16px', borderRadius: '8px', maxWidth: '320px' }}>
            <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Масса полезной нагрузки (кг)</label>
            <input
              type="number"
              className="input-control"
              value={f_payload_mass}
              onChange={e => set_f_payload_mass(Number(e.target.value))}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px', marginTop: '16px' }}>
            {a_stages.map((o_stage, i_idx) => (
              <div key={i_idx} style={{ background: 'rgba(0, 0, 0, 0.4)', padding: '16px', borderRadius: '8px', border: '1px solid rgba(255, 255, 255, 0.1)' }}>
                <h3 style={{ color: 'var(--cyan)', marginBottom: '12px' }}>{o_stage.name}</h3>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <div>
                    <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Сухая масса (кг)</label>
                    <input
                      type="number"
                      className="input-control"
                      value={o_stage.dry_mass}
                      onChange={e => {
                        const a_updated = [...a_stages]
                        a_updated[i_idx].dry_mass = Number(e.target.value)
                        set_a_stages(a_updated)
                      }}
                    />
                  </div>

                  <div>
                    <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Масса топлива (кг)</label>
                    <input
                      type="number"
                      className="input-control"
                      value={o_stage.fuel_mass}
                      onChange={e => {
                        const a_updated = [...a_stages]
                        a_updated[i_idx].fuel_mass = Number(e.target.value)
                        set_a_stages(a_updated)
                      }}
                    />
                  </div>

                  <div>
                    <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Удельный импульс (Isp, сек)</label>
                    <input
                      type="number"
                      className="input-control"
                      value={o_stage.isp}
                      onChange={e => {
                        const a_updated = [...a_stages]
                        a_updated[i_idx].isp = Number(e.target.value)
                        set_a_stages(a_updated)
                      }}
                    />
                  </div>

                  <div>
                    <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Тяга (Ньютоны)</label>
                    <input
                      type="number"
                      className="input-control"
                      value={o_stage.thrust}
                      onChange={e => {
                        const a_updated = [...a_stages]
                        a_updated[i_idx].thrust = Number(e.target.value)
                        set_a_stages(a_updated)
                      }}
                    />
                  </div>
                </div>

                <div style={{ marginTop: '14px', paddingTop: '10px', borderTop: '1px solid rgba(255, 255, 255, 0.08)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                    <span>Delta-V ступени:</span>
                    <strong style={{ color: 'var(--cyan)' }}>{o_stage_calculations.stages[i_idx]?.dv.toLocaleString()} м/с</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginTop: '4px' }}>
                    <span>Стартовый TWR:</span>
                    <strong>{o_stage_calculations.stages[i_idx]?.twr}</strong>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. Tab: Transfer Calculator */}
      {s_active_tab === 'transfer' && (
        <div className="panel">
          <div className="panel-header">
            <span className="panel-title">🪐 Планировщик переходной орбиты Гомана</span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Радиус орбиты отправления (r_dep, км)</label>
                <input
                  type="number"
                  className="input-control"
                  value={f_transfer_r_departure}
                  onChange={e => set_f_transfer_r_departure(Number(e.target.value))}
                />
              </div>

              <div>
                <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Радиус орбиты назначения (r_dest, км)</label>
                <input
                  type="number"
                  className="input-control"
                  value={f_transfer_r_destination}
                  onChange={e => set_f_transfer_r_destination(Number(e.target.value))}
                />
              </div>

              <button className="btn btn-primary" onClick={handleCalculateTransfer}>
                РАССЧИТАТЬ МАНЕВР
              </button>
            </div>

            {o_transfer_result && (
              <div style={{ background: 'rgba(0, 0, 0, 0.4)', padding: '16px', borderRadius: '8px' }}>
                <h3 style={{ color: 'var(--amber)', marginBottom: '12px' }}>Параметры импульсов маневра</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontFamily: 'var(--font-mono)' }}>
                  <div>Δv (Импульс разгона): <strong>{o_transfer_result.f_dv_departure} м/с</strong></div>
                  <div>Δv (Импульс скругления): <strong>{o_transfer_result.f_dv_arrival} м/с</strong></div>
                  <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.1)', paddingTop: '8px', color: 'var(--cyan)' }}>
                    Суммарный Δv: <strong>{o_transfer_result.f_total_dv} м/с</strong>
                  </div>
                  <div>Время перелёта: <strong>{o_transfer_result.f_time_hours} часов</strong></div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 4. Tab: ChromaDB Knowledge Search */}
      {s_active_tab === 'knowledge' && (
        <div className="panel">
          <div className="panel-header">
            <span className="panel-title">🧠 ChromaDB База знаний & Семантический поиск</span>
            <span className="badge badge-cyan">ВЕКТОРНЫЙ АРХИВ: АКТИВЕН</span>
          </div>

          <div style={{ display: 'flex', gap: '12px', marginTop: '16px' }}>
            <input
              type="text"
              className="input-control"
              value={text_search_query}
              onChange={e => set_text_search_query(e.target.value)}
              placeholder="Задайте технический вопрос по ракетостроению или механике..."
            />
            <button className="btn btn-primary" onClick={handleSearchKnowledge} disabled={is_searching}>
              {is_searching ? 'ПОИСК...' : 'ИСКАТЬ В АРХИВЕ'}
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '20px' }}>
            {a_rag_matches.map((o_match, i_idx) => (
              <div key={i_idx} style={{ background: 'rgba(0, 0, 0, 0.35)', padding: '16px', borderRadius: '8px', border: '1px solid rgba(0, 240, 255, 0.15)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontWeight: 700, color: 'var(--cyan)' }}>{o_match.text_header}</span>
                  <span className="badge badge-green">{o_match.f_relevance}% РЕЛЕВАНТНОСТЬ</span>
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                  {o_match.s_source} (строка {o_match.i_line})
                </div>
                <div style={{ marginTop: '10px', fontSize: '0.9rem', lineHeight: 1.5, color: '#e2e8f0' }}>
                  {o_match.text_content}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
