---
title: Аргументи команд
description: Дізнайтеся, як створювати команди зі складними аргументами.
authors:
  - cassiancc
---

Аргументи використовуються в більшості команд. Іноді вони можуть бути необов’язковими, тобто якщо ви не надасте аргумент, команда також буде виконана. Один нод може мати кілька аргументів, але майте на увазі, що існує можливість двозначність, якої слід уникати.

<<< @/reference/latest/src/main/java/com/example/docs/command/ExampleModCommands.java#command_with_arg{3}

<<< @/reference/latest/src/main/java/com/example/docs/command/ExampleModCommands.java#execute_command_with_arg

У цьому випадку після тексту команди `/command_with_arg` слід ввести ціле число. Наприклад, якщо ви
запустіть `/command_with_arg 3`, ви отримаєте повідомлення зворотного зв'язку:

```text
Викликається /command_with_arg зі значенням = 3
```

Якщо ввести `/command_with_arg` без аргументів, команду неможливо правильно проаналізувати.

Потім ми додаємо необов'язковий другий аргумент:

<<< @/reference/latest/src/main/java/com/example/docs/command/ExampleModCommands.java#command_with_two_args{3,5}

<<< @/reference/latest/src/main/java/com/example/docs/command/ExampleModCommands.java#execute_command_with_two_args

Зараз ви можете написати одне або два цілих числа. Якщо ви надаєте одне число — відповідь з одним значенням буде надрукована. Якщо ви надаєте два чиста — відповідь з двома значеннями буде надрукована.

Ви можете вважати непотрібним вказувати подібні виконання двічі. Таким чином, ми можемо створити метод, який буде використовуватися в
обидва виконання.

<<< @/reference/latest/src/main/java/com/example/docs/command/ExampleModCommands.java#command_with_common_exec{4,6}

<<< @/reference/latest/src/main/java/com/example/docs/command/ExampleModCommands.java#execute_common

## Власні аргументи {#custom-arguments}

Якщо в грі не має потрібного аргументу, ви можете створити свій власний. Для цього потрібно створити клас, який успадковує інтерфейс `SerializableArgument<T>`, де `T` — це тип аргументу.

Вам потрібно буде реалізувати метод `parse`, який розбиратиме вхідний рядок і перетворюватиме його на потрібний тип, а також метод `type`, який надає кодек для серіалізації аргументу.

Наприклад, ви можете створити аргумент, який аналізує `BlockPos` із рядка в такому форматі: `{x, y, z}`

<<< @/reference/latest/src/main/java/com/example/docs/command/BlockPosArgument.java#custom_argument_types

### Реєстрація власних аргументів {#registering-custom-argument-types}

::: warning

Вам потрібно зареєструвати власний аргумент як на сервері, так і на клієнті, інакше команда не працюватиме!

:::

Ви можете зареєструвати власний аргумент у методі `onInitialize` [ініціалізатора вашого мода](../getting-started/project-structure#entrypoints).

<<< @/reference/latest/src/main/java/com/example/docs/command/ExampleModCommands.java#register_custom_arg

### Використання власних аргументів {#using-custom-arguments}

Ми можемо використовувати наш власний аргумент в команді, передавши його екземпляр у метод `.argument` у конструкторі команд.

<<< @/reference/latest/src/main/java/com/example/docs/command/ExampleModCommands.java#custom_arg_command{3}

<<< @/reference/latest/src/main/java/com/example/docs/command/ExampleModCommands.java#execute_custom_arg_command{2}

Виконуючи команду, ми можемо перевірити, чи працює аргумент:

![Недійсний аргумент](/assets/develop/commands/custom-arguments_fail.png)

![Дійсний аргумент](/assets/develop/commands/custom-arguments_valid.png)

![Результат команди](/assets/develop/commands/custom-arguments_result.png)
