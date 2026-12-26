---
title: 'AI 声明指南'
description: '梳理主流的 AI 声明方案：从四级 AI 标识、Not By AI 贴纸、代码徽章，到 AI 检测工具的能力与局限。'
publishDate: 2026-12-26
tags: [AI, 版权]
draft: false
aiLevel: 3
references:
  - title: 'AI Disclosure Badge — AI-assisted（Level 2）'
    url: 'https://aidisclosurebadge.com/levels/ai-assisted/'
  - title: 'Not By AI — Badge Usage Guidelines'
    url: 'https://notbyai.fyi/help/badge-usage-guidelines'
  - title: 'AI Honesty Badge'
    url: 'https://www.aihonestybadge.com/'
  - title: 'shylands/ai-honesty-badge（GitHub，CC0-1.0）'
    url: 'https://github.com/shylands/ai-honesty-badge'
  - title: 'AIMultiple — Top AI-Generated Text Detectors Comparison'
    url: 'https://aimultiple.com/ai-generated-text-detector'
  - title: 'Evaluating the reliability of AI detection tools in higher education（Springer）'
    url: 'https://link.springer.com/article/10.1007/s40979-026-00226-w'
  - title: 'AICD Bench: A Challenging Benchmark for AI-Generated Code Detection（arXiv 2602.02079）'
    url: 'https://arxiv.org/abs/2602.02079'
  - title: 'HybridCodeAuthorship: A Benchmark Dataset for Line-Level Code Authorship Detection（LREC 2026）'
    url: 'https://aclanthology.org/2026.lrec-1.117/'
  - title: 'Williams College OIT — GenAI Detectors FAQ'
    url: 'https://oit.williams.edu/announcements/genai-detectors-faq/'
---

2026 年，AI 生成内容已经无处不在。读者翻开一篇文章、开发者打开一个开源仓库，脑子里都会冒出同一个问题：**这到底是谁写的？** 是真人逐字敲出来的，还是 AI 生成后被人改了几笔？进行基本的 AI 披露我觉得是必要的，这样可以让人们在阅读之前就可以做好准备，如果是人亲手写的，那很有必要仔细阅读，如果大部分都是 AI 生成的，那么大致浏览，甚至交给 AI 继续总结都是可以的，这会让读者拥有更多的自主权。

面对 AI 生成标识这个问题，我找到了我认为比较好的分类依据，希望可以给读者一些参考。

## 文章 AI 标识

#### 二分类：Not By AI

[Not By AI](https://notbyai.fyi/) ，就像他的名字一样，不做分级，而是给“人类创作”一个**二元的承诺**。它的目标是让读者一眼知道“你的作品是由真人创作的”。

Not By AI 目前有三类贴纸：

| 贴纸                             | 适用内容                                         |
| -------------------------------- | ------------------------------------------------ |
| **Painted By Human, Not By AI**  | 数字或传统绘画、插画、音乐、动画等               |
| **Written By Human, Not By AI**  | 博客、文章、书籍、研究，以及**代码**等文本类内容 |
| **Produced By Human, Not By AI** | 音频、视频、表演，以及整体创作理念               |

Not By AI 的“验证方式”靠的是**人工审核 + 公开作品页**。其具体流程是下面的方式：

1. **提交创作**：在网站提交作品的信息、创作理念，以及能证明作者身份的材料，例如草稿、创作过程的录屏等。
2. **等待人工审核**：官方给出的等待时间约为 3 个工作日，材料不全会被指出。
3. **获得 Project Page 并嵌入贴纸**：审核通过后会得到一个公开的作品页面，然后把贴纸放进作品里，尽量链接回这个页面。

**90% 规则**是使用贴纸的前提：作品至少要有 **90% 由人创作**。官方同时声明，**Not By AI 不是 AI 检测工具**，它是一份自我承诺加人工审核。

另外，自 2025 年 3 月 1 日起，**AI 翻译不再算作允许用途**（旧作品不追溯）。即便在 10% 的额度内，AI 输出也不能决定作品的核心含义或创作方向；当一个项目混合了人类与 AI 内容时，只能贴与实际相符的那一枚贴纸。

**价格与使用规范**：非商用项目免费；订阅 5 美元/月起，包含贴纸和公开 Project Page；商用且不想走审核流程，可以一次性支付 99 美元直接下载贴纸。贴纸不能修改，需保留至少约一个字母 x 高度的留白，屏幕显示高度不低于 42px，并提供 PNG / SVG / EPS 等格式。

#### 四级标识：aiDisclosureBadge

[aiDisclosureBadge.com](https://aidisclosurebadge.com/)（由 Tattletag 维护）是目前最系统的分级披露方案。它的核心逻辑只有一句话：**绿色表示没有使用 AI，紫色表示由 AI 制作**，中间两级覆盖大多数人的真实工作方式。四个等级如下：

| 级别 | 名称 | 含义 |
| --- | --- | --- |
| Level 1 | **Human-made** | 没有 AI 接触文字、图像、声音或代码 |
| Level 2 | **AI-assisted** | 人完成作品，AI 协助调研、编辑、翻译或提供思路 |
| Level 3 | **AI-made, human-checked** | AI 完成大部分，人负责检查、修改并为其负责 |
| Level 4 | **AI-generated** | 由 AI 生成，几乎没有人工编辑 |

四个等级的 **pill** 徽章如下（依次为 Level 1 至 Level 4）：

<div class="badge-row">
  <a href="https://aidisclosurebadge.com/levels/human-made/" target="_blank" rel="noopener noreferrer"><img src="https://aidisclosurebadge.com/b/en/pill-human-made-light.svg" alt="Human-made (Level 1). AI disclosure badge by Tattletag" width="138" height="28" loading="lazy"></a>
  <a href="https://aidisclosurebadge.com/levels/ai-assisted/" target="_blank" rel="noopener noreferrer"><img src="https://aidisclosurebadge.com/b/en/pill-ai-assisted-light.svg" alt="AI-assisted (Level 2). AI disclosure badge by Tattletag" width="124" height="28" loading="lazy"></a>
  <a href="https://aidisclosurebadge.com/levels/ai-made-human-checked/" target="_blank" rel="noopener noreferrer"><img src="https://aidisclosurebadge.com/b/en/pill-ai-made-human-checked-light.svg" alt="AI-made, human-checked (Level 3). AI disclosure badge by Tattletag" width="216" height="28" loading="lazy"></a>
  <a href="https://aidisclosurebadge.com/levels/ai-generated/" target="_blank" rel="noopener noreferrer"><img src="https://aidisclosurebadge.com/b/en/pill-ai-generated-light.svg" alt="AI-generated (Level 4). AI disclosure badge by Tattletag" width="136" height="28" loading="lazy"></a>
</div>

注：徽章上的文字是英文，SVG 目前只提供英文版；站点的界面语言则有英、德、西、法、葡可选。除 pill 外，网站还提供五种形式**88×31 网页按钮**、**stamp（印章）**、**Disclosure Facts**、**receipt（小票）**、**footer line（页脚文字）**。

此外还可以选择语言（英、德、西、法、葡）、浅色/深色、描边、尺寸，以及是否显示日期；也提供一些幽默版本（如 “Contains traces of AI”、“A robot wrote it. A human said fine.”），但 humor 徽章角落里仍然会标出真实的等级，玩笑归玩笑，声明要准确。

**那如何使用呢？**，很简单，每个徽章就是一张 SVG 加一条普通链接，没有任何脚本，也不设 Cookie，所以不需要额外的 Cookie 提示。官方给出的嵌入方式类似：

```html
<a href="https://aidisclosurebadge.com/levels/ai-assisted/"
   title="AI-assisted: AI disclosure badge by Tattletag">
  <img src="https://aidisclosurebadge.com/b/en/pill-ai-assisted-light.svg"
       width="124" height="28"
       alt="AI-assisted (Level 2). AI disclosure badge by Tattletag"
       style="border:0">
</a>
```

也可以放到主题页脚或 README 中。所有内容完全免费，包括商用，唯一的要求是**保留徽章上的链接**，让它能指向对应等级的解释页。

顺便说一句，本博客版权栏里的 `AI use / L2 AI-assisted` 采用的就是这套四级分级，具体展示形式做成了与 Author、Copyright 一致的文字列。

## 代码 AI 标识：AI Honesty Badge

前面的都是文章创作类的标识，那么 [AI Honesty Badge](https://www.aihonestybadge.com/)（作者 Steven Hylands）是**为代码和 README 量身定做**的轻量方案。它开源在 GitHub 的 [`shylands/ai-honesty-badge`](https://github.com/shylands/ai-honesty-badge)，采用 CC0 1.0 协议，可自由使用、无需署名。作者把它的定位形容为“honesty box”（诚实盒）：**没有验证机制，完全靠自我声明**。

它分为三级：

| 徽章 | 判定标准 | 例子 |
| --- | --- | --- |
| **No AI** | 人从头做到尾，至多使用拼写检查和基础语法修正 | 自己写、自己改的博客文章 |
| **AI Assisted** | 人主导方向，AI 在想法、草稿、图像或代码上提供帮助，即使大部分输出来自 AI | 人设计并指挥、由 AI 工具写代码的应用 |
| **AI Generated** | AI 根据人的需求完成作品，人只负责提出、挑选和检查，没有太多塑造 | 输入一次提示词就直接发布的文章或图片 |

官方的关键判断是：**看“谁主导了工作”，而不是“谁敲了键盘”**。对开发者来说，这三级其实覆盖了日常的几种情况：完全不借助 AI 写代码、用 Copilot/Claude 辅助编码但自己把控设计、或者让 AI 一次性生成整个模块再检查。

**代码嵌入方式**非常直接，README 里一行 Markdown 即可：

```markdown
[![No AI](https://www.aihonestybadge.com/badges/no-ai-small.svg)](https://www.aihonestybadge.com)
```

```markdown
[![AI Assisted](https://www.aihonestybadge.com/badges/ai-assisted-small.svg)](https://www.aihonestybadge.com)
```

```markdown
[![AI Generated](https://www.aihonestybadge.com/badges/ai-generated-small.svg)](https://www.aihonestybadge.com)
```

所有 SVG 和透明 PNG 都可以自行托管，无需注册、无脚本、无追踪，也允许直接热链，个人和商用都免费。

**更“开发者向”的几个特性**：

- 项目自带 **Claude Code 插件**，安装后可以让 AI 根据本次会话的实际经过自行挑选合适的徽章，并且不会把 AI 起草的内容标成 No AI：

  ```
  /plugin marketplace add shylands/ai-honesty-badge
  /plugin install ai-honesty-badge@ai-honesty-badge
  ```

- 对于 Cursor、Codex、Copilot 等其他工具，可以在 `AGENTS.md`、`CLAUDE.md` 等规则文件里指向 `https://www.aihonestybadge.com/llms.txt`，让模型按同样的规则选择。
- 网站提供 **AI contribution policy** 生成器，帮助维护者在仓库里放一份 `AI_POLICY.md`，提前说明项目接受多少 AI 贡献。例如社区项目 Baystation12 的 README 就写着 “Generative AI is not welcome here”，选择 No AI；Tiny Tapeout 则有五个仓库挂着 AI Assisted。这比事后猜测代码来源要有用得多。

## 检测工具

徽章是“自报家门”，检测工具则是“第三方猜测”。它们看起来能回答同一个问题，但后者的可靠性远没有想象中高。

### 文本检测

目前常见的文本检测工具有 GPTZero、Pangram、Originality.ai、Copyleaks、Sapling 等。AIMultiple 用 1000 篇英文文本（250 篇人类文本 + 750 篇由多种模型生成、含手改和“AI 拟人化”处理的文本）做过一次横评，准确率大致是：

| 工具 | 准确率 | 人类文本得分 | AI 文本得分 |
| --- | --- | --- | --- |
| GPTZero | 89.8% | 99.9% | 86.5% |
| Pangram | 87.4% | 100% | 83.2% |
| Originality.ai | 87.4% | 97.7% | 83.9% |
| Sapling | 80.7% | 98.2% | 74.8% |
| Copyleaks | 70.7% | 100% | 61.0% |

### 代码检测

对开发者来说更有价值的问题是：这段代码是不是 AI 写的？遗憾的是，**代码检测目前比文本检测更不成熟**。

- **AICD Bench**（EACL 2026，arXiv 2602.02079）是号称最全面的 AI 生成代码检测基准。它指出已有数据集大多只是“人类 vs 机器”的二元分类，而且局限在分布内场景；对现有检测器的评测显示，在分布偏移、混合代码或对抗性改写的情况下，它们的表现**远低于实用水平**。
- **HybridCodeAuthorship**（LREC 2026）专门研究混合代码库中的**行级**归属检测。在这项基准上，表现最好的检测器 AIGCode Detector 的 F1 只有 **0.48（行级）** 和 **0.56（块级）**——换句话说，连一半都不到。

这很容易理解：代码风格高度规范，AI 写出的代码与人类写的代码在语法、命名习惯上本来就趋同；而真实的仓库往往是人和 AI 协作改出来的，单看一段代码很难判断是谁敲的。

至于技术路线，除了统计检测器之外还有**水印与来源认证**：Google 的 SynthID 会在生成时微调用词或像素以嵌入水印，C2PA Content Credentials 则附带签名的来源记录，OpenAI 与 Google 也在 2026 年 5 月宣布共同采用。但这些机制只对“愿意打标”的模型有效，一旦经过大幅改写或翻译，检测效果就会明显下降；对代码来说也没有普遍可用的方案。

这里有一个网站 [isvibecoded](https://isvibecoded.com/)，可以查看 GitHub 仓库上的代码 AI 参与贡献的比例，如果有兴趣的话可以一试。

但是我觉得对于程序员来讲，更多的是对 AI 生成的代码可持续性存在疑惑，其性能目前应该比手搓的好多了，或许再到以后，结构性问题也不将存在。

### 对开发者更现实的做法

既然检测不可靠，与其指望工具去“鉴定”代码，不如把声明做在前面：

- 在 README 里放 **AI Honesty Badge**，说明项目的 AI 参与度；
- 在仓库里加入 `AI_POLICY.md` 或贡献指南，明确说明 PR 中 AI 生成代码的接受程度；
- 保留清晰的提交历史和 PR 说明，必要时注明哪些部分由 AI 辅助完成。

## 总结

本博客的文章底部采用的是四级方案（本文为 AI-made, human-checked，即 Level 3），至于开源仓库，README 里挂一枚 AI Honesty Badge 或者写一份 AI 政策，大概是 2026 年最省事的做法。

写这篇文章的初衷其实很简单：我自己也在用 AI 查资料、写代码、改文章，与其对它避而不谈，不如把用了多少摆到明面上。这些徽章和贴纸都不完美——没有防伪，也拦不住存心造假的人——但它们提供了一种低成本的诚实：愿意主动交代 AI 参与了什么，读者也就更有理由相信剩下的部分。工具会变，规则也会变，但「让人知道这是谁做的」这件事，大概会一直在。至于这篇文章本身，你可以从底部的 AI use 标识里看到它的来历：AI 完成了大部分内容，我逐句检查、修改过，并为此负责。

<style>
  /* 仅作用于本文：让四个级别的徽章横向排列，窄屏下自动换行 */
  #content .badge-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.75rem 1.25rem;
    margin: 1rem 0;
  }
  #content .badge-row a {
    display: inline-flex;
    text-decoration: none;
  }
  #content .badge-row img {
    max-width: none;
  }
  #content .badge-row a > img + span {
    display: none;
  }
  @media (max-width: 640px) {
    #content .badge-row {
      gap: 0.625rem 1rem;
    }
  }
</style>
