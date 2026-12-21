---
title: Власне паливо
description: Дізнайтеся, як створити власні предмети палива.
authors:
  - its-miroma
  - NotNightSky
---

Паливо — це предмети, які можна використовувати в печі для плавки руди та приготування їжі. Погляньмо, як можна створити власне паливо.

## Створення предмета {#creating-the-item}

Створімо предмет палива під назвою «Quark-Gloun Plasma». Для початку, як зазвичай, [створюємо предмет](./first-item), а потім додаємо до нього компонент `CookingFuel` — або безпосередньо через `.component`, або за допомогою допоміжного методу `.cookingFuel`, якщо ви посилаєтеся на `ResourceKey<ContextIntProvider>`:

<<< @/reference/latest/src/main/java/com/example/docs/item/ModItemIds.java#quark_gluon_plasma_resource

<<< @/reference/latest/src/main/java/com/example/docs/item/ModItems.java#quark_gluon_plasma

Або ж, якщо ми не самі реєструємо предмет, можна скористатися подією `DefaultItemComponentEvents.MODIFY` з Fabric API Предметів:

<<< @/reference/latest/src/main/java/com/example/docs/item/ModItems.java#fuel_item

І звісно ж, не забудьте додати текстуру, переклад, у вкладку режиму творчости й усе таке. Ось приклад текстури:

<DownloadEntry visualURL="/assets/develop/items/quark_gluon_plasma_big.png" downloadURL="/assets/develop/items/quark_gluon_plasma.png">Текстура</DownloadEntry>

Ось як це виглядає при використанні як паливо в печі:

![Використання Quark-Gluon Plasma як паливо](/assets/develop/items/fuel_in_furnace.webm)
