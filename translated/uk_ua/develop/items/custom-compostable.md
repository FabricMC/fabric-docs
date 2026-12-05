---
title: Власні компостовані предмети
description: Дізнайтеся, як створити власні компостовані предмети.
authors:
  - its-miroma
  - NotNightSky
---

Компостовані предмети — це ті, що перетворюються на кісткове борошно, коли їх поміщають у компостер. Погляньмо, як можна створити власний компостований предмет.

## Створення предмета {#creating-the-item}

Створімо компостований предмет під назвою «Bone Marrow». Для початку, як зазвичай, [створюємо предмет](./first-item), а потім додаємо до нього компонент `Compostable` — або безпосередньо через `.component`, або за допомогою допоміжного методу `.compostable`, якщо ви посилаєтеся на `ResourceKey<ContextIntProvider>`:

<<< @/reference/latest/src/main/java/com/example/docs/item/ModItemIds.java#bone_marrow_resource

<<< @/reference/latest/src/main/java/com/example/docs/item/ModItems.java#bone_marrow

Або ж, якщо ми не самі реєструємо предмет, можна скористатися подією `DefaultItemComponentEvents.MODIFY` з Fabric API Предметів:

<<< @/reference/latest/src/main/java/com/example/docs/item/ModItems.java#compostable_item

І звісно ж, не забудьте додати текстуру, переклад, у вкладку режиму творчости й усе таке. Ось приклад текстури:

<DownloadEntry visualURL="/assets/develop/items/bone_marrow_big.png" downloadURL="/assets/develop/items/bone_marrow.png">Текстура</DownloadEntry>

Ось як це виглядає під час використання в компостері:

![Використання Bone Marrow як компост](/assets/develop/items/using_bone_marrow.webm)
