# 1000 App Build — Task Tracker

## Status: In Progress

## Done
- [x] Project init via app_init
- [x] Installed all Expo dependencies (fonts, haptics, reanimated, svg, etc.)
- [x] design.md
- [x] lib/theme.ts — 3 themes (B/W/R), fonts, type scale, grid
- [x] lib/ThemeContext.tsx — provider + useTheme hook
- [x] lib/storage.ts — SecureStore for API key, AsyncStorage for history
- [x] lib/format.ts — date, truncate, initials
- [x] lib/types.ts — all TypeScript interfaces
- [x] lib/api.ts — all Claude API calls (simulation, chat, pivots, market, headlines)
- [x] mkdir components/

## Next
- [ ] Components: Btn, Label, ThemeSwitcher, PersonaCard, PersonaChatBubble, StatBlock, RetentionRing, TickerBar, ShareCard, IdeaDNA, PivotCard
- [ ] Screens: _layout, (tabs)/_layout, index, simulate, report/[id], report/pivots, report/market, report/headline, persona/[id], compare, history, leaderboard, setup
- [ ] app.json updates (name, slug, bundleId, plugins for reanimated)
- [ ] Start dev server and verify preview works

## Key Decisions
- Mobile-only app (no web/desktop)
- Using yarn for Expo build compatibility per user request
- API key stored in SecureStore on device
- No Supabase for now (leaderboard uses local mock)
- Simulation state passed via global context (SimulationContext)
