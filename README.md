# Space Mission Design Game

An aerospace engineering simulation and mission planning game where players architect launch vehicles, design spacecraft subsystems, optimize orbital trajectories, and execute space missions.

---

## 🏛️ Project Architecture

This repository uses the **Persistent LLM Wiki** design pattern for technical documentation, physics references, and game design synthesis:

- **[AGENTS.md](file:///d:/Projects/Coding%20Challenge/space-mission-design-game/AGENTS.md)** — Agent operating manual, schema, and workflow rules.
- **[`mission_command_center/`](file:///d:/Projects/Coding%20Challenge/space-mission-design-game/mission_command_center/)** — Knowledge base root.
  - **[`raw/`](file:///d:/Projects/Coding%20Challenge/space-mission-design-game/mission_command_center/raw/)** — Immutable reference materials (astrodynamics formulas, propulsion specs, mission reports).
  - **[`wiki/`](file:///d:/Projects/Coding%20Challenge/space-mission-design-game/mission_command_center/wiki/)** — Compounding, interlinked Obsidian markdown wiki maintained by the AI agent.
    - **[`index.md`](file:///d:/Projects/Coding%20Challenge/space-mission-design-game/mission_command_center/wiki/index.md)** — Catalog of all current knowledge pages.
    - **[`log.md`](file:///d:/Projects/Coding%20Challenge/space-mission-design-game/mission_command_center/wiki/log.md)** — Chronological audit trail of all ingests, queries, and maintenance lint passes.
    - **`synthesis/`** — Game design loops, progression systems, UI/UX architecture.
    - **`mechanics/`** — Orbital physics, $\Delta v$ budgets, Keplerian transfers, atmospheric loss models.
    - **`systems/`** — Rocket propulsion, avionics, power, thermal, life support subsystems.
    - **`missions/`** — Flight profiles, launch sequences, planetary landing profiles.

---

## 🚀 How to Use with Obsidian & Your AI Agent

1. **Open in Obsidian**: Point Obsidian to open the vault at [`mission_command_center/wiki/`](file:///d:/Projects/Coding%20Challenge/space-mission-design-game/mission_command_center/wiki/) or the project root.
2. **Ingest New Sources**: Add raw files into `mission_command_center/raw/` and instruct the agent: *"Ingest `raw/<filename>`"*.
3. **Explore the Graph View**: Navigate the interconnected web of mechanics, systems, and missions.
4. **Query & Compound**: Ask questions about mission design or game balance; valuable answers are automatically filed back into the wiki.