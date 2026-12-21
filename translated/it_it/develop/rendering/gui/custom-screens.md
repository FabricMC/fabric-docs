---
title: Schermate Personalizzate
description: Impara come creare schermate personalizzate per la tua mod.
authors:
  - cassiancc
  - IMB11
---

<!---->

::: info

Questa pagina si riferisce a schermate normali, non ai menu - queste schermate sono quelle aperte dal giocatore sul client, non quelle gestite dal server.

:::

Le schermate sono essenzialmente le GUI con cui il giocatore interagisce, come la schermata del titolo, la schermata di pausa ecc.

Puoi creare le tue schermate per mostrare contenuti personalizzati, un menu delle impostazioni personalizzato, e altro.

## Creare una Schermata {#creating-a-screen}

Per creare una schermata, devi estendere la classe `Screen` e fare override del metodo `init` - puoi anche eventualmente fare override del metodo `extractRenderState`, ma assicurati di chiamare il suo metodo `super`, altrimenti non renderizzerà lo sfondo, i widget ecc.

Dovresti prendere nota del fatto che:

- I Widget non vengono creati nel costruttore perché la schermata non è stata ancora inizializzata a quel punto - e alcune variabili, come `width` e `height`, non sono ancora disponibili o non sono ancora accurate.
- Il metodo `init` viene chiamato quando lo schermo viene inizializzato, e questo è il posto migliore per creare i widget.
  - Si aggiungono widget usando il metodo `addRenderableWidget`, che accetta qualsiasi widget disegnabile.
- Il metodo `extractRenderState` viene chiamato ogni frame - da questo metodo puoi accedere all'estrattore dalle grafiche GUI, e ottenere per esempio la posizione del mouse.

Ad esempio, possiamo creare una semplice schermata che ha un pulsante e un'etichetta al di sopra.

<<< @/reference/latest/src/client/java/com/example/docs/rendering/screens/CustomScreen.java#screen

![Schermata Personalizzata 1](/assets/develop/rendering/gui/custom-1-example.png)

## Aprire la Schermata {#opening-the-screen}

Puoi aprire la schermata usando il metodo `setScreen` di `Gui` - puoi farlo da vari posti, come un'associazione a un tasto, un comando, o un gestore dei pacchetti del client.

```java
Minecraft.getInstance().gui.setScreen(
  new CustomScreen(Component.empty())
);
```

## Chiudere la Schermata {#closing-the-screen}

Se vuoi chiudere lo schermo, semplicemente imposta la schermata a `null`:

```java
Minecraft.getInstance().gui.setScreen(null);
```

Se vuoi essere sofisticato e tornare alla schermata precedente, puoi passare la schermata corrente nel costruttore `CustomScreen` e conservala in una variabile, per poi tornare alla schermata precedente usando il metodo `close`.

<<< @/reference/latest/src/client/java/com/example/docs/rendering/screens/CustomScreen.java#return_to_previous_screen

Ora, aprendo la schermata personalizzata, puoi passare la schermata corrente come secondo argomento - quindi quando chiami `CustomScreen#close`, ritornerà alla schermata precedente.

```java
Screen currentScreen = Minecraft.getInstance().gui.screen();
Minecraft.getInstance().gui.setScreen(
  new CustomScreen(Component.empty(), currentScreen)
);
```
