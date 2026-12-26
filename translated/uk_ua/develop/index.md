---
title: Посібник для розробників
description: Наші посібники для розробників, написані спільнотою, охоплюють багато тем, починаючи від створення мода та налаштування вашого середовища, аж до рендера, роботи в мережі, генерація даних тощо.
authors:
  - IMB11
  - its-miroma
  - itsmiir
authors-nogithub:
  - basil4088
resources:
  https://github.com/FabricMC: Організація FabricMC на GitHub
  https://github.com/FabricMC/fabric-docs/tree/main/reference/latest: ExampleMod, на який посилаються у цій документації
  https://java-programming.mooc.fi/: "Гельсінський університет: МВОК із програмування на Java"
  https://dev.java/learn/: "Група Java Platform в Oracle: Вивчайте Java"
  https://www.codecademy.com/learn/learn-java: "Codecademy: Вивчайте Java"
  https://www.coursera.org/specializations/java-programming: "Університет Дюка (через Coursera): Основи програмування на Java та розробки програмного забезпечення"
  https://www.youtube.com/watch?v=A74TOX803D0: "freeCodeCamp (YouTube): Програмування на Java для початківців"
  https://javabook.mccue.dev/: "Сучасна Java (онлайн-підручник)"
---

<!-- markdownlint-configure-file { no-inline-html: { allowed_elements: [script, ul, li, a ] } } -->

<script setup lang="ts">
import { useData } from "vitepress";

const javaResources = Object.entries(useData().frontmatter.value.resources).slice(2);
</script>

Fabric — це легкий інструментарій модифікації для Minecraft: Java Edition, розроблений, щоб бути простим і легким у використанні. Це дозволяє розробникам застосовувати модифікації («моди») до стандартної гри, додавати нові функції або змінювати наявні механіки.

Ця документація проведе вас через модифікацію за допомогою Fabric, від [створення вашого першого мода](./getting-started/creating-a-project) і [налаштування вашого середовища](./getting-started/setting-up), до складних тем, як-от [рендер](./rendering/basic-concepts), [мережа](./networking), [генерація даних](./data-generation/setup) тощо.

Перегляньте список доступних сторінок на боковій панелі.

::: tip

Якщо вам це знадобиться в будь-який час, повністю робочий мод з усім початковим кодом цієї документації доступний у теці [`/reference` на GitHub](https://github.com/FabricMC/fabric-docs/tree/main/reference/latest).

:::

## Передумови {#prerequisites}

Перш ніж розпочати модифікацію за допомогою Fabric, вам потрібно мати певне розуміння розробки за допомогою Java та об'єктноорієнтованого програмування загалом.

Ось деякі ресурси, які можуть допомогти вам ознайомитися з Java та ООП:

<ul>
  <li v-for="[url, title] in javaResources" :key="url">
    <a :href="url" target="_blank" rel="noreferrer">{{ title }}</a>
  </li>
</ul>

## Що пропонує Fabric? {#what-does-fabric-offer}

Проєкт Fabric зосереджений навколо трьох основних компонентів:

- **Завантажувач Fabric**: гнучкий, незалежний від платформи Завантажувач модів, в основному розроблений для Minecraft: Java Edition
- **Fabric API**: додатковий набір API та інструментів, які розробники модів можуть використовувати під час створення модів
- **Fabric Loom**: плаґін [Gradle](https://gradle.org/), який дозволяє розробникам легко розробляти та налагоджувати моди

### Що пропонує Fabric API? {#what-does-fabric-api-offer}

Fabric API надає широкий набір API, які створюються на основі функціональних можливостей, щоб забезпечити розширену або спрощену розробку.

Наприклад, він надає нові перехоплювачі, події, утиліти, такі як розширювачі транзитивного доступу, доступ до внутрішніх реєстрів, таких як реєстр компостованих предметів, тощо.
