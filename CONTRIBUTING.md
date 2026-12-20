# Contributing to Schedule Studio

Thanks for taking the time to contribute! Bug reports, hardware compatibility notes, documentation improvements, and pull requests are all welcome.

- **Questions, setup help, or bulb compatibility reports:** Please start a thread in [GitHub Discussions](https://github.com/CondorUK/schedule-studio/discussions).
- **Bugs or feature ideas:** Open an [Issue](https://github.com/CondorUK/schedule-studio/issues) using the matching template.
- **Architecture overview:** Read [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for the module map, data flow, and hardware invariants.

---

## Local Development Setup

### Prerequisites
- Python **3.13+** (CI runs on 3.14)
- Node.js **24+**
- Docker *(optional, for running the local Home Assistant demo instance)*

### 1. Backend (Python)
```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements-dev.txt
```

Run the backend test suite and linter:
```bash
pytest -v
ruff check custom_components tests
ruff format --check custom_components tests
```

### 2. Frontend (TypeScript + Lit 3)
```bash
cd frontend
npm ci
npm test
npm run typecheck
npm run build
```

> **Important:** Any change under `frontend/src/` must rebuild and commit `custom_components/schedule_studio/frontend/schedule-studio-card.js`. CI checks bundle freshness with `git diff --exit-code`.

### 3. Local Home Assistant Dev Container *(Optional)*
A zero-risk Home Assistant instance with the built-in `demo:` lights and switches is provided under `scripts/`:
```bash
docker compose -f scripts/docker-compose.dev.yml up -d
```
Open `http://localhost:8124`, add **Schedule Studio** under **Settings → Devices & Services**, and test changes across both desktop and mobile (`390px`) viewports in Dark and Light HA themes.

---

## Pull Request & Coding Guidelines

- **Keep changes focused:** One logical fix or feature per PR makes review fast and safe for live HACS users.
- **Commit messages:** Use clear [Conventional Commits](https://www.conventionalcommits.org/) (`feat:`, `fix:`, `docs:`, `refactor:`, `test:`, `chore:`) explaining *what* changed and *why* in plain engineering language.
- **Comments & docstrings:** Write clear module/function docstrings and comment the *why* behind non-obvious logic (hardware quirks, timing/DST edge cases, concurrency guards).
- **Preserve hardware invariants:** Never bypass `ColorMode` capability checks, bulb Kelvin clamping, the LIFX final-step off-bounce guard, or role checks in `websocket_api.py`. See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for details.
- **Keep the repo generic & private-data-free:** Never commit local machine paths, private LAN IPs, personal entity IDs, or personal emails (`tests/test_repo_hygiene.py` enforces this in CI).
- **Third-party licenses:** If you add a bundled frontend dependency or Python requirement, update `THIRD_PARTY_LICENSES.md` (`npm --prefix frontend test` enforces coverage in CI).
- **Manifest key order:** Keep keys in `custom_components/schedule_studio/manifest.json` sorted alphabetically after `domain` and `name` (`hassfest` requirement).
