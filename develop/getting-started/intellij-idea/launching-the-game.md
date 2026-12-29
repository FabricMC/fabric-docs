---
title: Launching the Game in IntelliJ IDEA
description: Learn how to utilize the various launch profiles to start and debug your mods in a live game environment through IntelliJ IDEA.
authors:
  - IMB11
  - Tenneb22
prev:
  text: Opening a Project in IntelliJ IDEA
  link: ./opening-a-project
next:
  text: Generating Sources in IntelliJ IDEA
  link: ./generating-sources
---

Fabric Loom provides a variety of launch profiles to help you start and debug your mods in a live game environment. This guide will cover the various launch profiles and how to use them to debug and playtest your mods.

## Launch Profiles {#launch-profiles}

If you're using IntelliJ IDEA, you can find the launch profiles in the top-right corner of the window. Click the dropdown menu to see the available launch profiles.

::: warning

Make sure your project path and operating system username contain only ASCII characters (letters, digits, hyphens, underscores, and dots). Non-ASCII characters (for example emoji or accented letters) can cause encoding issues and command-line parsing errors with certain build tools or scripts. See also: [project creation guidelines](../creating-a-project).

:::

There should be a client and server profile, with the option to either run it normally or in debug mode:

![Launch Profiles](/assets/develop/getting-started/launch-profiles.png)

## Gradle Tasks {#gradle-tasks}

If you're using the command line, you can use the following Gradle commands to start the game:

- `./gradlew runClient` - Start the game in client mode.
- `./gradlew runServer` - Start the game in server mode.

The only problem with this approach is that you can't easily debug your code. If you want to debug your code, you'll need to use the launch profiles in IntelliJ IDEA or via your IDE's Gradle integration.

## Configuring Run Arguments {#configuring-run-arguments}

The run configurations used by IntelliJ IDEA are generated from your build script. You can customize them by adding JVM and program arguments in the `runs` block of your `build.gradle`, then syncing your Gradle changes.

### JVM Arguments {#jvm-arguments}

JVM arguments are passed to the Java runtime that runs Minecraft. They control things such as memory allocation, logging, and JVM behavior:

```groovy:no-line-numbers
loom {
  runs {
    client {
      jvmArguments.add("-Dfabric.log.level=debug")
    }
  }
}
```
Some common arguments:
| Argument                              | Description                                                                                   |
| ------------------------------------- | --------------------------------------------------------------------------------------------- |
| `-Xmx<size>`                          | Sets the maximum heap size                                             |
| `-Dfabric.log.level=debug`            | Enables debug-level logging.Loader.                                               |
| `-Dmixin.debug.export=true`           | Exports Mixin-transformed classes to the `.mixin.out` directory               |
| `-XX:+AllowEnhancedClassRedefinition` | Allows adding or removing classes and methods during hotswapping. |

### Program Arguments {#program-arguments}

Program arguments are passed to the game itself. They control things such as the player's identity and which world or server to open:

```groovy:no-line-numbers
loom {
  runs {
    client {
      programArguments.addAll(
        "--username", "Player",
        "--uuid", "00000000-0000-0000-0000-000000000000",
        "--quickPlaySingleplayer", "MyWorld"
      )
    }
  }
}
```
Some common argumets:
| Argument                           | Description                                        |
| ---------------------------------- | -------------------------------------------------- |
| `--username <name>`                | Sets the player's username.                        |
| `--uuid <uuid>`                    | Sets the player's UUID.                            |
| `--quickPlaySingleplayer <world>`  | Loads the specified singleplayer world on startup. |
| `--quickPlayMultiplayer <address>` | Joins the specified multiplayer server on startup. |

See [Minecraft's client arguments](https://minecraft.wiki/w/Java_Edition_client_command_line_arguments#Game_arguments) for a full list of program arguments.

## Hotswapping Classes {#hotswapping-classes}

When you run the game in debug mode, you can hotswap your classes without restarting the game. This is useful for quickly testing changes to your code.

You're still quite limited though:

- You can't add or remove methods
- You can't change method parameters
- You can't add or remove fields

However, by using the [JetBrains Runtime](https://github.com/JetBrains/JetBrainsRuntime), you are able to circumvent most of the limitations, and even add or remove classes and methods. This should allow most changes to take effect without restarting the game.

Add the following to your build script, then sync your Gradle changes to add the VM argument to the run configuration:

```groovy:no-line-numbers
loom {
  runs {
    client {
      jvmArguments.add("-XX:+AllowEnhancedClassRedefinition")
    }
  }
}
```

## Hotswapping Mixins {#hotswapping-mixins}

If you're using Mixins, you can hotswap your Mixin classes without restarting the game. This is useful for quickly testing changes to your Mixins.

You will need to add the Mixin Java agent to the run configuration for this to work. Fabric Loom 1.20 and newer has a convenient way to do this.

For example, to add the Mixin Java agent to the client run configuration:

```groovy:no-line-numbers
loom {
  runs {
    client {
      mixinAgent = true
    }
  }
}
```

Don't forget to sync your Gradle changes.
