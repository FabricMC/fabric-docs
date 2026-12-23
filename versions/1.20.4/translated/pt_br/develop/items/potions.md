---
title: Poções
description: Aprenda a adicionar poções customizadas para vários efeitos de estado.
authors:
  - dicedpixels
  - Drakonkinst
  - PandoricaVi

search: false
---

Poções são consumíveis que concedem efeitos a uma entidade. Um jogador pode preparar poções usando um Suporte de Poções ou obtê-las como itens através de várias outras mecânicas do jogo.

## Poções Personalizadas

Adicionar uma poção é um processo similar ao de adicionar um item. Você criará uma instância de sua poção e a registrará chamando `PotionBrewing.addMix`.

:::info
Quando o Fabric API está presente, `PotionBrewing.addMix` se torna acessível através de um Acess Widener.
:::

### Criando a Poção

Vamos começar declarando um campo para armazenar sua instância de `Potion`. Utilizaremos a classe inicializadora diretamente para segurar isso.

@[code lang=java transclude={18-27}](@/reference/1.20.4/src/main/java/com/example/docs/potion/ExampleModPotions.java)

Passamos uma instância de `MobEffectInstance`, que leva 3 parâmetros:

- `MobEffect type` - Um efeito. Usamos nosso efeito personalizado aqui. Você também pode acessar efeitos vanilla através de `net.minecraft.entity.effect.MobEffects`.
- `int duration` - Duração do efeito em ticks do jogo.
- `int amplifier` - Um amplificador para o efeito. Por exemplo, Pressa II teria um amplificador de 1.

:::info
Para criar seu próprio efeito, consulte o guia de [Efeitos](../entities/effects).
:::

### Registrando a Poção

No nosso inicializador, chamamos `PotionBrewing.addMix`.

@[code lang=java transclude={30-30}](@/reference/1.20.4/src/main/java/com/example/docs/potion/ExampleModPotions.java)

`addMix` leva 3 parâmetros:

- `Potion input` - A poção inicial. Normalmente isso pode ser uma Garrafa de Água ou uma Poção Estranha.
- `Item item` - O item que é o ingrediente principal da poção.
- `Potion output` - A poção resultante.

Se você usa a Fabric API, o invocador de mixin não é necessário e uma chamada direta do `PotionBrewing.addMix` pode ser feita.

O exemplo completo:

@[code lang=java transcludeWith=:::1](@/reference/1.20.4/src/main/java/com/example/docs/potion/ExampleModPotions.java)

Assim que registrada, você pode preparar uma poção Tater usando uma batata.

![Efeito no inventário do jogador](/assets/develop/tater-potion.png)

:::info Registrando Poções usando um `Ingredient`

Com ajuda do Fabric API, é possível registrar uma poção usando um `Ingredient` em vez de um `Item` usando `net.fabricmc.fabric.api.registry.FabricPotionBrewing`.
:::

### Registrando a Poção Sem o Fabric API

Sem o Fabric API, `PotionBrewing.addMix` será privado. Para acessar este método, use o seguinte invocador de mixin ou use um Acess Widener.

@[code lang=java transcludeWith=:::1](@/reference/1.20.4/src/main/java/com/example/docs/mixin/potion/BrewingRecipeRegistryInvoker.java)
