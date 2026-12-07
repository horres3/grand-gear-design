// swift-tools-version:5.9
import PackageDescription

let package = Package(
    name: "GrandGearDesign",
    platforms: [.iOS(.v15)],
    products: [
        .library(name: "GrandGearDesign", targets: ["GrandGearDesign"])
    ],
    targets: [
        .target(
            name: "GrandGearDesign",
            path: "Sources/GrandGearDesign",
            resources: [.process("Resources")]
        )
    ]
)
