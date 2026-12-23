---
title: Geração de Modelo de Item
description: Um guia para gerar modelos de itens via datagen.
authors:
  - CelDaemon
  - Fellteros
  - skycatminepokie
  - VatinMc
resources:
  https://github.com/FabricMC/fabric/blob/1.21.11/fabric-data-generation-api-v1/src/: Testes de Exemplo do Fabric API
---

<!---->

:::info PRÉ-REQUISITOS

Tenha certeza que você completou a [configuração do datagen](./setup) e criou o seu [primeiro item](../items/first-item).

:::

Para cada modelo de item que gerarmos, precisaremos criar dois arquivos JSON separados:

1. Um **modelo de item**, que defina as texturas, a rotação e a aparência geral do item. Esse vai no diretório `generated/assets/example-mod/models/item`.
2. Um **item do cliente**, que define qual modelo deve ser usado baseado em vários critérios, como os componentes, as interações, etc. Esse vai no diretório `generated/assets/example-mod/items`.

## Configuração {#setup}

Primeiro, nós precisaremos criar o nosso model provider.

::: tip

Você pode reutilizar o `FabricModelProvider` criado na [Geração de Modelo de Bloco](./block-models#setup).

:::

Crie uma classe que estenda `FabricModelProvider` e implemente os seguintes métodos abstratos: `generateBlockStateModels` e `generateItemModels`.
Então, crie um construtor que combine com o `super`.

<<< @/reference/latest/src/client/java/com/example/docs/datagen/ExampleModModelProvider.java#provider

Registre essa classe em seu `DataGeneratorEntrypoint` dentro do método `onInitializeDataGenerator`.

<<< @/reference/latest/src/client/java/com/example/docs/datagen/ExampleModDataGenerator.java#datagen_models_register

## Modelos de Itens Integrados {#built-in}

Para modelos de itens, usaremos o método `generateItemModels`. O parâmetro `ItemModelGenerators itemModelGenerator` é responsável por gerar os modelos de itens e também contém métodos para isso.

Aqui está uma referência dos métodos de geração de itens mais comuns.

### Simples {#simple}

Modelos de itens simples são o padrão e também são o que a maioria dos itens do Minecraft usam. O seu modelo parente é `GENERATED`. Eles usam suas texturas 2D no inventário e são renderizados em 3D dentro do jogo. Botes, velas e corantes são exemplos disso.

::: tabs

== Código Fonte

<<< @/reference/latest/src/client/java/com/example/docs/datagen/ExampleModModelProvider.java#generated

== Item do Cliente

`generated/assets/example-mod/items/ruby.json`

<<< @/reference/latest/src/main/generated/assets/example-mod/items/ruby.json

== Modelo do Item

`generated/assets/example-mod/models/item/ruby.json`

<<< @/reference/latest/src/main/generated/assets/example-mod/models/item/ruby.json

Você pode encontrar os valores padrões exatos para a rotação, escala e posicionamento do modelo no [arquivo `generated.json` dos recursos do Minecraft[(https://mcasset.cloud/1.21.11/assets/minecraft/models/item/generated.json).

== Textura

<DownloadEntry visualURL="/assets/develop/data-generation/item-model/ruby_big.png" downloadURL="/assets/develop/data-generation/item-model/ruby.png">Textura de Ruby</DownloadEntry>

:::

### Empunhados {#handheld}

Modelos de itens empunhados são geralmente usados por ferramentas e armas (machados, espadas, tridentes). Eles são rotacionados e posicionados de maneira levemente diferente dos modelos simples para parecer mais naturais na mão.

::: tabs

== Código Fonte

<<< @/reference/latest/src/client/java/com/example/docs/datagen/ExampleModModelProvider.java#guidite_axe

== Item do Cliente

`generated/assets/example-mod/items/guidite_axe.json`

<<< @/reference/latest/src/main/generated/assets/example-mod/items/guidite_axe.json

== Modelo do Item

`generated/assets/example-mod/models/item/guidite_axe.json`

<<< @/reference/latest/src/main/generated/assets/example-mod/models/item/guidite_axe.json

Você pode encontrar os valores padrões exatos para a rotação, escala e posicionamento do modelo no [arquivo `handheld.json` dos recursos do Minecraft](https://mcasset.cloud/1.21.11/assets/minecraft/models/item/handheld.json).

== Textura

<DownloadEntry visualURL="/assets/develop/data-generation/item-model/guidite_axe_big.png" downloadURL="/assets/develop/data-generation/item-model/guidite_axe.png">Textura de Machado de Guidite</DownloadEntry>

:::

### Coloríveis {#dyeable}

O método para itens coloríveis gera um modelo de item simples e um item do cliente que especifica a tonalidade da cor. Este método requer um valor decimal de cor padrão, usado quando o item não está tingido. O valor para o couro é `0xFFA06540`.

:::: tabs

== Código Fonte

<<< @/reference/latest/src/client/java/com/example/docs/datagen/ExampleModModelProvider.java#dyeable

:::warning IMPORTANTE

Você precisa criar um [`DyeRecipe`](./recipes#dye-recipes) para que o seu item possa ser tingido no seu inventário!

:::

== Item do Cliente

`generated/assets/example-mod/items/leather_gloves.json`

<<< @/reference/latest/src/main/generated/assets/example-mod/items/leather_gloves.json

== Modelo do Item

`generated/assets/example-mod/models/item/leather_gloves.json`

<<< @/reference/latest/src/main/generated/assets/example-mod/models/item/leather_gloves.json

== Textura

<DownloadEntry visualURL="/assets/develop/data-generation/item-model/leather_gloves_big.png" downloadURL="/assets/develop/data-generation/item-model/leather_gloves.png">Textura de Luvas de Couro</DownloadEntry>

== Prévia

![Tingindo luvas de couro](/assets/develop/data-generation/item-model/leather_gloves_dyeing.png)

::::

### Condicional {#conditional}

Próximo, veremos como gerar modelos de itens que mudam o seu visual quando condições específicas, indicado pelo segundo parâmetro `BooleanProperty`, são atendidas. Aqui está algumas delas:

| Propriedade     | Descrição                                                                                                                                          |
| --------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `IsKeybindDown` | Verdadeiro quando uma tecla específica é pressionada.                                                                              |
| `IsUsingItem`   | Verdadeiro quando o item está sendo usado (exemplo: ao usar um escudo).                         |
| `Broken`        | Verdadeiro quando o item tem 0 de durabilidade (exemplo: élitros mudam a textura ao quebrarem). |
| `HasComponent`  | Verdadeiro quando o item possui um certo componente.                                                                               |

O terceiro e o quarto parametro são os modelos a serem usados quando a propriedade é `true` ou `false`, respectivamente.

:::: tabs

== Código Fonte

<<< @/reference/latest/src/client/java/com/example/docs/datagen/ExampleModModelProvider.java#condition

:::warning IMPORTANTE

Para obter o `Identifier` passado em `ItemModelUtils.plainModel()`, sempre use `itemModelGenerator.createFlatItemModel()`, caso contrário, apenas os itens do cliente serão gerados, não os modelos de itens!

:::

== Item do Cliente

`generated/assets/example-mod/items/flashlight.json`

<<< @/reference/latest/src/main/generated/assets/example-mod/items/flashlight.json

== Modelos de Itens

`generated/assets/example-mod/models/item/flashlight.json`

<<< @/reference/latest/src/main/generated/assets/example-mod/models/item/flashlight.json

`generated/assets/example-mod/models/item/flashlight_lit.json`

<<< @/reference/latest/src/main/generated/assets/example-mod/models/item/flashlight_lit.json

== Texturas

<DownloadEntry visualURL="/assets/develop/data-generation/item-model/flashlight_textures_big.png" downloadURL="/assets/develop/data-generation/item-model/flashlight_textures.zip">Texturas de Lanterna</DownloadEntry>

== Prévia

![Lanterna ligando e desligando](/assets/develop/data-generation/item-model/flashlight_turning_on.webm)

::::

### Composto {#composite}

Modelos de itens compostos são compostos por uma ou mais texturas sobrepostas umas às outras. Não há nenhum método vanilla para isto; você deve usar o campo do `itemModelOutput` do `itemModelGenerator`', e chamar `accept()` nele.

::: tabs

== Código Fonte

<<< @/reference/latest/src/client/java/com/example/docs/datagen/ExampleModModelProvider.java#composite

== Item do Cliente

`generated/assets/example-mod/items/enhanced_hoe.json`

<<< @/reference/latest/src/main/generated/assets/example-mod/items/enhanced_hoe.json

== Modelos de Itens

`generated/assets/example-mod/models/item/enhanced_hoe.json`

<<< @/reference/latest/src/main/generated/assets/example-mod/models/item/enhanced_hoe.json

`generated/assets/example-mod/models/item/enhanced_hoe_plus.json`

<<< @/reference/latest/src/main/generated/assets/example-mod/models/item/enhanced_hoe_plus.json

== Texturas

<DownloadEntry visualURL="/assets/develop/data-generation/item-model/enhanced_hoe_textures_big.png" downloadURL="/assets/develop/data-generation/item-model/enhanced_hoe_textures.zip">Texturas Melhoradas de Enxada</DownloadEntry>

:::

### Seleção {#select}

Renderiza um modelo de item baseado no valor de uma propriedade específica. Aqui está algum deles:

| Propriedade         | Descrição                                                                                                                                                                 |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ContextDimension`  | Renderiza um modelo de item baseado na dimensão que o jogador está (Superfície, Nether, End).                                          |
| `MainHand`          | Renderiza um modelo de item quando o item é equipado na mão principal do jogador.                                                                         |
| `DisplayContext`    | Renderiza um modelo de item baseado onde o item está (`ground`, `fixed`, `head`, ...). |
| `ContextEntityType` | Renderiza um modelo de item baseado na entidade segurando o item.                                                                                         |

Neste exemplo, o item muda de textura ao viajar entre dimensões: ele é verde no Overworld, vermelho no Nether e preto no End.

::: tabs

== Código Fonte

<<< @/reference/latest/src/client/java/com/example/docs/datagen/ExampleModModelProvider.java#select

== Item do Cliente

`generated/assets/example-mod/items/dimensional_crystal.json`

<<< @/reference/latest/src/main/generated/assets/example-mod/items/dimensional_crystal.json

== Modelos de Itens

`generated/assets/example-mod/models/item/dimensional_crystal_overworld.json`

<<< @/reference/latest/src/main/generated/assets/example-mod/models/item/dimensional_crystal_overworld.json

`generated/assets/example-mod/models/item/dimensional_crystal_nether.json`

<<< @/reference/latest/src/main/generated/assets/example-mod/models/item/dimensional_crystal_nether.json

`generated/assets/example-mod/models/item/dimensional_crystal_end.json`

<<< @/reference/latest/src/main/generated/assets/example-mod/models/item/dimensional_crystal_end.json

== Texturas

<DownloadEntry visualURL="/assets/develop/data-generation/item-model/dimensional_crystal_textures_big.png" downloadURL="/assets/develop/data-generation/item-model/dimensional_crystal_textures.zip">Texturas de Cristal Dimensional</DownloadEntry>

== Prévia

![Textura do cristal dimensional mudando de textura baseado na dimensão](/assets/develop/data-generation/item-model/crystal.png)

:::

### Range Dispatch {#range-dispatch}

Renderiza um modelo de item baseado no valor de uma propriedade númerica. Recebe um item e uma lista de variantes, cada um emparelhado com um valor. Exemplos incluem a bússola, o arco e o pincel.

Há varias propriedades suportadas, aqui estão alguns exemplos:

| Propriedade   | Descrição                                                                                                                |
| ------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `Cooldown`    | Renderiza um modelo de item baseado no seu tempo de recarga restante.                                    |
| `Count`       | Renderiza um modelo de item baseado no tamanho da pilha.                                                 |
| `UseDuration` | Renderiza um modelo de item baseado na quantidade de tempo que o item está sendo usado.                  |
| `Damage`      | Renderiza um modelo de item baseado no dano de ataque (`minecraft:damage` component). |

Este exemplo usa o `Count`, mudando a textura entre uma e três facas conforme o tamanho da pilha.

::: tabs

== Código Fonte

<<< @/reference/latest/src/client/java/com/example/docs/datagen/ExampleModModelProvider.java#range_dispatch

== Item do Cliente

`generated/assets/example-mod/items/throwing_knives.json`

<<< @/reference/latest/src/main/generated/assets/example-mod/items/throwing_knives.json

== Modelos de Itens

`generated/assets/example-mod/models/item/throwing_knives_one.json`

<<< @/reference/latest/src/main/generated/assets/example-mod/models/item/throwing_knives_one.json

`generated/assets/example-mod/models/item/throwing_knives_two.json`

<<< @/reference/latest/src/main/generated/assets/example-mod/models/item/throwing_knives_two.json

`generated/assets/example-mod/models/item/throwing_knives_three.json`

<<< @/reference/latest/src/main/generated/assets/example-mod/models/item/throwing_knives_three.json

== Texturas

<DownloadEntry visualURL="/assets/develop/data-generation/item-model/throwing_knives_textures_big.png" downloadURL="/assets/develop/data-generation/item-model/throwing_knives_textures.zip">Texturas das Facas de Arremesso</DownloadEntry>

== Prévia

![Facas de arremesso mudando de textura baseado na quantidade](/assets/develop/data-generation/item-model/throwing_knives_example.png)

:::

## Modelos de Itens Personalizados {#custom}

Gerar modelos de itens não precisa ser feito apenas com métodos vanilla; você, com certeza, pode criar o seu próprio. Nesta sessão, nós criaremos um modelo personalizado para um item de balão.

Todos os campos e métodos para esta parte do tutorial são declarados na classe interna estática chamada `CustomItemModelGenerator`.

:::details Mostre `CustomItemModelGenerator`

<<< @/reference/latest/src/client/java/com/example/docs/datagen/ExampleModModelProvider.java#custom_item_model_generator

:::

### Criando um Modelo Pai Customizado {#custom-parent}

Primeiro, vamos criar um modelo de item pai que define a aparência do item dentro do jogo. Digamos que queremos que o balão se pareça com modelos de itens simples, porém em escala maior.

Para fazer isso, vamos criar `resources/assets/example-mod/models/item/scaled2x.json`, definir que o pai seja o modelo `item/generated` e então sobrescrever a escala.

<<< @/reference/latest/src/main/resources/assets/example-mod/models/item/scaled2x.json

Isso fará que o modelo se pareça duas vezes maior que  os simples.

### Criando o `ModelTemplate` {#custom-item-model}

Em seguida, precisamos criar uma instância da classe `ModelTemplate`. Ela representará o verdadeiro [modelo de item pai](#custom-parent) dentro do nosso mod.

<<< @/reference/latest/src/client/java/com/example/docs/datagen/ExampleModModelProvider.java#custom_item_model

O método `item()` cria uma nova instância `ModelTemplate`, apontando para o arquivo do `scaled2x.json` que criamos anteriormente.

TextureSlot `LAYER0` representa a variável de textura `#layer0`, que será então substituída por um identificador apontando para uma textura.

### Adicionando um Método Datagem Personalizado {#custom-datagen-method}

O último passo é criar um método customizado, que será chamado no método `generateItemModels()` e será responsável por gerar os nossos modelos de itens.

<<< @/reference/latest/src/client/java/com/example/docs/datagen/ExampleModModelProvider.java#custom_item_datagen_method

Vamos analisar para que servem os parâmetros:

1. `Item item`: O item pelo qual estamos gerando o modelo.
2. `ItemModelGenerators generator`: O mesmo passado para o método `generateItemModels()`. Usado para os seus campos.

Primeiro, nós pegamos o `Identifier` do item com `SCALED2X.create()`, passando em um `TextureMapping` e no `modelOutput` do nosso parâmetro `generator`.

Então, usaremos outro de seus campos, o `itemModelOutput` (que essencialmente funciona como um consumer) e usaremos o método `accept()`, para que os modelos sejam realmente gerados.

### Chamando o Método Personalizado {#custom-call}

Agora, nós apenas precisamos chamar o nosso método no método `generateItemModels()`.

<<< @/reference/latest/src/client/java/com/example/docs/datagen/ExampleModModelProvider.java#custom_balloon

Não esqueça de adicionar um arquivo de textura!

<DownloadEntry visualURL="/assets/develop/data-generation/item-model/balloon_big.png" downloadURL="/assets/develop/data-generation/item-model/balloon.png">Textura de Balão</DownloadEntry>
