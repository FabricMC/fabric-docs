---
title: Loom
description: Documentation for the Fabric Loom Gradle plugin.
authors:
  - Atakku
  - caoimhebyrne
  - Daomephsta
  - JamiesWhiteShirt
  - Juuxel
  - kb-1000
  - modmuss50
  - SolidBlock-cn
resources:
  https://github.com/fabricMC/fabric-loom: Source Code for Fabric Loom
---

Fabric Loom, or just Loom for short, is a [Gradle](https://gradle.org/) plugin for development of mods in the Fabric ecosystem.

Loom provides utilities to install Minecraft and mods in a development environment so that you can link against them with respect to Minecraft obfuscation and its differences between distributions and versions. It also provides run configurations for use with Fabric Loader, Mixin compile processing and utilities for Fabric Loader's jar-in-jar system.

Loom supports _all_ versions of Minecraft, even those not officially supported by Fabric API, because it is version-independent.

::: warning IMPORTANT

This page is a reference of all options and features of Loom. If you are just getting started, please read the [Introduction to Fabric](../).

:::

## Plugin IDs {#plugin-ids}

Loom uses multiple different plugin IDs:

- `net.fabricmc.fabric-loom`, for non-obfuscated versions (Minecraft 26.1 or newer)
- `net.fabricmc.fabric-loom-remap`, for obfuscated versions (Minecraft 1.21.11 or older)
- `fabric-loom` (legacy), only supported for backwards compatibility with obfuscated versions. Use `net.fabricmc.fabric-loom-remap` instead
- `net.fabricmc.fabric-loom-companion`, in advanced multi-project setups. Read more about [Sub Projects](./classpath-groups#multi-project)

## Depending on Subprojects {#subprojects}

When setting up a multi-project build, you may want to depend on another subproject.
You can do this using a `project(...)` call, though the arguments depend on the type of environment in use.

### Depending on Non-Remapped Subprojects {#depending-on-non-remapped-subprojects}

For non-remapping Loom, we will pass the path to the subproject but delimited with colons.

For example, a project located at `/examples/hello-world` can be referenced like this:

```gradle
dependencies {
 implementation project(":examples:hello-world")
}
```

### Depending on Remapped Subprojects {#depending-on-remapped-subprojects}

With remapping Loom, project output is remapped to intermediary by default. This results in intermediary
names being exposed to the dependent project.

To avoid this, we specify the `namedElements` configuration and retrieve the project output without remapping:

```gradle
dependencies {
 implementation project(path: ":examples:hello-world", configuration: "namedElements")
}
```

### Depending on Split Sources {#depending-on-split-sources}

If you are using [split source sets](#split-sources) in a multi-project build, you will also need to add a dependency for the other project's client source set.

```gradle
dependencies {
 clientImplementation this.project(":name").sourceSets.client.output
}
```

## Split Client & Common Code {#split-sources}

For years, a common source of server crashes had been mods accidentally calling client-only code when installed on a server. Newer Loom and Loader versions provide an option to require all client code to be moved into its own source set. This is to stop the problem at compile time, but the build will still result in a single jar file which works on either side.

The following snippet from a `build.gradle` file shows how you can enable this for your mod:

<<< @/reference/build.gradle#split_sources

As your mod will now be split across two source sets, you will need to use the new DSL to define your mod's source sets. This enables Fabric Loader to group your mod's classpath together. This is also useful for some other complex multi-project setups.

Minecraft 1.18 (1.19 recommended), Loader 0.14 and Loom 1.0 or later are required to split the client and common code.

## Resolving Issues {#issues}

Loom and/or Gradle can sometimes fail due to corrupted cache files. Running `./gradlew build --refresh-dependencies` will force Gradle and Loom to re-download and recreate all files. This may take a few minutes, but is usually enough to resolve cache-related issues.

## Development Environment Setup {#setup}

Loom is designed to work out-of-the-box, by simply setting up a workspace in your IDE. It does quite a few things behind the scenes to create a development environment with Minecraft:

- Downloads the client and server jar from official channels for the configured version of Minecraft
- Merges the client and server jar to produce a merged jar with `@Environment` and `@EnvironmentInterface` annotations
- Downloads the configured mappings
- Remaps the merged jar with intermediary mappings to produce an intermediary jar
- Remaps the merged jar with Yarn mappings to produce a mapped jar
- Optional: Decompiles the mapped jar to produce a mapped sources jar and linemap, and applies the linemap to the mapped jar
- Adds Minecraft dependencies
- Downloads Minecraft assets
- Processes and includes mod-augmented dependencies

## Caches {#caches}

- `${GRADLE_USER_HOME}/caches/fabric-loom`: The user cache, a cache shared by all Loom projects for a user. Used to cache Minecraft assets, jars, merged jars, intermediary jars and mapped jars
- `.gradle/loom-cache`: The root project persistent cache, a cache shared by a project and its subprojects. Used to cache remapped mods, as well as generated included mod jars
- `**/build/loom-cache`: The (sub)projects' build cache

## Dependency Configurations {#configurations}

- `minecraft`: Defines the version of Minecraft to be used in the development environment
- `mappings`: Defines the mappings to be used in the development environment
- `modImplementation`, `modApi` and `modRuntime`: Augmented variants of `implementation`, `api` and `runtime` which remap mod dependencies to match the mappings in the development environment and remove nested jars. When not using mappings, use the default `implementation`, `api` and `runtime`
- `include`: Declares a dependency that should be included as a jar-in-jar in the final mod output. This dependency configuration is not transitive. For non-mod dependencies, Loom will generate a mod jar with a `fabric.mod.json` using the mod ID for the name, and the same version

::: info

Dependencies declared with `include` are added to `remapJar` in remapping Loom, or to `jar` in non-remapping Loom respectively. Because of this, jar tasks from other plugins (such as `shadowJar`) will not include these dependencies by default.

:::

## Default Configuration {#configuration}

- Applies the following plugins: `java`, `eclipse`
- Adds the following Maven repositories: [Fabric](https://maven.fabricmc.net/), [Mojang](https://libraries.minecraft.net/) and Maven Central
- Configures the `eclipse` task to be finalized by the `genEclipseRuns` task
- If an `.idea` folder exists in the root project, downloads assets (if not up-to-date) and installs run configurations in `.idea/runConfigurations`
- Adds `net.fabricmc:fabric-mixin-compile-extensions` and its dependencies with the `annotationProcessor` dependency configuration
- Configures all non-test JavaCompile tasks with configurations for the Mixin annotation processor
- Configures the `remapJar` task to output a JAR with the same name as the `jar` task output, then adds a "dev" classifier to the `jar` task
- Configures the `remapSourcesJar` task to process the `sourcesJar` task output if the task exists
- Adds the `remapJar` task and the `remapSourcesJar` task as dependencies of the `build` task
- Configures the `remapJar` task and the `remapSourcesJar` task to add their outputs as `archives` artifacts when executed
- For each MavenPublication (from the `maven-publish` plugin), manually appends dependencies to the POM for mod-augmented dependency configurations, provided the dependency configuration has a Maven scope

All run configurations have the run directory `${projectDir}/run` and the VM argument `-Dfabric.development=true`. The main classes for run configurations are usually defined by a `fabric-installer.json` file in the root of Fabric Loader's JAR file when it is included as a mod dependency, but the file can be defined by any mod dependency. If no such file is found, the main classes default to `net.fabricmc.loader.launch.knot.KnotClient` and `net.fabricmc.loader.launch.knot.KnotServer`.
