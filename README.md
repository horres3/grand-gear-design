# Grand Gear Design

Токены дизайна Grand Gear: палитра V4 «Green Night» и размеры интерфейса. Один источник для Android ([grand-gear](https://github.com/horres3/grand-gear), libGDX) и iOS ([grand-gear-ios](https://github.com/horres3/grand-gear-ios), UIKit).

Макеты в Figma:
- [Grand Gear — Design System](https://www.figma.com/design/4AMCL0WQ6z67TBRMo6Vm1Q): палитра V4 переменными и свотчами
- [Grand Gear — Mockups](https://www.figma.com/design/CQcqC06FbtCt0IzQZOv72o): экраны 1280×720, ландшафт

Правила цветов (состояния ЭБУ только с формой и словом, `stateRisk` только для опасности и т. д.) описаны в [`grand-gear/docs/design/README.md`](https://github.com/horres3/grand-gear/blob/main/docs/design/README.md).

## Структура

| Путь | Что там |
|---|---|
| `tokens/color.json` | Цвета в формате W3C Design Tokens. Имя токена = имя в `Theme.kt` / `Theme.swift`. Группы: `ui`, `state`, `tier`, `scene`, `character`, `overlay` (цвет с прозрачностью в `$extensions.alpha`) |
| `tokens/metrics.json` | Размер экрана, радиус и рамка `GButton`, размеры шрифта Play |
| `generated/android/Palette.kt` | `object Palette` и `object UiMetrics`, пакет `com.grandgear.gg`, `com.badlogic.gdx.graphics.Color` |
| `generated/ios/Palette.swift` | `enum Palette` и `enum UiMetrics`, `UIColor(hex:)` из приложения |
| `scripts/build-tokens.mjs` | Генератор без зависимостей |

В сгенерированных файлах нет комментариев: оба репозитория приложений их запрещают.

Цвета улицы хаба лежат в группах `people` (`skin1`–`skin4`), `hubNight` и `hubDay`; сами списки и сцены (`skin`, `Theme.night` / `Theme.day`, одежда людей) приложения собирают из этих токенов. `shiftLights`, `tagPaint` и краска машин (`assets/cars/art/*.json`) остаются в приложениях.

## Как поменять цвет

1. Поправить `tokens/*.json` (и переменную в Figma).
2. `npm run build`, закоммитить `tokens/` и `generated/` вместе. CI (`npm run check`) падает, если `generated/` устарел.
3. Поставить тег `vX.Y.Z`.
4. Перенести `generated/*` в приложения. Способ подключения в приложениях описан в PRD «Общая дизайн-система» (Confluence, Grand Gear).
