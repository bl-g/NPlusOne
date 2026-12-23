plugins {
    `java-gradle-plugin`
    id("nplusone.maven-publish-conventions")
}

gradlePlugin {
    plugins {
        create("nplusone") {
            id = "io.github.bl-g.nplusone"
            implementationClass = "com.goosb.nplusone.gradle.NPlusOneGradlePlugin"
            displayName = "NPlusOne"
            description = "Configure the NPlusOne test Java agent for Gradle Test tasks."
        }
    }
}

dependencies {
    implementation(project(":nplusone-common"))
}
