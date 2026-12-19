---
title: Git Standard
description: 这里总结一下我使用Git的规范，从而更好使用Git
publishDate: 2026-11-29
tags: [Git]
draft: True
# 修改已发布文章时，可填写 updatedDate。
---


## Git Branch
    

采用“主分支 + 支持分支”的分层模型，明确各分支职责、生命周期及命名规则，避免分支冗余，保证代码可追溯、可发布、可回滚。

#### 1. 分支类型与定义

| 分支类型 | 命名规则 | 来源分支 | 合并目标分支 | 生命周期 | 核心职责 |
|---|---|---|---|---|---|
| 主分支 | `main` | 项目初始化 | 仅接收 `hotfix/*`、`release/*` | 永久存在 | 存放生产环境代码，始终保持可部署状态 |
| 开发主分支 | `develop` | 从 `main` 创建 | 接收 `feature/*`，合并到 `release/*` | 永久存在 | 整合功能开发代码，作为下一次发布的基础 |
| 功能分支 | `feature/[需求ID]-[功能描述]` | `develop` | 仅合并到 `develop` | 功能合并后删除 | 开发新功能或迭代优化，隔离开发过程 |
| 紧急修复分支 | `hotfix/[BUG ID]-[修复描述]` | `main` | 合并到 `main` + `develop` | 修复完成后删除 | 紧急修复生产环境 Bug，不影响正常开发流程 |
| 发布分支 | `release/[版本号]` | `develop` | 合并到 `main` + `develop` | 发布完成后删除 | 预发布测试，仅修复测试中发现的 Bug，不新增功能 |
| 测试分支（可选） | `test/[测试场景]-[日期]` | 任意开发分支 | 不合并到主分支 | 测试完成后删除 | 临时测试特定场景，如性能测试、兼容性测试 |

#### 2. 命名规范细则

| 项目 | 规范 | 示例 |
|---|---|---|
| 需求 ID / BUG ID | 必须关联团队需求管理工具的唯一 ID，便于追溯 | `REQ-2024001`、`BUG-2024058` |
| 功能描述 | 使用小写字母 + 连字符，不超过 5 个单词，清晰表达核心内容 | `user-login-verify`，不要写成 `login` |
| 版本号 | 遵循语义化版本，格式为 `vX.Y.Z` | `release/v2.3.0` |

#### 3. 分支保护规则

| 规则项 | 要求 |
|---|---|
| 保护分支范围 | `main`、`develop` 设置为保护分支 |
| 禁止直接推送 | 保护分支禁止直接 `git push`，仅允许通过 PR 合并 |
| 代码审查 | 保护分支启用强制代码审查，至少 1 名审查人通过 |
| CI 检查 | 合并前必须 CI 检查通过 |
| 临时分支维护 | 功能分支、hotfix 分支等临时分支由创建者负责维护 |
| 分支清理 | 临时分支合并后及时删除，包括远程分支和本地分支 |
| 关联追溯 | PR 建议关联对应需求 ID / BUG ID，便于追溯 |

#### 4. 推荐分支流程

功能开发：main -> develop -> feature/* -> develop -> release/* -> main + develop
紧急修复：main -> hotfix/* -> main + develop
临时测试：任意开发分支 -> test/* -> 测试完成后删除，不合并主分支。


## Git commit

## Commit Message

Commit message 遵循 Conventional Commits（约定式提交）

``` Commit message
<type>(<scope>): <subject>
    <BLANK LINE>
<body>
    <BLANK LINE>
<footer>
```

1.type常用类型

| type | 含义 | 使用说明 |
|---|---|---|
| feat | 新功能 | 新增业务功能或能力 |
| fix | 修复bug | 产生diff并自动修复问题，适合一次提交直接修复问题 |
| to | 修复bug | 只产生diff不自动修复问题，适合多次提交；最终修复问题提交时使用fix |
| docs | 文档 | 文档变更 |
| style | 格式 | 不影响代码运行的变动，如空格、缩进、分号等 |
| refactor | 重构 | 不是新增功能，也不是修改bug的代码变动 |
| perf | 优化 | 提升性能、体验等优化 |
| test | 测试 | 增加测试相关代码 |
| chore | 杂项 | 构建过程或辅助工具变动 |
| revert | 回滚 | 回滚到上一个版本 |
| merge | 合并 | 代码合并 |
| sync | 同步 | 同步主线或分支的Bug修复 |
| ci | CI/CD | DevOps相关设置更改 |
| build | 构建 | 构建系统或者变更依赖 |


提交前检查清单

| 检查项 | 要求 |
|---|---|
| 提交粒度 | 一次提交只做一件事，不把多种改动混在一个commit里 |
| type | 必须是约定枚举值，不能自造类型 |
| scope | 能填则填；多个影响范围用 *；不填则省略括号 |
| subject | 不超过50个字符；建议中文；说清目的；结尾不加标点 |
| 格式 | 统一 type(scope):subject，冒号后不加空格 |
| 模糊描述 | 避免“update”“修改一下”“fix bug”等模糊描述 |
| 复杂变更 | 可在标题后空行写正文说明原因；关联issue可放footer，如 Closes #123 |
| Change log | 格式化message可用于自动化输出Change log |

#### 推荐使用的工具
vscode插件git-commit-plugin
commitlint：校验 commit message 是否符合规范
husky：Git hooks，提交前自动校验
commitizen / cz-git：交互式生成 commit message
semantic-release / standard-version：根据 commit 自动生成 changelog 和版本号


## 正文

记录你的过程、发现或观点。内容较多时，可以用多个二级标题分段。

## 总结

https://juejin.cn/post/7572841327294906420
