import UIKit

enum Palette {
    static let bg = UIColor(hex: "070B09")
    static let panel = UIColor(hex: "0F1612")
    static let track = UIColor(hex: "1D2A23")
    static let text = UIColor(hex: "E6F4EC")
    static let muted = UIColor(hex: "8DA698")
    static let accent = UIColor(hex: "5CF0A6")
    static let accent2 = UIColor(hex: "FF9A3C")
    static let stateSafe = UIColor(hex: "4DA3FF")
    static let stateEdge = UIColor(hex: "FFD23F")
    static let stateRisk = UIColor(hex: "FF5A3C")
    static let tierCommon = UIColor(hex: "9AA5A0")
    static let tierRare = UIColor(hex: "3F7BFF")
    static let tierEpic = UIColor(hex: "B36BFF")
    static let sky1 = UIColor(hex: "0A110D")
    static let sky2 = UIColor(hex: "0D1712")
    static let sky3 = UIColor(hex: "121E18")
    static let shade1 = UIColor(hex: "16231C")
    static let shade2 = UIColor(hex: "2A3D33")
    static let sand = UIColor(hex: "D8C48A")
    static let moonLit = UIColor(hex: "E6F0DC")
    static let moonDark = UIColor(hex: "16231C")
    static let star = UIColor(hex: "E6F4EC")
    static let sun = UIColor(hex: "FFF1C8")
    static let lampLight = UIColor(hex: "FFF3C4")
    static let tailLight = UIColor(hex: "FF3B30")
    static let smoke = UIColor(hex: "AEBBB4")
    static let mentorSkinShade = UIColor(hex: "C99878")
    static let mentorOveralls = UIColor(hex: "34405E")
    static let mentorBeard = smoke
    static let mentorCap = track
    static let dim = bg.withAlphaComponent(0.72)
    static let coachDim = bg.withAlphaComponent(0.5)
    static let riskBand = stateRisk.withAlphaComponent(0.28)
    static let lampSpot = lampLight.withAlphaComponent(0.07)
    static let lampGlow = accent2.withAlphaComponent(0.08)
    static let lampGlint = lampLight.withAlphaComponent(0.08)
    static let tireSmoke = smoke.withAlphaComponent(0.8)
    static let tireMark = bg.withAlphaComponent(0.6)
    static let tireMarkFar = bg.withAlphaComponent(0.4)
    static let speedLine = text.withAlphaComponent(0.3)
}

enum UiMetrics {
    static let screenWidth: CGFloat = 1280
    static let screenHeight: CGFloat = 720
    static let buttonRadius: CGFloat = 16
    static let buttonBorder: CGFloat = 3
    static let fontSmall: CGFloat = 26
    static let fontUi: CGFloat = 34
    static let fontTitle: CGFloat = 54
    static let hudFontBase: CGFloat = 15
}
