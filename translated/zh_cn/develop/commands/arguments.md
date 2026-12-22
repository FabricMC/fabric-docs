---
title: 命令参数
description: 学习如何创建带有复杂参数的命令。
authors:
  - cassiancc
---

大多数命令都使用了参数。有时参数是可选的，也就是说如果你不提供此参数，命令仍能运行。一个节点可以拥有多个参数，但请注意可能存在歧义，应尽量避免。

<<< @/reference/latest/src/main/java/com/example/docs/command/ExampleModCommands.java#command_with_arg{3}

<<< @/reference/latest/src/main/java/com/example/docs/command/ExampleModCommands.java#execute_command_with_arg

在这个例子中，在命令文本 `/command_with_arg` 之后，你需要输入一个整数。例如，如果运行 `/command_with_arg 3`，会收到反馈消息：

```text
已调用 /command_with_arg，其中 value = 3
```

如果你在不带参数的情况下输入 `/command_with_arg` ，该命令将无法被正确解析。

接下来我们将添加第二个可选的参数：

<<< @/reference/latest/src/main/java/com/example/docs/command/ExampleModCommands.java#command_with_two_args{3,5}

<<< @/reference/latest/src/main/java/com/example/docs/command/ExampleModCommands.java#execute_command_with_two_args

现在你可以输入一个或者两个整数了。如果提供了一个整数，那么会打印单个值的反馈文本。如果提供了两个整数，那么会打印有两个值的反馈文本。

你可能发现，把类似的执行逻辑指定两次其实没什么必要。因此，我们可以创建一个在两个执行中都使用的方法。

<<< @/reference/latest/src/main/java/com/example/docs/command/ExampleModCommands.java#command_with_common_exec{4,6}

<<< @/reference/latest/src/main/java/com/example/docs/command/ExampleModCommands.java#execute_common

## 自定义参数 {#custom-arguments}

如果原版没有你需要的参数，你可以创建自己的参数。为此，你需要创建一个继承 `SerializableArgument<T>` 接口的类，其中 `T` 是参数的类型。

你需要实现 `parse` 方法，用于将输入字符串解析为目标类型，以及 `type` 方法，用于提供将该参数序列化的编解码器。

例如，你可以创建一个参数，从格式为 `{x, y, z}` 的字符串中解析出 `BlockPos`

<<< @/reference/latest/src/main/java/com/example/docs/command/BlockPosArgument.java#custom_argument_types

### 注册自定义参数 {#registering-custom-argument-types}

::: warning

你需要在服务器和客户端上都注册自定义参数，否则命令将无法工作！

:::

你可以在[模组初始化器](../getting-started/project-structure#entrypoints)的 `onInitialize` 方法中注册自定义参数。

<<< @/reference/latest/src/main/java/com/example/docs/command/ExampleModCommands.java#register_custom_arg

### 使用自定义参数 {#using-custom-arguments}

我们可以通过在命令构建器的 `argument` 方法中传入它的实例来在命令中使用自定义参数。

<<< @/reference/latest/src/main/java/com/example/docs/command/ExampleModCommands.java#custom_arg_command{3}

<<< @/reference/latest/src/main/java/com/example/docs/command/ExampleModCommands.java#execute_custom_arg_command{2}

运行命令，我们可以测试参数是否生效：

![无效参数](/assets/develop/commands/custom-arguments_fail.png)

![有效参数](/assets/develop/commands/custom-arguments_valid.png)

![命令结果](/assets/develop/commands/custom-arguments_result.png)
