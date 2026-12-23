import org.gradle.external.javadoc.StandardJavadocDocletOptions

plugins {
    java
    signing
    id("com.vanniktech.maven.publish.base")
}

java {
    withSourcesJar()
    withJavadocJar()
}

tasks.withType<Javadoc>().configureEach {
    options.encoding = "UTF-8"
    (options as StandardJavadocDocletOptions).addBooleanOption("Xdoclint:all,-missing", true)
}

mavenPublishing {
    pom {
        name.set(project.name)
        description.set("NPlusOne tools for detecting N+1 JDBC query patterns in Java applications.")
        url.set("https://github.com/bl-g/NPlusOne")
        licenses {
            license {
                name.set("The Apache License, Version 2.0")
                url.set("https://www.apache.org/licenses/LICENSE-2.0.txt")
                distribution.set("repo")
            }
        }
        developers {
            developer {
                id.set("bl-g")
                name.set("Björn Goos")
                url.set("https://github.com/bl-g")
            }
        }
        scm {
            url.set("https://github.com/bl-g/NPlusOne")
            connection.set("scm:git:https://github.com/bl-g/NPlusOne.git")
            developerConnection.set("scm:git:ssh://git@github.com/bl-g/NPlusOne.git")
        }
    }

    // Local publication and ordinary CI builds need no Portal account or signing key.
    if (providers.gradleProperty("centralRelease").orNull == "true") {
        publishToMavenCentral(automaticRelease = false)
        signAllPublications()
    }
}

if (providers.gradleProperty("centralRelease").orNull == "true") {
    signing {
        useGpgCmd()
    }
}
