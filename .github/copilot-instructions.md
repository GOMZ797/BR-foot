# GitHub Copilot instructions | BR Foot

Before any work, read:
- `CONTINUITY.md`
- `AGENTS.md`
- `docs/PRODUCT_VISION.md`
- `docs/ROADMAP.md`
- `docs/UX_ARCHITECTURE.md`
- `docs/EA_FC26_REFERENCE.md`

Always check the current `main` SHA, active PRs, branches, and latest Actions run. Repository state outranks chat summaries.

## Product rules
- Realistic simulation underneath, casual controls on top.
- Clear, visually strong, block-based UI with progressive disclosure.
- Keep primary navigation grouped; avoid dense dashboards and fragmented direct links.
- Prefer named presets and actionable recommendations; hide advanced parameters by default.
- Every visible control must work or clearly explain why it is unavailable.
- Automations need deterministic rules where possible, clear feedback, error handling, and tests.
- EA SPORTS FC 26 is a high-level reference for feature categories and career architecture only. Never copy proprietary code, exact screens/layout, text, logos, art, or assets.
- Do not automatically retire players or regress technical attributes with age without explicit product-owner approval.
- Preserve existing saves; add and test migrations for data changes.

## Engineering rules
- Treat `main` as stable. Work on `feature/*` or `fix/*` branches and open a PR.
- Keep `src/game.js` exactly synchronized with the embedded JavaScript in `index.html`.
- Add tests for all changed behavior; do not weaken existing tests.
- Run `npm test` with Node.js 22+; run Chromium E2E for UI/navigation changes.
- Report only verified test results.
- Update `CONTINUITY.md`, `CHANGELOG.md`, and `docs/ROADMAP.md` before handoff.
