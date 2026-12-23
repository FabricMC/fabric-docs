---
title: Befehlsargumente
description: Lerne, wie man Befehle mit komplexen Parametern erstellt.
authors:
  - cassiancc
---

Parameter werden in den meisten Befehlen verwendet. Manchmal sind sie optional, das heißt, wenn du diesen Parameter nicht angibst, wird der Befehl dennoch ausgeführt. Ein Knoten kann mehrere Argumente haben, aber beachte, dass dabei das Risiko von
Mehrdeutigkeiten besteht, das vermieden werden sollte.

<<< @/reference/latest/src/main/java/com/example/docs/command/ExampleModCommands.java#command_with_arg{3}

<<< @/reference/latest/src/main/java/com/example/docs/command/ExampleModCommands.java#execute_command_with_arg

In diesem Fall musst du nach dem Befehlstext `/command_with_arg` eine ganze Zahl eingeben. Wenn du zum Beispiel `/command_with_arg 3` ausführst, erhältst du eine Rückmeldungsnachricht:

```text
Aufruf von /command_with_arg mit Wert = 3
```

Wenn du `/command_with_arg` ohne Argumente eingibst, kann der Befehl nicht korrekt geparst werden.

Dann fügen wir ein optionales zweites Argument hinzu:

<<< @/reference/latest/src/main/java/com/example/docs/command/ExampleModCommands.java#command_with_two_args{3,5}

<<< @/reference/latest/src/main/java/com/example/docs/command/ExampleModCommands.java#execute_command_with_two_args

Jetzt kannst du eine oder zwei ganze Zahlen eingeben. Wenn du eine ganze Zahl eingibst, wird ein Feedback-Text mit einem einzigen Wert ausgegeben. Wenn du zwei Ganzzahlen angibst, wird ein Feedback-Text mit zwei Werten ausgegeben.

Du kannst es unnötig finden, ähnliche Ausführungen zweimal anzugeben. Daher können wir eine Methode erstellen, die in beiden Ausführungen verwendet wird.

<<< @/reference/latest/src/main/java/com/example/docs/command/ExampleModCommands.java#command_with_common_exec{4,6}

<<< @/reference/latest/src/main/java/com/example/docs/command/ExampleModCommands.java#execute_common

## Benutzerdefinierte Argumente {#custom-arguments}

Wenn Vanilla nicht das von dir benötigte Argument hat, kannst du dein eigenes erstellen. Dazu musst du eine Klasse erstellen, die von dem Interface `SerializableArgument<T>` erbt, wobei `T` der Typ des Arguments ist.

Du musst die Methode `parse` implementieren, die den String der Eingabe in den gewünschten Typ parst, sowie die Methode `type`, die einen Codec bereitstellt, mit dem das Argument serialisiert wird.

Du kannst zum Beispiel ein Argument erstellen, das eine `BlockPos` aus einem String mit dem folgenden Format parst: `{x, y, z}`

<<< @/reference/latest/src/main/java/com/example/docs/command/BlockPosArgument.java#custom_argument_types

### Benutzerdefinierte Argumente registrieren {#registering-custom-argument-types}

::: warning

Du musst das benutzerdefinierte Argument sowohl im Server als auch im Client registrieren, sonst wird der Befehl nicht funktionieren!

:::

Du kannst dein benutzerdefiniertes Argument in der Methode `onInitialize` deines [Mod-Initialisierers](../getting-started/project-structure#entrypoints) registrieren.

<<< @/reference/latest/src/main/java/com/example/docs/command/ExampleModCommands.java#register_custom_arg

### Benutzerdefinierte Argumente verwenden {#using-custom-arguments}

Wir können unser benutzerdefiniertes Argument in einem Befehl verwenden, indem wir eine Instanz davon an die Methode `.argument` im Builder des Befehls übergeben.

<<< @/reference/latest/src/main/java/com/example/docs/command/ExampleModCommands.java#custom_arg_command{3}

<<< @/reference/latest/src/main/java/com/example/docs/command/ExampleModCommands.java#execute_custom_arg_command{2}

Durch das Ausführen des Befehls, können wir testen, ob das Argument funktioniert oder nicht:

![Ungültiges Argument](/assets/develop/commands/custom-arguments_fail.png)

![Gültiges Argument](/assets/develop/commands/custom-arguments_valid.png)

![Ergebnis des Befehls](/assets/develop/commands/custom-arguments_result.png)
