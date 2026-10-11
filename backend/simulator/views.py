"""
REST API Views for Space Mission Design Game Simulation & Knowledge Base.
"""

import json
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from pathlib import Path
import sys

from .physics import (
    calculate_stage_deltav,
    calculate_hohmann_transfer,
    simulate_launch_telemetry,
    EARTH_MU
)

ROOT_DIR = Path(__file__).resolve().parent.parent.parent


class SystemStatusView(APIView):
    def get(self, request):
        return Response({
            "status": "online",
            "service": "Space Mission Design Game Core API",
            "version": "1.0.0",
            "simulation_engine": "Keplerian & Tsiolkovsky Numerical Integrator",
            "astrodynamics": "Active"
        })


class MissionListView(APIView):
    def get(self, request):
        missions = [
            {
                "id": "leo-insertion",
                "title": "Low Earth Orbit Insertion",
                "category": "Tier 1: Orbital Qualification",
                "target_altitude_km": 200,
                "required_deltav_ms": 9400,
                "payload_mass_kg": 2500,
                "description": "Launch science satellite through dense troposphere and execute circularization burn into 200 km orbit.",
                "reward_credits": 100000,
            },
            {
                "id": "gto-comms",
                "title": "Geostationary Transfer Insertion",
                "category": "Tier 2: Cislunar Operations",
                "target_altitude_km": 35786,
                "required_deltav_ms": 11800,
                "payload_mass_kg": 4200,
                "description": "Deploy high-throughput communications relay into GTO (periapsis 200 km, apoapsis 35,786 km).",
                "reward_credits": 250000,
            },
            {
                "id": "lunar-transfer",
                "title": "Trans-Lunar Injection (TLI)",
                "category": "Tier 3: Lunar Exploration",
                "target_altitude_km": 384400,
                "required_deltav_ms": 12600,
                "payload_mass_kg": 1800,
                "description": "Perform precise translunar injection burn from parking orbit for a lunar lander reconnaissance probe.",
                "reward_credits": 600000,
            },
            {
                "id": "mars-reconnaissance",
                "title": "Trans-Mars Injection (TMI)",
                "category": "Tier 4: Interplanetary",
                "target_altitude_km": 54600000,
                "required_deltav_ms": 13200,
                "payload_mass_kg": 950,
                "description": "Escape Earth gravity well using Oberth periapsis burn into interplanetary Hohmann transfer ellipse to Mars.",
                "reward_credits": 1500000,
            }
        ]
        return Response(missions)


class EngineCatalogView(APIView):
    def get(self, request):
        engines = [
            {
                "id": "solid-booster-heavy",
                "name": "Titan Solid Rocket Booster",
                "type": "SRB",
                "isp_vac": 275,
                "isp_sea": 245,
                "thrust_kn": 12000,
                "dry_mass_kg": 14000,
                "cost": 15000,
                "role": "First stage boost, non-throttleable"
            },
            {
                "id": "kerolox-booster",
                "name": "Kestrel Merlin-Class Kerolox",
                "type": "Kerolox",
                "isp_vac": 312,
                "isp_sea": 282,
                "thrust_kn": 845,
                "dry_mass_kg": 470,
                "cost": 32000,
                "role": "High thrust density atmospheric booster"
            },
            {
                "id": "methalox-heavy",
                "name": "Raptor-Class Methalox",
                "type": "Methalox",
                "isp_vac": 380,
                "isp_sea": 330,
                "thrust_kn": 2200,
                "dry_mass_kg": 1600,
                "cost": 55000,
                "role": "Reusable first or upper stage"
            },
            {
                "id": "hydrolox-vacuum",
                "name": "Centaur Hydrolox Upper Stage",
                "type": "Hydrolox",
                "isp_vac": 453,
                "isp_sea": 360,
                "thrust_kn": 110,
                "dry_mass_kg": 280,
                "cost": 75000,
                "role": "Extreme vacuum efficiency for deep space"
            },
            {
                "id": "electric-ion",
                "name": "Xenon Hall Effect Thruster",
                "type": "Ion",
                "isp_vac": 2100,
                "isp_sea": 0,
                "thrust_kn": 0.005,
                "dry_mass_kg": 85,
                "cost": 120000,
                "role": "Continuous low thrust interplanetary cruise"
            }
        ]
        return Response(engines)


class CalculateDeltaVView(APIView):
    def post(self, request):
        payload_mass = float(request.data.get("payload_mass", 2000.0))
        stages = request.data.get("stages", [])

        if not stages:
            # Default 2-stage configuration
            stages = [
                {"name": "Stage 1 (Booster)", "dry_mass": 25000, "fuel_mass": 400000, "isp": 310, "thrust": 7600000},
                {"name": "Stage 2 (Orbital)", "dry_mass": 4000, "fuel_mass": 90000, "isp": 348, "thrust": 934000}
            ]

        result = calculate_stage_deltav(stages, payload_mass)
        return Response(result)


class CalculateTransferView(APIView):
    def post(self, request):
        r1_km = float(request.data.get("r1_km", 6571.0))  # 200 km LEO
        r2_km = float(request.data.get("r2_km", 42164.0)) # GEO
        mu = float(request.data.get("mu", EARTH_MU))

        result = calculate_hohmann_transfer(r1_km, r2_km, mu)
        return Response(result)


class SimulateAscentView(APIView):
    def post(self, request):
        payload_mass = float(request.data.get("payload_mass", 2000.0))
        target_orbit_km = float(request.data.get("target_orbit_km", 200.0))
        stages = request.data.get("stages", [])

        if not stages:
            stages = [
                {"name": "Booster Stage", "dry_mass": 25000, "fuel_mass": 400000, "isp": 310, "thrust": 7600000},
                {"name": "Upper Stage", "dry_mass": 4000, "fuel_mass": 90000, "isp": 348, "thrust": 934000}
            ]

        sim_result = simulate_launch_telemetry(stages, payload_mass, target_orbit_km)
        return Response(sim_result)


class ArchiveRagSearchView(APIView):
    """
    Exposes ChromaDB semantic search directly over REST API for front-end integration.
    """
    def post(self, request):
        query = request.data.get("query", "").strip()
        n_results = int(request.data.get("n_results", 4))

        if not query:
            return Response({"error": "Query string is required."}, status=status.HTTP_400_BAD_REQUEST)

        # Import chromadb directly
        try:
            import chromadb
            db_dir = ROOT_DIR / "mission_command_center" / "archive_db"
            client = chromadb.PersistentClient(path=str(db_dir))
            collection = client.get_collection(name="space_mission_knowledge_archive")
            results = collection.query(query_texts=[query], n_results=min(n_results, collection.count()))

            matches = []
            if results and results["documents"] and results["documents"][0]:
                for doc, meta, dist in zip(results["documents"][0], results["metadatas"][0], results["distances"][0]):
                    relevance = max(0.0, min(100.0, (1.0 - (dist / 2.0)) * 100))
                    matches.append({
                        "relevance": round(relevance, 1),
                        "source": meta.get("source"),
                        "line": meta.get("line"),
                        "header": meta.get("header"),
                        "category": meta.get("category"),
                        "filename": meta.get("filename"),
                        "content": doc
                    })

            return Response({"query": query, "matches": matches})
        except Exception as e:
            return Response({"error": f"Search failed: {str(e)}"}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
