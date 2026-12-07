# Grand Gear Design

Дизайн-система Grand Gear: токены и иконки для Android ([grand-gear](https://github.com/horres3/grand-gear)) и iOS ([grand-gear-ios](https://github.com/horres3/grand-gear-ios)).

Макеты живут в Figma:
- [Grand Gear — Design System](https://www.figma.com/design/4AMCL0WQ6z67TBRMo6Vm1Q)
- [Grand Gear — Mockups](https://www.figma.com/design/CQcqC06FbtCt0IzQZOv72o)

## Структура

| Путь | Что там | Кто правит |
|---|---|---|
| `tokens/*.json` | Цвета, отступы, радиусы, размеры шрифтов (формат W3C Design Tokens) | Руками или Tokens Studio из Figma |
| `icons/*.svg` | Иконки 24×24, имя `ic_<name>.svg` | Экспорт из Figma |
| `android/` | Android-библиотека (Compose), `GGTokens.kt` и `res/drawable` генерятся | CI |
| `Sources/GrandGearDesign/` | Swift Package, `GGTokens.swift` и `Assets.xcassets` генерятся | CI |

Сгенерированные файлы руками не правим: CI перезапишет их при следующем пуше в `tokens/` или `icons/`.

## Как обновить

1. Поменять `tokens/*.json` или добавить SVG в `icons/`.
2. Запушить в `main`. GitHub Actions соберёт Kotlin, Swift и drawables и закоммитит их.
3. Поставить тег: `git tag v0.2.0 && git push --tags`.
4. В приложениях поднять версию.

Локально: `npm install && npm run build`.

## Подключение

### Android (JitPack)

```kotlin
// settings.gradle.kts
dependencyResolutionManagement {
    repositories {
        maven("https://jitpack.io")
    }
}

// app/build.gradle.kts
dependencies {
    implementation("com.github.horres3:grand-gear-design:v0.1.0")
}
```

```kotlin
import com.grandgear.design.GGColor
import com.grandgear.design.GGSpacing

Box(Modifier.background(GGColor.bgAccent).padding(GGSpacing.l))
Icon(painterResource(com.grandgear.design.R.drawable.ic_placeholder), null)
```

### iOS (Swift Package Manager)

Xcode → File → Add Package Dependencies → `https://github.com/horres3/grand-gear-design`, правило `Up to Next Major: 0.1.0`.

```swift
import GrandGearDesign

Text("Hello").foregroundStyle(GGColor.textPrimary).padding(GGSpacing.l)
GGIcon.image("ic_placeholder")
```
