# NPlusOne Maven plugin
This project is a Maven plugin goal that makes it easier to get started with NPlusOne as a test regression tool.

See the [FAQ](https://bl-g.github.io/NPlusOne/) for info on its configuration.

## Building from source

This is a standalone Maven project. From the repository root, install its shared library dependency, then build and install the plugin:

```shell
./gradlew :nplusone-common:publishToMavenLocal
./nplusone-plugin-maven/mvnw -f nplusone-plugin-maven/pom.xml install
```

On Windows, use `gradlew.bat` and `nplusone-plugin-maven\mvnw.cmd`.
The root `./gradlew build` builds the Gradle modules; the Maven plugin is built separately.
