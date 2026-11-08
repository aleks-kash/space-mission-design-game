"""
Astrodynamics and Rocket Physics Simulation Engine
Based on raw/orbital_mechanics_seed.md and wiki/mechanics/*
"""

import math
from typing import List, Dict, Any

G0 = 9.80665  # m/s^2 standard gravity
EARTH_RADIUS = 6371000.0  # meters
EARTH_MU = 3.986004418e14  # m^3/s^2 (G * M_earth)


def calculate_stage_deltav(stages: List[Dict[str, Any]], payload_mass: float) -> Dict[str, Any]:
    """
    Computes delta-v for sequential rocket stages using the Tsiolkovsky equation.
    Stages are ordered from Stage 1 (lowest/first booster) to Stage N (final upper stage).
    """
    results = []
    total_dv = 0.0

    # Calculate cumulative masses from top down
    cumulative_mass = payload_mass
    processed_stages = []

    # In sequential staging, Stage i carries all stages above it (i+1 .. N) plus payload
    for stage in reversed(stages):
        dry_mass = float(stage.get("dry_mass", 1000.0))
        fuel_mass = float(stage.get("fuel_mass", 5000.0))
        isp = float(stage.get("isp", 300.0))
        thrust = float(stage.get("thrust", 100000.0))  # Newtons

        final_mass = dry_mass + cumulative_mass
        initial_mass = final_mass + fuel_mass

        if initial_mass <= final_mass or final_mass <= 0:
            stage_dv = 0.0
        else:
            stage_dv = isp * G0 * math.log(initial_mass / final_mass)

        # Mass flow rate and burn time
        mass_flow_rate = thrust / (isp * G0) if (isp > 0 and thrust > 0) else 1.0
        burn_time = fuel_mass / mass_flow_rate if mass_flow_rate > 0 else 0.0

        initial_twr = thrust / (initial_mass * G0) if initial_mass > 0 else 0.0
        final_twr = thrust / (final_mass * G0) if final_mass > 0 else 0.0

        processed_stages.append({
            "name": stage.get("name", f"Stage {len(processed_stages) + 1}"),
            "dry_mass": dry_mass,
            "fuel_mass": fuel_mass,
            "initial_mass": round(initial_mass, 1),
            "final_mass": round(final_mass, 1),
            "isp": isp,
            "thrust_kn": round(thrust / 1000.0, 1),
            "burn_time_s": round(burn_time, 1),
            "initial_twr": round(initial_twr, 2),
            "final_twr": round(final_twr, 2),
            "deltav_ms": round(stage_dv, 1),
        })

        total_dv += stage_dv
        cumulative_mass = initial_mass

    # Restore stage order from Stage 1 to N
    processed_stages.reverse()

    return {
        "payload_mass": payload_mass,
        "total_liftoff_mass": round(cumulative_mass, 1),
        "total_deltav_ms": round(total_dv, 1),
        "stages": processed_stages
    }


def calculate_hohmann_transfer(r1_km: float, r2_km: float, mu: float = EARTH_MU, central_radius_km: float = 6371.0) -> Dict[str, Any]:
    """
    Calculates Hohmann transfer between two circular orbits.
    Altitudes given as radius from center in km or altitude above surface.
    """
    r1 = r1_km * 1000.0
    r2 = r2_km * 1000.0

    v1_circ = math.sqrt(mu / r1)
    v2_circ = math.sqrt(mu / r2)

    # Transfer ellipse semi-major axis
    a_transfer = (r1 + r2) / 2.0

    # Velocities on transfer ellipse
    v1_transfer = math.sqrt(mu * (2.0 / r1 - 1.0 / a_transfer))
    v2_transfer = math.sqrt(mu * (2.0 / r2 - 1.0 / a_transfer))

    dv1 = abs(v1_transfer - v1_circ)
    dv2 = abs(v2_circ - v2_transfer)
    total_dv = dv1 + dv2

    # Half orbital period of transfer ellipse
    transfer_time_s = math.pi * math.sqrt((a_transfer ** 3) / mu)

    return {
        "r1_km": round(r1_km, 1),
        "r2_km": round(r2_km, 1),
        "v1_circular_ms": round(v1_circ, 1),
        "v2_circular_ms": round(v2_circ, 1),
        "dv1_departure_ms": round(dv1, 1),
        "dv2_arrival_ms": round(dv2, 1),
        "total_deltav_ms": round(total_dv, 1),
        "transfer_time_seconds": round(transfer_time_s, 1),
        "transfer_time_hours": round(transfer_time_s / 3600.0, 2),
    }


def simulate_launch_telemetry(stages: List[Dict[str, Any]], payload_mass: float, target_orbit_km: float = 200.0) -> Dict[str, Any]:
    """
    Numerically integrates ascent flight telemetry: gravity turn, atmospheric drag, staging events.
    Returns a sequence of telemetry data points for charting and visualization.
    """
    stage_data = calculate_stage_deltav(stages, payload_mass)
    stage_list = stage_data["stages"]

    if not stage_list:
        return {"telemetry": [], "success": False, "summary": "No stages defined."}

    telemetry = []
    dt = 1.0  # 1 second step
    time = 0.0
    altitude = 0.0  # meters
    downrange = 0.0  # meters
    vx = 0.0  # horizontal velocity m/s
    vy = 0.0  # vertical velocity m/s
    total_mass = stage_data["total_liftoff_mass"]

    target_radius = (EARTH_RADIUS + target_orbit_km * 1000.0)
    target_orbital_speed = math.sqrt(EARTH_MU / target_radius)

    stage_idx = 0
    current_stage = stage_list[0]
    fuel_remaining = current_stage["fuel_mass"]
    thrust = current_stage["thrust_kn"] * 1000.0
    isp = current_stage["isp"]
    mdot = fuel_remaining / current_stage["burn_time_s"] if current_stage["burn_time_s"] > 0 else 0.0

    pitch_angle = 90.0  # degrees from horizontal (90 = vertical)

    while time < 600:  # 10 minutes max simulation
        r = EARTH_RADIUS + altitude
        g = EARTH_MU / (r ** 2)

        # Atmospheric density (exponential model: rho = rho0 * exp(-h / H))
        scale_height = 8500.0
        rho = 1.225 * math.exp(-altitude / scale_height) if altitude < 100000.0 else 0.0

        v_mag = math.sqrt(vx ** 2 + vy ** 2)
        q = 0.5 * rho * (v_mag ** 2)  # dynamic pressure

        # Drag force
        cd = 0.3
        area = 10.0  # m^2 cross section
        f_drag = 0.5 * rho * (v_mag ** 2) * cd * area

        # Gravity turn pitch program
        if altitude < 1000.0:
            pitch_angle = 90.0
        elif altitude < 70000.0:
            # Smooth transition from 90 to ~10 degrees
            pitch_angle = max(5.0, 90.0 - 85.0 * (altitude - 1000.0) / 69000.0)
        else:
            pitch_angle = 0.0  # completely horizontal in vacuum

        rad = math.radians(pitch_angle)

        # Thrust execution
        f_thrust = thrust if fuel_remaining > 0 else 0.0

        # Equations of motion
        ax = (f_thrust * math.cos(rad) - (f_drag * (vx / v_mag) if v_mag > 0 else 0.0)) / total_mass
        ay = (f_thrust * math.sin(rad) - (f_drag * (vy / v_mag) if v_mag > 0 else 0.0)) / total_mass - g

        # Integration
        vx += ax * dt
        vy += ay * dt
        altitude += vy * dt
        downrange += vx * dt

        if fuel_remaining > 0:
            fuel_used = min(fuel_remaining, mdot * dt)
            fuel_remaining -= fuel_used
            total_mass -= fuel_used
        else:
            # Stage burnout & separation
            if stage_idx < len(stage_list) - 1:
                # Shed previous stage dry mass
                total_mass -= current_stage["dry_mass"]
                stage_idx += 1
                current_stage = stage_list[stage_idx]
                fuel_remaining = current_stage["fuel_mass"]
                thrust = current_stage["thrust_kn"] * 1000.0
                isp = current_stage["isp"]
                mdot = fuel_remaining / current_stage["burn_time_s"] if current_stage["burn_time_s"] > 0 else 0.0
            else:
                thrust = 0.0

        if int(time) % 5 == 0:
            telemetry.append({
                "time": round(time, 1),
                "altitude_km": round(altitude / 1000.0, 2),
                "downrange_km": round(downrange / 1000.0, 2),
                "velocity_ms": round(v_mag, 1),
                "vertical_speed_ms": round(vy, 1),
                "horizontal_speed_ms": round(vx, 1),
                "q_kpa": round(q / 1000.0, 2),
                "pitch_deg": round(pitch_angle, 1),
                "stage": stage_idx + 1,
                "mass_t": round(total_mass / 1000.0, 2),
            })

        time += dt
        if altitude < 0:
            break

    # Orbital status
    orbit_achieved = (altitude >= target_orbit_km * 1000.0 * 0.9) and (v_mag >= target_orbital_speed * 0.95)

    return {
        "success": orbit_achieved,
        "final_altitude_km": round(altitude / 1000.0, 2),
        "final_velocity_ms": round(v_mag, 1),
        "target_velocity_ms": round(target_orbital_speed, 1),
        "target_orbit_km": target_orbit_km,
        "total_deltav_budget": stage_data["total_deltav_ms"],
        "telemetry": telemetry
    }
