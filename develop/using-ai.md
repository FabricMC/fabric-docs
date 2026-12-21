---
title: Using AI
description: Learn how to, and how not to, use AI for developing mods.
authors:
  - Earthcomputer
---

AI models are, from a technical standpoint, becoming capable of writing mods, in whole and in part. This article explores the topic, giving some best practices for those who choose to go down this route.

## Ethics {#ethics}

The use of AI for modding is a controversial topic, and many have strong opinions on it. The point of this article isn't to take sides in this debate, but it is important to be aware of its controversial nature and ethical guidelines you should follow, before deciding how to use AI to assist with mod development.

Commonly-cited ethical concerns about AI include but are not limited to:

- Environmental concerns.
- Theft or potential theft of intellectual property.
- Replacement of human workers (such as artists and programmers) with machines.
- The undermining of human artistic expression.

A significant number of developers, including some in the Fabric team, don't use AI in their workflow for ethical reasons, and it's important to take these reasons into consideration when deciding for yourself whether to use it. The existence of this article doesn't imply that you should be using AI for modding.

Different use cases for AI are commonly viewed differently. For instance, the use of AI for art is typically more controversial than the use of AI for code, and some may view using AI for writing test code as more acceptable than using it in the main project. Users may choose not to download your mod if they view your use of AI as unethical.

::: warning

If you publish your mod, you may need to disclose the use of AI, and may not be allowed to use it for certain things. Check the rules of the mod hosting site you are publishing to.

When contributing to other projects, you should also abide by their rules on AI use. Even where disclosure is not required, you should not actively try to hide the use of AI, and it is common courtesy to disclose its use in PRs.

:::

## Learning Modding {#learning-modding}

It is _not_ recommended to use AI while you are still learning to make mods.

Learning a skill requires practice, and getting AI to do it for you takes away from this practice. Just as you can't learn to drive by sitting in a self-driving car, you can't learn modding by watching AI agents do it for you.

Using AI properly is an iterative process with code review. You cannot possibly judge whether AI-generated code is good or not until you have the experience to do so. Instead, hold off on AI usage until you are confident you could make this judgement.

You may still find it helpful to ask AI questions about Java or the Minecraft codebase, although be aware of the possibility of it hallucinating a wrong answer, especially if you ask a chatbot instead of an agent. The safest way to get correct answers is to [ask a human](https://discord.fabricmc.net/).

## Which AI to use {#which-ai-to-use}

Search online for the latest and best model available for best results. These models are much better at avoiding negative tendencies of earlier models such as hallucination and getting themselves stuck in an infinite loop of reasoning. As a general guideline, no model released before September 2026 is good enough for modding outside of specific usecases or with a lot of hand-holding, while later models should be evaluated case-by-case.

You should use an AI agent rather than a regular chatbot. Chatbots have a tendency to mix up different Minecraft versions and modding platforms, or hallucinate APIs which don't exist. Agents have the ability to look at the actual APIs available for the current Minecraft version, and can verify the code by compiling it, reducing the scope for hallucination. They are also better at following up on a code review.

## Give Specific Instructions {#give-specific-instructions}

AI may feel like magic sometimes, but it can't read your mind (yet). As such, try to be specific upfront about what you want. For example, rather than:

```md
Add an electric furnace to my mod
```

Consider:

```md
Add an electric furnace to my mod. This furnace should consume power rather than fuel, 500 energy units should smelt one item, with a capacity of 10,000 EU. Use the TechReborn Energy API for power. The GUI should look the same as the vanilla furnace GUI, plus a red energy bar on the right.
```

In general, any room for interpretation should be avoided, as most AI agents fill this in with their own "creativity," which is not usually what you want.

For large additions and changes, consider asking the agent to make a plan document first before implementing, which you can read and request changes to, before the actual implementation starts. This allows you to avoid surprises in the code review, and the AI taking the implementation in the wrong direction. Many agents have such a planning mode built-in.

## Safety {#safety}

AI agents can execute commands on your computer, and may be able to read secrets, private information, or irreversibly alter or remove your files. Consider only giving them access to certain directories, or manually approve commands.

## Review the Output {#review-the-output}

Always review the output of an LLM. Treat it like an external contributor to your repository, and be strict. Work your way through the diff and tell it about the changes you want made, as you would for a PR on GitHub. For a particularly large changeset, you may find it helpful to write your review to a file, and then tell the agent to apply the review from that file. Small edits may be faster to make yourself rather than getting the agent to do it. Repeat this process until you are happy with the code.

## Preventing Problems {#preventing-problems}

Code review and testing can be a time-consuming process, so it is best to make sure upfront that an agent writes code that is already of high quality, reducing the effort required for manual review.

### Split Source Sets {#split-source-sets}

[Split source sets](./getting-started/creating-a-project#generating-a-project) prevent a whole class of bugs that occur on a dedicated server. Set your project up to prevent them entirely rather than needing to review for them.

### Data Generation {#data-generation}

[Data generation](./data-generation/setup) writes all JSON assets with Java code checked with the compiler, making it much less likely for semantically invalid asset files to be produced.

### Linting {#linting}

Using a linter such as [checkstyle](https://github.com/checkstyle/checkstyle) prevents code style issues before you see them in a review. To avoid common problems with AI-generated code, the following checkstyle rules are recommended:

- Enforce the use of tabs or spaces for project consistency.
- Enforce import rules.

   ```xml
   <module name="AvoidStarImport"/>
   <module name="RedundantImport"/>
   <module name="UnusedImports"/>
   <module name="ImportOrder"/>
   ```

- Enforce braces on `if`, `for`, and so on, and prevent single-line `if` statements.

   ```xml
   <module name="NeedBraces"/>
   <module name="LeftCurly"/>
   ```

- Prevent multi-variable declarations.

   ```xml
   <module name="MultipleVariableDeclarations"/>
   <module name="OneStatementPerLine"/>
   ```

- Prevent traditional-style `switch` statements learned from training data on old Java versions.

   ```xml
   <module name="MatchXpath">
       <property name="query" value="//CASE_GROUP"/>
       <message key="matchxpath.match" value="Classic switch labels (''case X:'') are not allowed, use an enhanced switch (''case X ->'')"/>
   </module>
   ```

### Unit Tests {#unit-tests}

The agent should write unit tests for certain classes of feature it writes that is not dependent on the Minecraft code and suitable for unit testing. In addition to this, Mixin application can be tested with a unit test, see [automatic testing](./automatic-testing#auditing-mixins).

### Game Tests {#game-tests}

Every feature the agent writes should be tested. The easiest way for an agent to test features is to write a game test for it, either a regular game test or a client game test (see [automatic testing](./automatic-testing#game-tests)).

### Fuzzy Rules {#fuzzy-rules}

Some rules are fuzzy, subjective, and not possible to encode as a hard automatically-checked rule. These are best put in the `AGENTS.md` file. This prompt may work well for comments (it takes quite a bit to override the AI's instinct to spam comments):

```md
- You may assume that the reader of the code is already an expert in Java and decently familiar with Minecraft modding.
- Comments, including doc comments, should describe the "why", not the "what". If a comment adds nothing to the question of why the code is the way it is, it's better to have no comment at all. A descriptive class, field, method, or variable name is better than an undescriptive name with a comment describing it (as long as the name isn't massively long). A rule of thumb is that if an experienced developer could work out what the comment says in around 15 seconds or less of skimming the code, then it's not worth a comment.
```
