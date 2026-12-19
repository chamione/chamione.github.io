---
title: License
description: 讲解主流的许可证
publishDate: 2026-12-13
tags: [License]
draft: false
updatedDate: 2026-12-14
# 修改已发布文章时，可填写 updatedDate。
---

开源软件已经成为现代软件开发的重要基础。无论是日常使用的操作系统、编程语言，还是各类开发框架与第三方依赖库，我们几乎每天都在与开源软件打交道。然而，相较于对开源软件本身的关注，我们往往容易忽略其背后的开源许可证。

一份开源软件能否用于商业项目？修改后的代码是否必须公开？当我们决定将自己的项目开源时，又该如何选择合适的许可证？这些问题都与开源许可证密切相关。

本文将从开源的历史与发展讲起，介绍几种常见的开源许可证，梳理它们在授权范围、使用限制及再分发要求等方面的差异，并结合实际应用场景，探讨如何为自己的项目选择合适的许可证。

## 什么是开源许可证(Open Source License)

开源许可证，也叫开源协议，是一份官方的授权条款，对软件的使用、复制、修改和再发布进行限制，由此针对不同的方式产生了不同的许可证，常见的许可证有：Apache、MIT、BSD、GPL、LGPL、MPL、SSPL等，他们大致可以分为两大类：宽松自由软件许可协议(Permissive free software licence)和著佐权许可证(copyleft license)。

**两者最大的区别在于对衍生软件的开源要求。** 当软件被修改并重新发布时，Copyleft（著佐权许可）要求衍生软件继续遵循相应的开源条款，提供源代码；而 Permissive License（宽松式许可）则允许开发者自行决定是否公开源代码，甚至可以将衍生软件作为专有软件发布。

注意到，开源许可证之间的差异巨大，那这是为什么呢？这就要从开源的历史说起了。在开源的发展历程中，有两个极具代表性的组织，它们对开源有着不同的理解。

- FSF（Free Software Foundation，自由软件基金会）：由 Richard Stallman（RMS）于 1985 年创立，主张软件自由，强调用户使用、研究、修改和分享软件的权利。为了保障这些自由，FSF 推出了以 Copyleft 为核心的 GPL 许可证。
- OSI（Open Source Initiative，开放源代码促进会）：由 Bruce Perens 和 Eric S. Raymond（ESR）于 1998 年共同创立，更关注开放源代码带来的实际价值，致力于推动开源软件在工业界和商业领域的普及，并负责维护开源定义及审核开源许可证。

FSF 更强调软件自由的价值理念，而 OSI 更强调开源协作的实际效益。 两者虽然出发点不同，但都对现代开源生态的发展起到了重要作用。

## 常见开源协议介绍

#### BSD

BSD（Berkeley Software Distribution，伯克利软件发行版）是一类非常宽松的开源许可证，允许使用者自由地使用、修改和分发源代码，也允许将修改后的代码作为专有软件发布和销售。

BSD 存在多个版本，以常见的 BSD 3-Clause 为例，使用者需要遵守以下三个条件：

- **源码分发**：保留原有的版权声明、许可条款和免责声明。
- **二进制分发**：在随附的文档或其他材料中保留上述声明及条款。
- **禁止背书**：未经许可，不得以原作者、所属机构或贡献者的名义为衍生产品进行宣传或背书。

BSD 在鼓励代码共享的同时，也为开发者保留了充分的自主权，因此对商业软件的集成和二次开发十分友好。

#### GPL

GPL（GNU General Public License，GNU 通用公共许可证）是最具代表性的 Copyleft 许可证之一。

与 BSD 等宽松式许可证不同，GPL 强调软件自由的延续。开发者可以自由地使用、修改和分发软件，但在对外发布衍生作品时，必须继续遵循 GPL，并按照协议要求提供相应的源代码。

**GPL 允许商业使用和销售，但不允许将受其约束的衍生作品闭源发布。**

我们熟知的 Linux 内核（[The Linux Kernel documentation](https://www.kernel.org/doc/html/v7.3/process/license-rules.html?utm_source=chatgpt.com)）采用的就是 GPL v2。

#### LGPL

LGPL（GNU Lesser General Public License，GNU 宽通用公共许可证）是 GPL 的一种相对宽松的变体，主要为软件库的使用场景而设计。

与 GPL 不同，LGPL 允许闭源软件在满足相关条件的情况下，通过链接（Link）的方式使用 LGPL 软件库，而无须公开自身的源代码。但如果开发者对软件库本身进行了修改并对外发布，则仍需按照协议要求提供修改后软件库的源代码。

**简单来说，LGPL 允许调用它的软件闭源，但要求软件库本身的修改在发布时保持开源。**

#### MIT

MIT 许可证源自麻省理工学院（Massachusetts Institute of Technology），又称“X许可协议”（X License）或“X11许可协议”（X11 License），是目前最为宽松的开源许可证之一。

使用者可以自由地使用、复制、修改、分发甚至销售软件，也可以将其用于闭源的商业项目。其核心要求仅是在软件的副本或实质性部分中保留原有的版权声明和许可声明。

相比 BSD 3-Clause，MIT 少了禁止借用原作者名义进行宣传的明确条款，整体更加简洁。

#### Apache 2.0

Apache License 2.0 是由 Apache 软件基金会（Apache Software Foundation，ASF）发布的一种宽松式开源许可证。

与 MIT 和 BSD 类似，Apache 2.0 允许开发者自由地使用、修改和分发软件，也允许将其用于闭源商业项目，但在重新发布时需要满足以下条件：

- 保留原有的许可证及相关版权声明。
- 对修改过的文件进行明确标注。
- 如果原项目包含 `NOTICE` 文件，则需按要求保留其中适用的声明。

**Apache 2.0 最大的特点在于明确提供了专利授权（Patent Grant）**，在一定程度上降低了使用相关代码所面临的专利风险。因此，Apache 2.0 在企业级开源项目中十分常见。

#### MPL

MPL（Mozilla Public License，Mozilla 公共许可证）是一种介于 GPL 和 MIT 之间的弱 Copyleft 许可证。

**MPL 最大的特点是以文件为单位约束开源范围。**

以 MPL 1.1 为例，如果开发者修改了受 MPL 保护的源文件，并将其对外发布，则需要按照协议要求公开这些文件的源代码。而独立编写、未包含 MPL 代码的其他文件，则可以使用不同的许可证，甚至保持闭源。这种机制使开发者能够在同一个项目中同时维护开源代码和专有代码，在代码共享与商业利益之间取得平衡。

#### EPL

EPL（Eclipse Public License，Eclipse 公共许可证）是由 Eclipse 基金会推出的一种弱 Copyleft 许可证。

EPL 允许开发者自由地使用、修改和分发软件，也允许将其集成到商业产品中。

以 EPL 1.0 为例，开发者在重新发布受 EPL 约束的软件及其修改版本时，需要提供相应的源代码及获取方式。但对于独立存在且不构成原软件衍生作品的模块，则无须采用 EPL，也可以保持闭源。

**相比 GPL，EPL 更加注重模块之间的独立性**，因此比较适合插件系统、开发工具以及模块化的软件项目。

## Creative Commons（知识共享协议）

Creative Commons（简称 CC）是一系列面向创作内容的公共许可协议，主要用于文章、图片、视频、设计作品等，通常不建议直接用于软件源代码。

CC 协议由四种基本许可要素组成，如下图所示：

| 标识 | 许可要素 | 英文名称 | 含义 |
| :---: | --- | --- | --- |
| <img src="https://mirrors.creativecommons.org/presskit/icons/by.svg" alt="BY" width="24" height="24" loading="lazy"> | **BY（署名）** | Attribution | 使用作品时必须注明原作者 |
| <img src="https://mirrors.creativecommons.org/presskit/icons/sa.svg" alt="SA" width="24" height="24" loading="lazy"> | **SA（相同方式共享）** | ShareAlike | 分享改编作品时须采用相同或兼容的许可协议 |
| <img src="https://mirrors.creativecommons.org/presskit/icons/nc.svg" alt="NC" width="24" height="24" loading="lazy"> | **NC（非商业性使用）** | NonCommercial | 未经授权不得用于商业目的 |
| <img src="https://mirrors.creativecommons.org/presskit/icons/nd.svg" alt="ND" width="24" height="24" loading="lazy"> | **ND（禁止演绎）** | NoDerivatives | 未经授权不得公开分享改编作品 |

通过不同的组合，形成了六种常见的许可协议。[Creative Commons](https://creativecommons.org/cc-licenses/?utm_source=chatgpt.com)
| CC BY | CC BY-SA | CC BY-NC |
| :---: | :---: | :---: |
| [<img src="https://licensebuttons.net/l/by/4.0/88x31.png" alt="CC BY" loading="lazy">](https://creativecommons.org/licenses/by/4.0/) | [<img src="https://licensebuttons.net/l/by-sa/4.0/88x31.png" alt="CC BY-SA" loading="lazy">](https://creativecommons.org/licenses/by-sa/4.0/) | [<img src="https://licensebuttons.net/l/by-nc/4.0/88x31.png" alt="CC BY-NC" loading="lazy">](https://creativecommons.org/licenses/by-nc/4.0/) |
| **CC BY-ND** | **CC BY-NC-SA** | **CC BY-NC-ND** |
| [<img src="https://licensebuttons.net/l/by-nd/4.0/88x31.png" alt="CC BY-ND" loading="lazy">](https://creativecommons.org/licenses/by-nd/4.0/) | [<img src="https://licensebuttons.net/l/by-nc-sa/4.0/88x31.png" alt="CC BY-NC-SA" loading="lazy">](https://creativecommons.org/licenses/by-nc-sa/4.0/) | [<img src="https://licensebuttons.net/l/by-nc-nd/4.0/88x31.png" alt="CC BY-NC-ND" loading="lazy">](https://creativecommons.org/licenses/by-nc-nd/4.0/) |

除此之外，我们在学术论文投稿平台（如 arXiv）上还经常能够看到以下两种标识。

| 协议标识 | 协议名称 | 说明 |
| :---: | --- | --- |
| [<img src="https://licensebuttons.net/p/zero/1.0/80x15.png" alt="CC0" loading="lazy">](https://creativecommons.org/publicdomain/zero/1.0/) | CC0（No Rights Reserved） | 作者在法律允许的范围内尽可能放弃著作权及相关权利，允许他人自由使用、修改和商用，无须署名 |
| [<img src="https://img.shields.io/badge/arXiv-License-black?style=flat-square&logo=arxiv&logoColor=white" alt="arXiv" loading="lazy">](https://info.arxiv.org/help/license/index.html) | arXiv 永久非独占许可 | 作者保留著作权，同时授予 arXiv 永久、非独占的传播权，并未因此授予公众自由修改和再分发的权利 |

其中，CC0 是一种公共领域贡献工具，而 arXiv 永久非独占许可则是平台特有的授权方式，两者均不属于上述六种标准 CC 许可协议。

## 如何选择许可证

通过对比以下五种常见的开源许可证，我们可以直观地看出它们之间的差异。

| 许可证 | 宽松程度 | 能否闭源发布 | 核心约束 | 常见应用场景 |
| --- | --- | --- | --- | --- |
| **GPL** | 严格（强 Copyleft） | 衍生作品不可闭源 | 分发衍生作品时，须遵循 GPL 并提供相应源码 | 操作系统、开源应用软件 |
| **LGPL** | 适中（弱 Copyleft） | 满足条件时可闭源 | 修改并分发库时须提供相应源码，允许闭源程序在满足条件时链接该库 | SDK、底层函数库 |
| **MIT** | 非常宽松 | 允许 | 保留版权声明和许可声明 | 前端框架、个人工具、初创项目 |
| **BSD 3-Clause** | 宽松 | 允许 | 保留版权声明、许可条件及免责声明，未经许可不得借原作者名义推广 | 操作系统、基础设施 |
| **Apache 2.0** | 宽松（含专利授权） | 允许 | 保留许可及相关声明，标注修改内容，明确授予相关专利权利 | 企业级项目、涉及专利的项目 |

不过，了解了这些许可证之间的区别，面对自己的项目时，究竟该如何选择，可能仍然让人有些摸不着头脑。

好在开源社区中一直流传着一张非常经典的许可证选择流程图，相信不少人都曾见过它（如果没有，那今天就在这里见到了）。

![alt text](images/choose_license.png)

只需要根据自己的需求，依次回答几个简单的问题，就能找到比较适合自己项目的开源许可证。


## 总结

开源许可证是开源生态得以持续运转的重要制度基础。它明确了开发者与使用者之间的权利和义务，也为软件的共享、协作与创新提供了保障。

从强调软件自由延续的 GPL，到鼓励代码广泛复用的 MIT，不同的许可证体现了不同的开源理念。许可证本身并无绝对的优劣之分，具体的选择取决于项目的定位、发展目标以及开发者对代码后续使用方式的期望。

开源并不意味着放弃版权，也不意味着使用者可以不受限制地使用源代码。

对于开发者而言，理解并遵守他人的开源许可证，与为自己的项目选择合适的许可证同样重要。这既是对他人劳动成果的尊重，也是参与开源社区、维护开源生态的基本准则。