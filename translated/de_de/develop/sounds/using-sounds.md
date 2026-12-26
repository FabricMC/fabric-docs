---
title: SoundEvents abspielen
description: Lerne, wie man Sound Events abspielt.
authors:
  - JR1811
---

Minecraft hat eine große Auswahl an Sounds, aus denen du wählen kannst. Schau dir die Klasse `SoundEvents` an, um alle von Mojang bereitgestellten SoundEvent Instanzen zu sehen.

## Sounds in deinem Mod verwenden {#using-sounds}

::: important

Stelle sicher, dass du die Methode `playSound()` auf der logischen Serverseite ausführst, wenn du Sounds verwendest!

:::

In diesem Beispiel spielt die Methode `interactLivingEntity()` für ein benutzerdefiniertes interaktives Item einen Plünderer-Sound ab:

<<< @/reference/latest/src/main/java/com/example/docs/item/custom/CustomSoundItem.java#interact

Beachte, wie `playSound()` für eine Instanz von `LivingEntity` aufgerufen wurde.

In diesem anderen Beispiel ruft `useOn()`, um den Sound "Platzieren eines Kupferblock" abzuspielen, die Methode `playSound()` auf der Level-Instanz selbst auf und übergibt dabei einige Argumente mehr als zuvor. Da dieser Sound Teil eines [Block-Sound-Sets](https://minecraft.wiki/w/Block_sound_set_definition) ist, überprüfen wir vor der Wiedergabe dessen Existenz.

<<< @/reference/latest/src/main/java/com/example/docs/item/custom/CustomSoundItem.java#use_on

### SoundEvent und SoundCategory {#soundevent-and-soundcategory}

Das SoundEvent legt fest, welcher Sound abgespielt wird. Du kannst auch [deine eigenen SoundEvents registrieren](./custom), um deinen eigenen Sound einzubinden.

Minecraft hat mehrere Audioregler in den Spieleinstellungen. Das Enum `SoundCategory` wird verwendet, um zu bestimmen, mit welchem Schieberegler die Lautstärke des Sounds eingestellt wird.

### Lautstärke und Tonhöhe {#volume-and-pitch}

Der Lautstärke-Parameter kann ein wenig irreführend sein. Im Bereich von `0.0f - 1.0f` kann die aktuelle Lautstärke des Tons verändert werden. Wenn der Wert größer ist, wird die Lautstärke von `1.0f` verwendet und nur die Reichweite, in der der Ton zu hören ist, wird angepasst. Die Blockdistanz kann grob durch `Lautstärke * 16` berechnet werden.

Der Pitch-Parameter erhöht oder verringert den Wert der Tonhöhe und ändert auch die Dauer des Sounds. Im Bereich von `(0.5f - 1.0f)` wird die Tonhöhe und die Geschwindigkeit verringert, während größere Werte die Tonhöhe und die Geschwindigkeit erhöhen. Werte unter `0.5f` bleiben auf dem Wert der Tonhöhe von `0.5f`.
