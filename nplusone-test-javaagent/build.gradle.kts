plugins {
    id("nplusone.javaagent-shadow-conventions")
    id("nplusone.maven-publish-conventions")
}

publishing {
    publications.create<MavenPublication>("maven") {
        artifact(tasks.named("shadowJar"))
        artifact(tasks.named("sourcesJar"))
        artifact(tasks.named("javadocJar"))
    }
}

// This module bundles code from these modules rather than containing its own Java sources.
val bundledModules = listOf("nplusone-common", "nplusone-test-bootstrap",
    "nplusone-javaagent-extension-common", "nplusone-test-javaagent-extension")

tasks.named<Jar>("sourcesJar") {
    bundledModules.forEach { module ->
        from(project(":$module").layout.projectDirectory.dir("src/main/java"))
    }
}

tasks.named<Jar>("javadocJar") {
    from(layout.projectDirectory.dir("src/main/javadoc"))
    bundledModules.forEach { module ->
        dependsOn(":$module:javadoc")
        from(project(":$module").layout.buildDirectory.dir("docs/javadoc")) {
            into(module)
        }
    }
}

dependencies {
    bootstrapLibs(project(":nplusone-test-bootstrap"))

    javaagentLibs(
        project(
            path = ":nplusone-test-javaagent-extension",
            configuration = "javaagentExtensionElements",
        ),
    )

    upstreamAgent(libs.opentelemetry.agent)
}
