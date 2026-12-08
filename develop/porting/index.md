---
title: Porting to 26.4
description: Guidelines for porting to Minecraft 26.4, the latest version of Minecraft.
authors:
  - cassiancc
  - ChampionAsh5357
resources:
  https://fabricmc.net/2026/09/15/263.html: Fabric for Minecraft 26.4
  https://minecraft.wiki/w/Java_Edition_26.4: Java Edition 26.4 - Minecraft Wiki
  https://docs.neoforged.net/primer/docs/26.4/: ChampionAsh5357's 26.3 -> 26.4 Migration Primers
---

Minecraft is a game that's constantly evolving, with new versions changing the game in ways that affect modders. This article covers the general steps one might follow to update their mod to the newest stable version of Minecraft.

::: info

These docs discuss migrating from **26.3** to **26.4**. If you're looking for another migration, switch to the target version by using the dropdown in the top-right corner.

:::

## Updating the Build Script {#build-script}

Start by updating your mod's `gradle/wrapper/gradle-wrapper.properties`, `gradle.properties`, and `build.gradle` to the latest versions. If you run into trouble, consider referencing the [Fabric Example Mod](https://github.com/FabricMC/fabric-example-mod/tree/26.4).

1. Update Gradle to the latest version by running the following command: `./gradlew wrapper --gradle-version latest`
2. Bump Minecraft, Fabric Loader, Fabric Loom and Fabric API, either in `gradle.properties` (recommended) or in `build.gradle`. Find the recommended versions of the Fabric components on the [Fabric Develop site](https://fabricmc.net/develop/).
3. Refresh Gradle by using the refresh button in the top-right corner of IntelliJ IDEA. If this button is not visible, you can force caches to be cleared by running `./gradlew --refresh-dependencies`.

## Updating the Code {#porting-guides}

After the build script has been updated to 26.4, you can now go through your mod and update any code that has changed to make it compatible with the snapshot.

- [Fabric for Minecraft 26.4 on the Fabric blog](https://fabricmc.net/2026/12/08/264.html) contains a high-level explanation of the changes made to Fabric API in 26.4.
- [_Minecraft: Java Edition 26.4_ on the Minecraft blog](https://www.minecraft.net/en-us/article/minecraft-java-edition-26-4) is the official overview of the features introduced in 26.4.
- [_Java Edition 26.4_ on the Minecraft Wiki](https://minecraft.wiki/w/Java_Edition_26.4) is an unofficial summary of the contents of the update.
- [NeoForge's _Minecraft 26.3 -> 26.4 Mod Migration Primer_](https://docs.neoforged.net/primer/docs/26.4/) covers migrating from 26.3 to 26.4, focusing only on vanilla code changes.

<!---->
