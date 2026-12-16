---
title: Migrating Mappings
description: Learn how to migrate your mod's obfuscation mappings.
authors:
  - ArduFish
  - asiekierka
  - cassiancc
  - Daomephsta
  - deirn
  - Earthcomputer
  - florensie
  - Friendly-Banana
  - IMB11
  - jamierocks
  - JamiesWhiteShirt
  - liach
  - MildestToucan
  - modmuss50
  - natanfudge
  - Spinoscythe
  - UpcraftLP
authors-nogithub:
  - basil4088
resources:
  https://www.minecraft.net/en-us/article/removing-obfuscation-in-java-edition: Removing Obfuscation in Java Edition - Minecraft.net
  https://fabricmc.net/2025/10/31/obfuscation.html: Removing Obfuscation from Fabric
  ../../404: Tribute to Fabric Yarn (2016-2025)
---

You may wish to migrate from Yarn to Mojang Mappings, or vice versa. Migrating to Mojang Mappings is required to [update your mod to Minecraft 26.1 or above](#whats-going-on-with-mappings).

There are two ways to accomplish this: you can either use the **Loom Gradle Plugin**, or the **Ravel IntelliJ IDEA Plugin**.

Loom offers a semi-automated migration of the mappings through the `migrateMappings` task, but **does not support migrating code written in Kotlin**.

Ravel is a plugin for IntelliJ IDEA that adds a GUI dialog for migration. Unlike Loom however, Ravel also **supports Kotlin**. In addition, Ravel might perform better than Loom for more complex projects since it uses IDE to resolve changes.

::: info

Fabric API used Ravel to migrate from Yarn to Mojang Mappings. See [PR #4690 on the Fabric API repo](https://github.com/FabricMC/fabric/pull/4960).

:::

Neither option is perfect, and you still have to review the results and make manual fixes, especially if migrating Mixins.

<ChoiceComponent :choices="[
  {
    name: 'Loom Gradle Plugin',
    href: './loom',
    icon: 'simple-icons:gradle',
    color: '#4DC9C0',
  },
  {
    name: 'Ravel IntelliJ IDEA Plugin',
    href: './ravel',
    icon: 'simple-icons:intellijidea',
    color: '#FE2857',
  },
]" />

## What's Going On with Mappings? {#whats-going-on-with-mappings}

Historically, Minecraft: Java Edition has made use of obfuscation, which led to the development of obfuscation maps that Fabric Loom uses for modding. There were two choices: either Fabric's own Yarn mappings, or the official Mojang mappings.

Mojang [announced the removal of code obfuscation from Minecraft: Java Edition](https://www.minecraft.net/en-us/article/removing-obfuscation-in-java-edition), and the Fabric Project published [its plan for handling this change](https://fabricmc.net/2025/10/31/obfuscation.html). Minecraft 26.1 is the first release with unobfuscated code, and the Fabric Project does not maintain third-party mappings from that version onward. To update your mod to 26.1 or above, you need to switch to Mojang's mappings first.

## What Are Mappings? {#mappings}

Minecraft: Java Edition was obfuscated from its release until 1.21.11, which means that its code had human-friendly class names like `Creeper` replaced with gibberish like `brc`. In order to easily mod it, Fabric Loom makes use of obfuscation maps: references which translate obfuscated class names, such as `brc`, back to human-friendly names like `CreeperEntity`.

As a Fabric developer, you'll encounter three main sets of names:

- **Intermediary**: The mapping set that was used by compiled Fabric mods for obfuscated releases; for example `brc` may become `class_1548`. The point behind Intermediary is offering a stable set of names across releases, as obfuscated class names change with each new version of Minecraft. This often allows mods built for one version to work on others, as long as the affected parts of the game haven't changed too much.
- **Yarn**: an open-source mapping set developed by Fabric for humans to write mods. Most Fabric mods used Yarn Mappings, as they were the default until Yarn was deprecated in 2025. An example mapping might be `CreeperEntity`.
- **Mojang Mappings**: The game's official obfuscation mappings, released by Mojang in 2019 to aid mod development. Notably, Mojang's obfuscation mappings lack parameter names and Javadocs, which is why some users also layer [Parchment](https://parchmentmc.org/) over the official mappings. An example mapping might be `Creeper`.

Minecraft 26.1 and above are unobfuscated and include parameter names, so there is no need for any obfuscation mappings.
