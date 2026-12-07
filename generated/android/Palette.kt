package com.grandgear.gg

import com.badlogic.gdx.graphics.Color

object Palette {
    val bg: Color = Color.valueOf("070B09")
    val panel: Color = Color.valueOf("0F1612")
    val track: Color = Color.valueOf("1D2A23")
    val text: Color = Color.valueOf("E6F4EC")
    val muted: Color = Color.valueOf("8DA698")
    val accent: Color = Color.valueOf("5CF0A6")
    val accent2: Color = Color.valueOf("FF9A3C")
    val stateSafe: Color = Color.valueOf("4DA3FF")
    val stateEdge: Color = Color.valueOf("FFD23F")
    val stateRisk: Color = Color.valueOf("FF5A3C")
    val tierCommon: Color = Color.valueOf("9AA5A0")
    val tierRare: Color = Color.valueOf("3F7BFF")
    val tierEpic: Color = Color.valueOf("B36BFF")
    val sky1: Color = Color.valueOf("0A110D")
    val sky2: Color = Color.valueOf("0D1712")
    val sky3: Color = Color.valueOf("121E18")
    val shade1: Color = Color.valueOf("16231C")
    val shade2: Color = Color.valueOf("2A3D33")
    val sand: Color = Color.valueOf("D8C48A")
    val moonLit: Color = Color.valueOf("E6F0DC")
    val moonDark: Color = Color.valueOf("16231C")
    val star: Color = Color.valueOf("E6F4EC")
    val sun: Color = Color.valueOf("FFF1C8")
    val lampLight: Color = Color.valueOf("FFF3C4")
    val tailLight: Color = Color.valueOf("FF3B30")
    val smoke: Color = Color.valueOf("AEBBB4")
    val mentorSkinShade: Color = Color.valueOf("C99878")
    val mentorOveralls: Color = Color.valueOf("34405E")
    val mentorBeard: Color = smoke
    val mentorCap: Color = track
    val dim: Color = Color(bg).apply { a = 0.72f }
    val coachDim: Color = Color(bg).apply { a = 0.5f }
    val riskBand: Color = Color(stateRisk).apply { a = 0.28f }
    val lampSpot: Color = Color(lampLight).apply { a = 0.07f }
    val lampGlow: Color = Color(accent2).apply { a = 0.08f }
    val lampGlint: Color = Color(lampLight).apply { a = 0.08f }
    val tireSmoke: Color = Color(smoke).apply { a = 0.8f }
    val tireMark: Color = Color(bg).apply { a = 0.6f }
    val tireMarkFar: Color = Color(bg).apply { a = 0.4f }
    val speedLine: Color = Color(text).apply { a = 0.3f }
}

object UiMetrics {
    const val screenWidth = 1280f
    const val screenHeight = 720f
    const val buttonRadius = 16f
    const val buttonBorder = 3f
    const val fontSmall = 26f
    const val fontUi = 34f
    const val fontTitle = 54f
    const val hudFontBase = 15f
}
