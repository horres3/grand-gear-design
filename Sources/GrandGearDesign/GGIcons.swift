import SwiftUI

/// Icons from the package asset catalog: `GGIcon.image("ic_placeholder")`
public enum GGIcon {
    public static func image(_ name: String) -> Image {
        Image(name, bundle: .module)
    }
}
