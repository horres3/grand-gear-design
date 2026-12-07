plugins {
    id("com.android.library")
    id("org.jetbrains.kotlin.android")
    id("org.jetbrains.kotlin.plugin.compose")
    `maven-publish`
}

android {
    namespace = "com.grandgear.design"
    compileSdk = 34

    defaultConfig {
        minSdk = 24
    }

    buildFeatures { compose = true }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
    kotlinOptions { jvmTarget = "17" }

    publishing {
        singleVariant("release") { withSourcesJar() }
    }
}

dependencies {
    implementation(platform("androidx.compose:compose-bom:2024.09.00"))
    api("androidx.compose.ui:ui-graphics")
    api("androidx.compose.ui:ui-unit")
}

// JitPack builds this with `publishToMavenLocal`
afterEvaluate {
    publishing {
        publications {
            create<MavenPublication>("release") {
                from(components["release"])
                groupId = "com.github.horres3"
                artifactId = "grand-gear-design"
                version = (project.findProperty("version") as String?) ?: "local"
            }
        }
    }
}
