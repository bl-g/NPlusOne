plugins {
    `kotlin-dsl`
}

repositories {
    mavenCentral()
    gradlePluginPortal()
}

dependencies {
    implementation(libs.shadow.gradle.plugin)
    implementation(libs.central.publishing.gradle.plugin)
}
