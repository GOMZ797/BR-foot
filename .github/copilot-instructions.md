# GitHub Copilot instructions | BR Foot

Before making changes:
- Read `CONTINUITY.md`, `AGENTS.md`, `docs/PRODUCT_VISION.md`, `docs/ROADMAP.md` and `docs/EA_FC26_REFERENCE.md`.
- Verify the current `main` commit, active pull requests and latest GitHub Actions run. Repository history and tests outrank stale chat summaries.
- Treat `main` as stable. Work on a `feature/*` or `fix/*` branch and open a PR.

Product constraints:
- Build a realistic Brazilian football career/management game with casual, approachable controls.
- EA SPORTS FC 26 is a high-level product reference only. Do not copy proprietary code, visual assets, exact screens, text, or branding.
- Prefer named tactical presets and progressive disclosure. Advanced controls must be optional.
- Do not introduce player retirement or age-related technical attribute regression without explicit approval.
- Preserve existing saves and write migrations when the data model changes.

Engineering constraints:
- Keep `src/game.js` and the embedded script in `index.html` exactly synchronized.
- Add or update tests for every behavior change. Never weaken tests just to obtain a green build.
- Run `npm test` with Node.js 22+ and browser E2E for UI/navigation changes.
- Report verified test outcomes only.
- Update `CONTINUITY.md`, `CHANGELOG.md` and `docs/ROADMAP.md` before handing off.
