---
title: Benutzerdefinierte Oberflächen
description: Lerne, wie man benutzerdefinierte Oberflächen für deinen Mod erstellt.
authors:
  - cassiancc
  - IMB11
---

<!---->

::: info

Diese Seite bezieht sich auf normale Oberflächen, nicht auf Menüs - solche, die vom Spieler auf dem Client geöffnet werden, und nicht auf solche, die vom Server verarbeitet werden.

:::

Oberflächen sind im Wesentlichen die grafischen Oberflächen, mit denen der Spieler interagiert, zum Beispiel der Titelbildschirm, der Pausenbildschirm usw.

Du kannst deine eigenen Oberflächen erstellen, um benutzerdefinierte Inhalte, ein benutzerdefiniertes Einstellungsmenü und vieles mehr anzuzeigen.

## Eine Oberfläche erstellen {#creating-a-screen}

Um eine Oberfläche zu erstellen, musst du die Klasse `Screen` erweitern und die Methode `init` überschreiben - optional kannst du auch die Methode `extractRenderState` überschreiben, aber stekke scher die entsprechende Super-Methode aufzurufen, sonst wird der Hintergrund, die Widgets usw. nicht gerendert werden.

Folgendes solltest du beachten:

- Widgets werden nicht im Konstruktor erstellt, weil die Oberfläche zu diesem Zeitpunkt noch nicht initialisiert ist - und bestimmte Variablen, wie `width` (Breite) und `height` (Höhe), sind noch nicht verfügbar oder noch nicht genau.
- Die `init`-Methode wird aufgerufen, wenn die Oberfläche initialisiert wird, und sie ist der beste Ort, um Widgets zu erstellen.
  - Du kannst Widgets mit der Methode `addRenderableWidget` hinzufügen, die jedes zeichenbare Widget akzeptiert.
- Die Methode `extractRenderState` wird jeden Frame aufgerufen - von dieser Methode aus kannst du auf den GUI-Grafik-Extraktor (der die Position der Maus bereitstellt) zugreifen.

Als Beispiel können wir eine einfache Oberfläche erstellen, der eine Schaltfläche und eine Beschriftung darüber enthält.

<<< @/reference/latest/src/client/java/com/example/docs/rendering/screens/CustomScreen.java#screen

![Benutzerdefinierte Oberfläche 1](/assets/develop/rendering/gui/custom-1-example.png)

## Die Oberfläche öffnen {#opening-the-screen}

Du kannst die Oberfläche mit der Methode `setScreen` von `Gui` öffnen - du kannst dies von vielen Stellen aus tun, wie zum Beispiel einer Tastenbindung, einem Befehl oder einem Client-Paket-Handler.

```java
Minecraft.getInstance().gui.setScreen(
  new CustomScreen(Component.empty())
);
```

## Die Oberfläche schließen {#closing-the-screen}

Wenn du eine Oberfläche schließen möchtest, setze die Oberfläche einfach auf `null`:

```java
Minecraft.getInstance().gui.setScreen(null);
```

Wenn du ausgefallen sein und zum vorherigen Bildschirm zurückkehren willst, kannst du die aktuelle Oberfläche an den `CustomScreen`-Konstruktor übergeben und ihn in einem Feld speichern und ihn dann verwenden, um zum vorherigen Bildschirm zurückzukehren, wenn die Methode `close` aufgerufen wird.

<<< @/reference/latest/src/client/java/com/example/docs/rendering/screens/CustomScreen.java#return_to_previous_screen

Jetzt kannst du beim Öffnen der benutzerdefinierten Oberfläche den aktuellen Bildschirm als zweites Argument übergeben - wenn du also `CustomScreen#close` aufrufst, wird er zur vorherigen Oberfläche zurückkehren.

```java
Screen currentScreen = Minecraft.getInstance().gui.screen();
Minecraft.getInstance().gui.setScreen(
  new CustomScreen(Component.empty(), currentScreen)
);
```
