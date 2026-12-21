---
title: 播放声音
description: 学习如何播放声音事件（SoundEvent）。
authors:
  - JR1811
---

Minecraft 有大量的声音供您选择。查看 `SoundEvents` 类以查看 Mojang 提供的所有原版声音事件实例。

## 在您的模组中使用声音{#using-sounds}

::: important

使用声音时请确保在逻辑服务端执行 `playSound()` 方法。

:::

在此示例中，自定义交互物品的 `interactLivingEntity()` 方法会播放掠夺者音效：

<<< @/reference/latest/src/main/java/com/example/docs/item/custom/CustomSoundItem.java#interact

注意 `playSound()` 是如何在 `LivingEntity` 的实例上调用的。

在另一个示例中，为了播放“放置铜块”音效，`useOn()` 在关卡实例本身上调用 `playSound()` 方法，并传入比之前更多的参数。由于此音效是[方块音效集](https://zh.minecraft.wiki/w/%E6%96%B9%E5%9D%97%E9%9F%B3%E6%95%88%E9%9B%86%E5%AE%9A%E4%B9%89%E6%A0%BC%E5%BC%8F)的一部分，我们将在播放前检查其是否存在。

<<< @/reference/latest/src/main/java/com/example/docs/item/custom/CustomSoundItem.java#use_on

### 声音事件与声音组（SoundCategory） {#soundevent-and-soundcategory}

声音事件定义了播放哪个声音。播放声音事件（SoundEvent） 声音事件定义了播放哪个声音。 您也可以[注册您自己的声音事件](./custom)以包含您自己的声音。

Minecraft 在游戏设置中有多个音频滑块。 `SoundCategory` 枚举类用于确定哪个滑块可以调整您声音的音量。

### 音量和音调 {#volume-and-pitch}

音量参数可能有些误导。在 `0.0f - 1.0f` 的范围内可以改变声音的实际音量。如果数字大于这个范围，将使用 `1.0f` 的音量，并且仅调整声音能听到的距离。通过 `volume * 16` 可以粗略算出方块距离。

音高参数会增加或减少音高数值，还会改变声音的持续时间。在 `(0.5f - 1.0f)` 范围内，音高和速度会减小，而较大的数字会增加音高和速度。 `0.5f` 以下的数字将保持 `0.5f`。
