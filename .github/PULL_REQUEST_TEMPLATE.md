## Summary

<!-- Explain what changed and why. Link any related issue, e.g. Fixes #12 -->

## Verification

- [ ] Backend tests pass (`pytest -v`)
- [ ] Backend lint & format pass (`ruff check custom_components tests` and `ruff format --check custom_components tests`)
- [ ] Frontend tests & typecheck pass (`npm --prefix frontend test && npm --prefix frontend run typecheck`)
- [ ] If `frontend/src/` changed, rebuilt `custom_components/schedule_studio/frontend/schedule-studio-card.js` and tested in both Dark and Light HA themes
- [ ] No personal paths, LAN IPs, or instance-specific entity IDs introduced
