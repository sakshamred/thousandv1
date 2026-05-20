# 1000 — Design System

## Philosophy
Void minimalism. Three emotional modes. No decoration. Every pixel earns its place.

## Themes
- **Black**: Cold truth. Void. 2am energy. `#000000` bg, `#F5F2ED` text.
- **White**: Editorial exposure. Sunlight. `#F7F4EF` bg, `#0A0A0A` text.
- **Red**: Danger mode. Everything burns. `#080000` bg, `#E82020` text.

## Typography
- **Display/Emotional**: EBGaramond (700Bold, 400Regular, 400Italic)
- **UI/Data**: GeistMono (400Regular, 700Bold)
- No other fonts. Ever.

## Layout
- `ph: 24` horizontal padding
- `pt: 64` top padding
- `section: 52` between sections
- `gap: 20` between items
- `tight: 12` tight spacing

## Rules
- Zero hardcoded colors — everything from `useTheme()`
- No rounded rectangles — 1px border rectangles only
- No shadows, gradients, or decorative elements
- Theme switch is instant — no crossfade
- Persona avatars = initials in circles only
- Sentiment badges = rectangles, no radius
- Separators = 1px `theme.line`
- Leaderboard bars = unicode `█` blocks
