---
title: Modelos de Itens
description: Um guia para escrever e entender modelos de itens.
authors:
  - Fellteros
  - its-miroma
  - VatinMc
resources:
  https://minecraft.wiki/w/Model#Item_models: Modelos de Itens - Minecraft Wiki
---

<!-- markdownlint-disable search-replace -->

Essa página irá te orientar na escrita dos seus próprios modelos de itens e no entendimento de todas as suas opções e possibilidades.

## O Que São Modelos de Itens? {#what-are-item-models}

Modelos de itens são essencialmente a definição da aparência e dos elementos visuais de um bloco. Eles especificam a textura, translação, rotação, escala e outros atributos do modelo.

Os modelos são armazenados como arquivos JSON dentro da sua pasta `resources`.

## Estrutura do Arquivo {#file-structure}

Todos os modelos de itens possuem uma estrutura definida que precisa ser seguida. Ela começa com chaves "{}" vazias, que representa a **tag raiz** do modelo. Aqui está um breve esquema de como os modelos de itens são estruturados:

```json
{
  "parent": "...",
  "display": {
    "<position>": {
      "rotation": [0.0, 0.0, 0.0],
      "translation": [0.0, 0.0, 0.0],
      "scale": [0.0, 0.0, 0.0]
    }
  },
  "textures": {
    "<layerN>": "...",
    "particle": "...",
    "<texture_variable>": "..."
  },
  "gui_light": "...",
  "elements": [
    {
      "from": [0.0, 0.0, 0.0],
      "to": [0.0, 0.0, 0.0],
      "rotation": {
        "origin": [0.0, 0.0, 0.0],
        "axis": "...",
        "angle": "...",
        "rescale": "true/false"
      },
      "shade": "true/false",
      "light_emission": "...",
      "faces": {
        "<key>": {
          "uv": [0, 0, 0, 0],
          "texture": "...",
          "cullface": "...",
          "rotation": "...",
          "tintindex": "..."
        }
      }
    }
  ]
}
```

<!-- #region parent -->

### Classe Pai {#parents}

```json
{
  "parent": "..."
}
```

Carrega um modelo com todos os atributos do caminho dado como um identificador (`namespace:path`).

<!-- #endregion parent -->

Defina esta tag para `item/generated` para usar um modelo criado do ícone especificado, ou defina-a para `builtin/generated` para usar o modelo sem nenhuma translação, rotação ou escala.

<!-- #region display -->

### Display {#display}

```json
{
  "display": {
    "<position>": {
      "rotation": [0.0, 0.0, 0.0],
      "translation": [0.0, 0.0, 0.0],
      "scale": [0.0, 0.0, 0.0]
    }
  }
}
```

Esta tag é responsável por definir a rotação, a escala e a translação do modelo em uma posição especifica.

O objeto de posição pode ser uma das seguintes strings, que define a aparência do modelo em diferentes posições:

| Valor                   | Descrição                                                                                        |
| ----------------------- | ------------------------------------------------------------------------------------------------ |
| `firstperson_righthand` | Mão direita, vista em primeira pessoa                                                            |
| `firstperson_lefthand`  | Mão esquerda, vista em primeira pessoa                                                           |
| `thirdperson_righthand` | Mão direita, vista em terceira pessoa (<kbd>F5</kbd>)                         |
| `thirdperson_lefthand`  | Mão esquerda, vista em terceira pessoa (<kbd>F5</kbd>)                        |
| `gui`                   | Ao estar em uma GUI (interface gráfica do usuário), por exemplo, o inventário |
| `head`                  | Ao colocar na cabeça do jogador, por exemplo, um banner                                          |
| `ground`                | Estando no chão                                                                                  |
| `fixed`                 | Ao ser colocado em uma moldura                                                                   |

Além disso, cada posição pode conter esses três valores, na forma de uma array de floats:

```json
{
  "rotation": [0.0, 0.0, 0.0],
  "translation": [0.0, 0.0, 0.0],
  "scale": [0.0, 0.0, 0.0]
}
```

1. `rotation`: _Três valores de ponto flutuante_. Especifica a rotação do modelo conforme o esquema `[x, y, z]`.
2. `translation`: _Três valores de ponto flutuante_. Especifica a translação do modelo conforme o esquema `[x, y, z]`. Valores devem estar entre `-80` e `80`; qualquer valor fora desta faixa é definido para o extremo mais próximo.
3. `scale`: _Três valores de ponto flutuante_. Especifica a escala do modelo conforme o esquema `[x, y, z]`. O valor máximo é `4`, valores maiores são tratados como `4`.

<!-- #endregion display -->

### Texturas {#textures}

```json
{
  "textures": {
    "<layerN>": "...",
    "particle": "...",
    "<texture_variable>": "..."
  }
}
```

A tag `textures` armazena as texturas do modelo, na forma de um identificador ou de uma textura variável. Ela contém três objetos adicionais:

1. `<layerN>`: _String_. Especifica o ícone do item usado no inventário. Pode haver mais que uma camada (por exemplo, ovos geradores), e no máximo 3.
2. `particle`: _String_. Define a textura de onde as partículas serão carregadas. Caso não esteja definido, usa o `layer0`.
3. `<texture_variable>`: _String_. Cria uma variável e atribui uma textura. Pode ser posteriormente referenciado com o prefixo `#` (Por exemplo: "top": "namespace:path"`⇒`#top\`)

:::warning IMPORTANTE

`<layerN>` apenas funciona se `parent` está definido como `item/generated`!

:::

### Iluminação da GUI {#gui-light}

```json
{
  "gui_light": "..."
}
```

Esta tag define a direção em que o modelo de item é iluminado. Pode ser tanto `front` (frente) ou `side` (lado), o último sendo o padrão. Se definido como `front`, o modelo é renderizado como um item plano, se definido como `side`, o item é renderizado como um bloco.

<!-- #region elements -->

### Elementos {#elements}

```json
{
  "elements": [
    {
      "from": [0.0, 0.0, 0.0],
      "to": [0.0, 0.0, 0.0],
      "rotation": {
        "origin": [0.0, 0.0, 0.0],
        "axis": "...",
        "angle": "...",
        "rescale": "true/false"
      },
      "shade": "true/false",
      "light_emission": "...",
      "faces": {
        "<face>": {
          "uv": [0, 0, 0, 0],
          "texture": "...",
          "cullface": "...",
          "rotation": "...",
          "tintindex": "..."
        }
      }
    }
  ]
}
```

Contém todos os elementos de um modelo, que pode apenas ser cubico. Se ambas as tags `parent` e `elements` forem definidas, a tag `elements` do arquivo sobrescreve a tag pai.

<!-- #endregion elements -->

<!-- #region from -->

```json
{
  "from": [0.0, 0.0, 0.0],
  "to": [0.0, 0.0, 0.0]
}
```

<!-- #endregion from -->

`from` especifica o ponto inicial do cuboide conforme o esquema `[x, y, z]`, relativo ao canto esquerdo inferior. `to` especifica o ponto final. Um cuboide tão grande quanto um bloco padrão começaria em `[0, 0, 0]` e terminaria em `[16, 16, 16]`.
Os valores dos dois devem ser entre **-16** e **32**, que significa que todos os modelos de itens podem ter no máximo 3x3 blocos de tamanho.

<!-- #region rotation -->

```json
{
  "rotation": {
    "origin": [0.0, 0.0, 0.0],
    "axis": "...",
    "angle": "...",
    "rescale": "true/false"
  }
}
```

<!-- #endregion rotation -->

`rotation` define a rotação de um elemento. Ela contém mais quatro valores:

1. `origin`: _Três valores de ponto flutuante_. Define o centro de rotação conforme o esquema `[x, y, z]`.
2. `axis`: _String_. Especifica a direção de rotação, ela deve ser um desses: `x`, `y` and `z`.
3. `angle`: _Ponto flutuante_. Especifica o ângulo de rotação. Varia entre **-45** a **45** em incrementos de 22,5 graus.
4. `rescale`: _Valor Booleano_. Especifica se deve dimensionar as faces por todo o bloco. O valor padrão é `false`.

<!-- #region shade_to_faces -->

```json
{
  "shade": "true/false"
}
```

`shade` define se sombras são renderizadas. O valor padrão é `true`.

```json
{
  "light_emission": "..."
}
```

`light_emission` define o nível mínimo de iluminação que o elemento pode receber. Pode variar entre **0** e **15**. O valor padrão é 0.

```json
{
  "faces": {
    "<key>": {
      "uv": [0, 0, 0, 0],
      "texture": "...",
      "cullface": "...",
      "rotation": 0,
      "tintindex": 0
    }
  }
}
```

`faces` contém todas as faces de um cuboide. Se a face não for definida, ela não será renderizada. As suas chaves (`<key>`) podem ser apenas uma das seguintes opções: `down`, `up`, `north`, `south`, `west` ou `east`. Cada chave contém as propriedades para aquela face:

<!-- #endregion shade_to_faces -->

1. `uv`: _Quatro valores inteiros._. Define a área da textura que será usada conforme o esquema `[x1, y1, x2, y2]`. Se não estiver definido, o valor padrão é igual à posição xyz do elemento.
   Trocando os valores de `x1` e `x2` (por exemplo, de `0, 0, 16, 16` para `16, 0, 0, 16`) inverte a textura. UV é opcional, e se não for fornecido, ele é automaticamente gerado com base na posição do elemento.
2. `texture`: _String_. Especifica a textura da face na forma de uma [textura variável](#textures), prefixado com `#`.
3. `cullface`: _String_. Pode ser: `down`, `up`, `north`, `south`, `west`, ou `east`. Especifica se uma face não precisa ser renderizada quando há um bloco tocando-a na posição especificada.
   Ele também determina de qual lado do bloco o nível de luz será obtido para iluminar a face e, se não for definido, o padrão será o próprio lado.
4. `rotation`: _Valor inteiro_. Rotaciona a textura pelo número especificado em graus em incrementos de 90 graus. Rotação não afeta qual parte da textura é usado.
   Em vez disso, isso equivale a uma permutação dos vértices da textura selecionada (selecionados implicitamente ou explicitamente por meio de `uv`).
5. `tintidex`: _Valor inteiro_. Tinge a textura daquela face usando o valor de tingimento referenciado do item do cliente. Caso nenhuma tonalidade de cor (ou branco) for fornecido, a textura não será tingida.
