---
title: Портування до 26.4
description: Посібник з портування до 26.4, останньої версії Minecraft.
authors:
  - cassiancc
  - ChampionAsh5357
resources:
  https://fabricmc.net/2026/09/15/263.html: Fabric для Minecraft 26.4
  https://minecraft.wiki/w/Java_Edition_26.4: Java Edition 26.4 — Вікі Minecraft
  https://docs.neoforged.net/primer/docs/26.4/: Праймери міграції 26.3 -> 26.4 від ChampionAsh5357
---

Minecraft — це гра, яка постійно розвивається, нові версії змінюють гру таким чином, що впливає на розробників модів. Ця стаття охоплює загальні кроки, які можна виконати, щоб оновити свій мод до найновішої стабільної версії Minecraft.

::: info

Тут обговорюється міграція з **26.3** до **26.4**. Якщо ви шукаєте іншу міграцію, перейдіть до цільової версії за допомогою спадного меню у верхньому правому куті.

:::

## Оновлення скриптів збірки {#build-script}

Почніть з оновлення `gradle/wrapper/gradle-wrapper.properties`, `gradle.properties` і `build.gradle` вашого мода до останніх версій. Якщо у вас виникли проблеми, подумайте про [приклад мода Fabric](https://github.com/FabricMC/fabric-example-mod/tree/26.4).

1. Оновіть Gradle до останньої версії, виконавши таку команду: `./gradlew wrapper --gradle-version latest`
2. Оновіть Minecraft, Завантажувач Fabric, Fabric Loom і Fabric API у `gradle.properties` (рекомендовано) або `build.gradle`. Знайдіть рекомендовані версії компонентів Fabric на [сайті розробки Fabric](https://fabricmc.net/develop/).
3. Оновіть Gradle за допомогою кнопки оновлення у верхньому правому куті IntelliJ IDEA. Якщо цю кнопку не видно, ви можете примусово очистити кеші, запустивши `./gradlew --refresh-dependencies`.

## Оновлення коду {#porting-guides}

Після оновлення сценарію збірки до версії 26.4 ви можете переглянути свій мод і оновити будь-який змінений код, щоб зробити його сумісним зі знімком.

- [Fabric для Minecraft 26.4 у блозі Fabric](https://fabricmc.net/2026/12/08/264.html) містить пояснення високого рівня змін, внесених у Fabric API у 26.4.
- [_Minecraft: Java Edition 26.4_ у блозі Minecraft](https://www.minecraft.net/en-us/article/minecraft-java-edition-26-4) є офіційним оглядом функцій, представлених у 26.4.
- [_Java Edition 26.4_ на Вікі Minecraft](https://minecraft.wiki/w/Java_Edition_26.4) — це неофіційний короткий виклад умісту оновлення.
- [Праймер NeoForge міграції мода Minecraft із версії 26.3 -> 26.4](https://docs.neoforged.net/primer/docs/26.4/) охоплює процес переходу з версії 26.3 на 26.4, зосереджуючись виключно на змінах у стандартному коді.
