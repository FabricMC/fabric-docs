---
title: 自动化测试
description: 使用 Fabric Loader JUnit 写自动化测试的指南。
authors:
  - Earthcomputer
  - kevinthegreat1
---

此页面解释了如何在你的模组中编写自动化测试。有两种方法自动化测试你的模组：使用 Fabric Loader JUnit 进行单元测试，或使用 Minecraft 游戏测试框架进行游戏内测试。

单元测试用于测试你代码中的组件，比如方法和工具类；游戏内测试则启动 Minecraft 客户端与服务端来运行你的测试，适用于测试功能和游玩过程。

## 单元测试 {#unit-testing}

由于 Minecraft 模组运行依赖于运行时字节码修改工具比如 mixin，仅仅添加并使用 JUnit 一般不会生效。这就是为什么 Fabric 提供了 Fabric Loader JUnit，一个针对 Minecraft 模组进行单元测试的 JUnit 插件。

### 配置 Fabric Loader JUnit {#setting-up-fabric-loader-junit}

首先，我们需要将 Fabric Loader JUnit 添加到开发环境。将以下依赖添加到你的 `build.gradle`：

<<< @/reference/build.gradle#automatic_testing_1

然后，我们需要告诉 Gradle 使用 Fabric Loader JUnit 来测试。你可以通过将以下代码添加到 `build.gradle` 来做到这件事：

<<< @/reference/latest/build.gradle#automatic_testing_2

### 编写测试 {#writing-tests}

重新加载 Gradle 后，现在就可以编写测试了。

这些测试的编写方式与常规 JUnit 测试相同，如果你想访问任何依赖于注册表的类（例如`ItemStack`），则需要进行一些额外的设置。如果对 JUnit 比较熟悉，那么可以跳至[设置注册表](#setting-up-registries)。

#### 设置你的第一个测试类 {#setting-up-your-first-test-class}

测试编写于 `src/test/java` 目录下。

一种命名约定是镜像你正在测试的类的包结构。例如，要测试 `src/main/java/com/example/docs/codec/BeanType.java`，应在 `src/test/java/com/example/docs/codec/BeanTypeTest.java` 创建一个类。注意我们是如何将 `Test` 加入到类名称最后的。这还允许你轻松访问包范围内私有（package-private）的方法和字段。

另一个命名约定是有一个 `test` 包，例如 `src/test/java/com/example/docs/test/codec/BeanTypeTest.java`。如果你使用 Java 模块，这可以避免在使用相同包时可能出现的一些问题。

创建测试类后，使用 <kbd>⌘/CTRL</kbd>+<kbd>N</kbd> 调出生成菜单。选择测试并开始输入方法名称，通常以 `test` 开头。完成时请按下 <kbd>ENTER</kbd> 键。有关使用 IDE 的更多提示和技巧，请参阅 [IDE 提示和技巧](./getting-started/intellij-idea/tips-and-tricks#code-generation)。

![生成测试方法](/assets/develop/misc/automatic-testing/unit_testing_01.png)

当然，你可以手写方法签名，任何没有参数且返回类型为 void 的实例方法都将被标识为测试方法。你应该以这样结尾：

![带有测试指示的空测试方法](/assets/develop/misc/automatic-testing/unit_testing_02.png)

注意侧边栏中的绿色箭头指示——可以简单地点击来运行测试。或者，你的测试将在每次构建时自动运行，包括 GitHub Actions 等 CI 构建。如果你正在使用 GitHub Actions，请不要忘记阅读[设置 GitHub Actions](#setting-up-github-actions)。

现在，该编写您的实测代码了。你可以使用 `org.junit.jupiter.api.Assertions` 断言条件。检查以下测试：

<<< @/reference/latest/src/test/java/com/example/docs/codec/BeanTypeTest.java#automatic_testing_4

有关此代码实际作用的解释，请参阅 [Codec](./serialization/codecs#registry-dispatch)。

#### 设置注册表 {#setting-up-registries}

很好，第一个测试运行了！但是稍等，第二个测试失败了？在日志文件中，我们得到了以下错误。

<<< @/public/assets/develop/automatic-testing/crash-report.log

这是因为我们正在尝试访问注册表或依赖于注册表的类（或者，在极少数情况下，依赖于其他 Minecraft 类，如 `SharedConstants`），但 Minecraft 尚未初始化。我们只需要初始化一下就能使注册表生效。在你的 `beforeAll` 函数前简单地加入以下代码。

<<< @/reference/latest/src/test/java/com/example/docs/codec/BeanTypeTest.java#automatic_testing_7

### 配置 GitHub Actions {#setting-up-github-actions}

::: info

本节假设您正在使用包含在示例模组和模组模板中的标准 GitHub Action 工作流。

:::

你的测试现在将在每个构建上运行，包括由 GitHub Actions 等 CI 提供商构建的构建。但是如果构建失败呢？需要将日志作为工件上传，这样就可以查看测试报告了。

将下列文本添加进 `.github/workflows/build.yaml` 文件中 `./gradlew build` 步骤的下方。

```yaml
- name: Store reports
  if: failure()
  uses: actions/upload-artifact@v4
  with:
    name: reports
    path: |
      **/build/reports/
      **/build/test-results/
```

### 审计 Mixin {#auditing-mixins}

可以在单元测试中审计 Mixin，让你无需运行游戏即可确保所有 Mixin 均成功应用。这需要[Fabric Loader JUnit](#setting-up-fabric-loader-junit)。

<<< @/reference/latest/src/test/java/com/example/MixinApplyTest.java#mixin_apply_test

## 游戏测试 {#game-tests}

Minecraft 提供了用于测试服务器端功能的游戏测试框架。 Fabric 还提供客户端游戏测试来测试客户端功能，类似于端到端测试。

### 使用 Fabric Loom 设置游戏测试 {#setting-up-game-tests-with-fabric-loom}

服务器和客户端游戏测试都可以手动设置或使用 Fabric Loom 设置。本指南将使用 Loom。

要将游戏测试添加到你的模组，请将以下内容添加到你的 `build.gradle`：

<<< @/reference/latest/build.gradle#automatic_testing_game_test_1

要查看所有可用选项，请参阅 [Loom 测试文档](./loom/fabric-api#tests)。

#### 设置游戏测试目录 {#setting-up-game-test-directory}

::: info

如果你启用了 `createSourceSet`，则仅需要此部分，推荐这样做。当然，你也可以自己编写 Gradle 代码，但你需要自行承担所有风险。

:::

如果你像上面的示例一样启用了 `createSourceSet`，那么你的游戏测试将位于单独的源集中，并带有单独的 `fabric.mod.json`。模块名称默认为 `gametest`。在 `src/gametest/resources/` 中创建一个新的 `fabric.mod.json`，如下所示：

<<< @/reference/latest/src/gametest/resources/fabric.mod.json

请注意，此 `fabric.mod.json` 需要在 `src/gametest/java/com/example/docs/ExampleModGameTest` 进行服务器游戏测试，并在 `src/gametest/java/com/example/docs/ExampleModClientGameTest` 进行客户端游戏测试。

### 编写游戏测试 {#writing-game-tests}

你现在可以在 `src/gametest/java` 目录中创建服务器和客户端游戏测试。以下是每个示例的基本示例：

::: code-group

<<< @/reference/latest/src/gametest/java/com/example/docs/ExampleModGameTest.java[Server]

<<< @/reference/latest/src/gametest/java/com/example/docs/ExampleModClientGameTest.java[Client]

:::

有关详细信息，请参阅 Fabric API 中的相应 Javadoc。

::: warning

在客户端游戏测试中，客户端上的操作（例如在游戏内拨动拉杆等用户输入）可能不会立即在服务器上被观察到，而服务器上的操作（例如放置方块）也可能不会立即在客户端上被观察到。使用 `TestServerConnection.waitForServerboundPackets` 和 `TestServerConnection.waitForClientboundPackets` 来应对客户端与服务器之间发送数据包所造成的延迟。此外，如果更改是批量处理的，你可能需要额外的 `waitTick`。

:::

### 运行游戏测试 {#running-game-tests}

服务器游戏测试将通过 Gradle 任务 `build` 自动运行。你可以使用 Gradle 任务 `runClientGameTest` 运行客户端游戏测试。

### 在 GitHub Actions 上运行游戏测试 {#run-game-tests-on-github-actions}

使用 `build` 的现有 GitHub Action 工作流将自动运行服务器游戏测试。要使用 GitHub Actions 运行客户端游戏测试，请将以下代码片段添加到 `build.gradle` 文件，并将以下作业添加到你的工作流。 Gradle 代码片段将使用 [Loom 的生产运行任务](./loom/production-run-tasks)运行客户端游戏测试，该作业将在 CI 中执行生产运行任务。

<<< @/reference/latest/build.gradle#automatic_testing_game_test_2

<<< @/.github/workflows/build.yaml#automatic_testing_game_test_3
