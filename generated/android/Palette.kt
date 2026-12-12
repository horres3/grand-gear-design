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
    val skin1: Color = Color.valueOf("D9A888")
    val skin2: Color = Color.valueOf("8D5E44")
    val skin3: Color = Color.valueOf("EAC3A2")
    val skin4: Color = Color.valueOf("6B4532")
    val nightWindowLit: Color = Color.valueOf("FF9A3C8C")
    val nightCloud: Color = Color.valueOf("17251E")
    val nightCloth1: Color = Color.valueOf("2A3D33")
    val nightCloth2: Color = Color.valueOf("34405E")
    val nightCloth3: Color = Color.valueOf("5A3434")
    val nightCloth4: Color = Color.valueOf("55665C")
    val nightCloth5: Color = Color.valueOf("6B5D3A")
    val nightCloth6: Color = Color.valueOf("3A3A3A")
    val daySkyTop: Color = Color.valueOf("78B9EE")
    val daySkyBottom: Color = Color.valueOf("D5EBFA")
    val dayFar: Color = Color.valueOf("A7BAC6")
    val dayFarWindow: Color = Color.valueOf("8EA3B1")
    val dayRoad: Color = Color.valueOf("5B676D")
    val dayWalk: Color = Color.valueOf("98A4A6")
    val dayCurb: Color = Color.valueOf("C7D0CD")
    val dayMark: Color = Color.valueOf("EEF2F0")
    val dayWall: Color = Color.valueOf("D9E0DC")
    val dayWallShade: Color = Color.valueOf("C6CFCA")
    val dayTrim: Color = Color.valueOf("8F9E98")
    val dayOpening: Color = Color.valueOf("36423F")
    val dayShutter: Color = Color.valueOf("B4BFBA")
    val dayGlass: Color = Color.valueOf("BFD8E8")
    val dayLamp: Color = Color.valueOf("C9D1CF")
    val dayCloud: Color = Color.valueOf("F4F8FA")
    val dayCloth1: Color = Color.valueOf("3F7BFF")
    val dayCloth2: Color = Color.valueOf("D24D3C")
    val dayCloth3: Color = Color.valueOf("2F8A5C")
    val dayCloth4: Color = Color.valueOf("E0A43A")
    val dayCloth5: Color = Color.valueOf("5A5A6A")
    val dayCloth6: Color = Color.valueOf("F1F1EE")
    val mentorSkin: Color = skin1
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
