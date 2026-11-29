---
# 本文件按网页从上到下排列。请修改字段值，保留字段名、列表符号和缩进。
# 页面标题
title: About

# 自我介绍。空行分隔段落。
intro: |-
  Developer / Designer

  你好，我是Chamione。

  目前在上海交通大学计算机学院攻读博士学位。
  我的研究方向仍然处于探索当中，人应该专注自己热爱的事情。

  我期待通过实习丰富自己的经历。


# 爱好。每项占一行，复制一行可添加新条目。
hobbiesTitle: 0x0 Hobbies
hobbies:
  - 'Coding：VSCode 唯一的神！'
  - 'Games：明日方舟 > GTA series > 荒野大镖客2'
  - 'Sports：羽毛球；骑行；滑雪？（想象自己很帅的样子）'
  - 'Store：我是赛博仓鼠，会存下很多自己喜欢的影视作品'

# 座右铭和可点击揭开的文字。
motto: 求知若愚，虚怀若谷。
spoiler: 山止川行，风禾尽起！

# 工具卡片。每组以 title 命名，icon 对应 src/assets/tools 下的 SVG 文件。
toolsTitle: 0x1 Tools
toolsIntro: '下面是我正在使用的工具：'
toolGroups:
  - title: 'Design'
    tools:
      - name: 'Photoshop'
        description: 'Picture Editing'
        href: 'https://www.adobe.com/products/photoshop'
        icon: 'photoshop.svg'
      - name: 'Premiere Pro'
        description: 'Video Editing'
        href: 'https://www.adobe.com/products/premiere'
        icon: 'premiere.svg'
      - name: 'Figma'
        description: 'Vector Drawing'
        href: 'https://www.figma.com/'
        icon: 'figma.svg'
  - title: 'Productivity'
    tools:
      - name: 'Chrome'
        description: 'Browser'
        href: 'https://www.google.com/chrome/'
        icon: 'chrome.svg'
      - name: 'Tailscale'
        description: 'VPN'
        href: 'https://tailscale.com/'
        icon: 'tailscale.svg'
      - name: 'Notion'
        description: 'Note Taking'
        href: 'https://www.notion.so/'
        icon: 'notion.svg'
      - name: 'Zotero'
        description: 'Reference Management'
        href: 'https://www.zotero.org/'
        icon: 'zotero.png'
      - name: 'Didd'
        description: 'Task Management'
        herf: 'https://dida365.com/'
        icon: 'dida.svg'
  - title: 'Development'
    tools:
      - name: 'Scoop'
        description: 'Package Manager 4 Win'
        href: 'https://scoop.sh/'
        icon: 'scoop.svg'
      - name: 'Homebrew'
        description: 'Package Manager 4 Mac'
        href: 'https://brew.sh/'
        icon: 'homebrew.svg'
      - name: 'VS Code'
        description: 'GUI IDE'
        href: 'https://code.visualstudio.com/'
        icon: 'vscode.svg'
      - name: 'Neovim'
        description: 'CLI IDE'
        href: 'https://neovim.io/'
        icon: 'neovim.svg'
      - name: 'Cursor'
        description: 'AI Code Editor'
        href: 'https://cursor.com/agents'
        icon: 'cursor.svg'
      - name: 'Pi'
        description: 'AI Code Terminal'
        href: 'https://pi.dev/'
        icon: 'pi-agent.svg'
  - title: 'Terminals'
    tools:
      - name: 'MacOS Sequoia & Macbook_Chamine'
        description: 'MacBook Air M1 (Mac)'
        href: 'https://www.apple.com/macos/'
        icon: 'apple.svg'
      - name: 'Windows 11 & Studio_Chamine'
        description: 'ASUS ROG Strix 7 (Win)'
        href: 'https://news.microsoft.com/windows11-general-availability/'
        icon: 'windows11.svg'
  - title: 'Servers'
    tools:
      - name: 'DSM & Nas_Chamine'
        description: 'Synology NAS with 4T'
        href: 'https://www.synology.cn/zh-cn'
        icon: 'synology.svg'
      - name: 'Ubuntu 24.04 LTS (Plan)'
        description: 'Linux Distribution'
        href: 'https://ubuntu.com/'
        icon: 'ubuntu.svg'

# 社交网络。link 是个人主页；不用显示实时统计时可删除 api。
socialTitle: 0x2 Social Networks
socialIntro: Lorem ipsum dolor sit amet, vidit suscipit at mei. Quem denique mea id. Usu ei regione indoctum dissentiunt, cu meliore fuisset mei, vel quod voluptua ne.
socialLinks:
  - platform: GitHub
    icon: github
    link: https://github.com/chamione
    text: followers
    api: github/chamione
  - platform: Hugging Face
    icon: huggingface
    link: https://huggingface.co/chamione
    text: followers

# 折叠栏。gossipTitle 是折叠按钮标题，gossip 是展开后显示的正文。
gossipsTitle: 0x3 Gossips
gossipTitle: Lorem ipsum
gossip: Lorem ipsum dolor sit amet, vidit suscipit at mei. Quem denique mea id. Usu ei regione indoctum dissentiunt, cu meliore fuisset mei, vel quod voluptua ne. Ex dicat impedit mel, at eum oratio possit voluptatum.

# 关于本站。先显示历史时间线，再显示服务列表。
blogTitle: 0x4 About Blog
historyIntro: 'Website history:'
history:
  - date: '2026-11-29'
    content: 'Website refactored using <a href="https://astro.build/" target="_blank">Astro</a> and <a href="https://github.com/srleom/astro-theme-resume" target="_blank">Astro Theme Resume</a>'
  - date: '2024-07-26'
    content: 'Website abstracted as a theme and published on <a href="https://github.com/cworld1/astro-theme-pure"target="_blank">Github</a>'
  - date: '2026-11-29'
    content: 'Began writing website docs'
blogIntro: 'The smooth operation and personalized customization of website also rely on the resources and technical support provided by the following excellent projects/service providers:'
services:
  - label: Domain
    links: [{ title: Vercel, url: '#' }]
  - label: Framework & Theme
    links:
      - { title: Astro, url: 'https://astro.build/' }
      - { title: Astro Theme Pure, url: 'https://github.com/cworld1/astro-theme-pure' }
  - label: Site hosting
    links: [{ title: Vercel, url: 'https://vercel.com/' }]
  - label: CI/CD
    links: [{ title: Vercel Workflow, url: 'https://vercel.com/workflow' }]
  - label: Comment system
    links: [{ title: Waline, url: 'https://waline.js.org/' }]
  - label: Visits
    links:
      - { title: Supabase, url: 'https://supabase.com/' }
      - { title: Waline, url: 'https://waline.js.org/' }
  - label: Other statistics
    links: [{ title: Substats, url: 'https://github.com/spencerwooo/substats' }]

# 动态签名由页面自动放在服务列表之后。
---
