---
title: Riprodurre Suoni
description: Impara come riprodurre eventi sonori.
authors:
  - JR1811
---

Minecraft ha una grande selezione di suoni da cui puoi scegliere. Controlla la classe `SoundEvents` per vedere tutte le istanze di eventi sonori vanilla che Mojang ha predisposto.

## Usare Suoni nella Tua Mod {#using-sounds}

::: important

Assicurati di eseguire il metodo `playSound()` sul lato del server logico quando usi i suoni!

:::

In questo esempio, il metodo `interactLivingEntity()` di un oggetto interattivo personalizzato riproduce un suono di villano:

<<< @/reference/latest/src/main/java/com/example/docs/item/custom/CustomSoundItem.java#interact

Nota che `playSound()` è chiamato su un'istanza di `LivingEntity`.

In quest'altro esempio, per riprodurre il suono "piazzando blocco di rame", `useOn()` chiama `playSound()` dall'istanza del livello stessa, per cui passa un po' di parametri in più. Poiché il suono è parte di un [insieme di suoni di un blocco](https://minecraft.wiki/w/Block_sound_set_definition), controlliamo che esista prima di riprodurlo.

<<< @/reference/latest/src/main/java/com/example/docs/item/custom/CustomSoundItem.java#use_on

### SoundEvent e SoundCategory {#soundevent-and-soundcategory}

Il SoundEvent definisce quale suono verrà riprodotto. Puoi anche [registrare i tuoi SoundEvents](./custom) per includere il tuo suono.

Minecraft ha vari slider audio nelle impostazioni del gioco. L'enum `SoundCategory` è usato per determinare quale slider controllerà il volume del tuo suono.

### Volume e Tono {#volume-and-pitch}

Il parametro volume può causare un po' di confusione. Nell'intervallo `0.0f - 1.0f` il volume reale del suono può essere cambiato. Se il numero diventa più grande di ciò, il volume di `1.0f` verrà usato e soltanto la distanza, nella quale il tuo suono può essere udito, viene cambiata. La distanza in blocchi può essere approssimativamente calcolata come `volume * 16`.

Il parametro pitch alza o abbassa il valore del tono e cambia anche la durata del suono. Nell'intervallo `(0.5f - 1.0f)` il tono e la velocità si abbassano, mentre valori maggiori alzano il tono e la velocità. Numeri al di sotto di `0.5f` rimarranno al valore di tono `0.5f`.
