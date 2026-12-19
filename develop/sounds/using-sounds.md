---
title: Playing Sounds
description: Learn how to play sound events.
authors:
  - JR1811
---

Minecraft has a big selection of sounds which you can choose from. Check out the `SoundEvents` class to view all the vanilla sound event instances that Mojang has provided.

## Using Sounds in Your Mod {#using-sounds}

::: important

Make sure to execute the `playSound()` method on the logical server side when using sounds!

:::

In this example, the `interactLivingEntity()` method for a custom interactive item plays a pillager sound:

<<< @/reference/latest/src/main/java/com/example/docs/item/custom/CustomSoundItem.java#interact

Notice how `playSound()` was called on an instance of `LivingEntity`.

In this other example, to play the "placing copper block" sound `useOn()` calls the `playSound()` method on the level instance itself, passing a few more arguments than before. Because this sound is part of a [block sound set](https://minecraft.wiki/w/Block_sound_set_definition), we'll check its existence before playing it.

<<< @/reference/latest/src/main/java/com/example/docs/item/custom/CustomSoundItem.java#use_on

### SoundEvent and SoundCategory {#soundevent-and-soundcategory}

The SoundEvent defines which sound will be played. You can also [register your own SoundEvents](./custom) to include your own sound.

Minecraft has several audio sliders in the in-game settings. The `SoundCategory` enum is used to determine which slider will adjust your sound's volume.

### Volume and Pitch {#volume-and-pitch}

The volume parameter can be a bit misleading. In the range of `0.0f - 1.0f` the actual volume of the sound can be changed. If the number gets bigger than that, the volume of `1.0f` will be used and only the distance, in which your sound can be heard, gets adjusted. The block distance can be roughly calculated by `volume * 16`.

The pitch parameter increases or decreases the pitch value and also changes the duration of the sound. In the range of `(0.5f - 1.0f)` the pitch and the speed gets decreased, while bigger numbers will increase the pitch and the speed. Numbers below `0.5f` will stay at the pitch value of `0.5f`.
