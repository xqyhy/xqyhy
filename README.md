<!--
  xqyhy — GitHub Profile README
  ─────────────────────────────────────────────────────────────────
  配色  #CDB4DB 丁香紫 · #FFC8DD 浅粉 · #FFAFCC 玫瑰 · #BDE0FE 天蓝 · #A2D2FF 浅蓝
  底色  #12101A     卡面  #1A1B27     描边  #3A2F52
  ─────────────────────────────────────────────────────────────────
  自托管资产（你原有的文件，别删）
    assets/nowplaying.svg   F.36 正在播放
    assets/typing.svg       A.02 打字机
    assets/marquee.svg      B.05 图标轮播
  新增资产
    assets/banner-dark.svg · banner-light.svg    头图，跟随明暗模式
    assets/footer-dark.svg · footer-light.svg    页脚波浪
  ─────────────────────────────────────────────────────────────────
  只差两步
    1. 贪吃蛇从来没跑过（output 分支里没有图，页面上一直是裂图）：
       提交 .github/workflows/snake.yml → Actions 里手动 Run workflow 一次 →
       回来把 D.17 那段的注释壳拆掉
    2. G.39 天气 Action 上次拉取失败，把「天气拉取失败」直接写在页面上了，
       改好之前这里只留占位
  ─────────────────────────────────────────────────────────────────
-->

<!-- A.01 头图 -->
<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="assets/banner-light.svg" />
    <img src="assets/banner-light.svg" alt="xqyhy — 自托管 · 机器人插件 · Linux" width="100%" />
  </picture>
</p>

<!-- F.36 Now Playing -->
<p align="center">
  <img src="./assets/nowplaying.svg" width="100%" alt="now playing" />
</p>

<!-- A.02 打字机 -->
<p align="center">
  <img src="./assets/typing.svg" width="560" alt="break it, fix it, ship it" />
</p>

<p align="center">
  <b>自托管 · 机器人插件 · 折腾不止</b><br/>
  <sub>VPS 上常年跑着一堆服务，自己写的插件比用它们的人还多。</sub>
</p>

<p align="center">
  <a href="https://github.com/xqyhy?tab=followers"><img src="https://img.shields.io/github/followers/xqyhy?label=%E5%85%B3%E6%B3%A8&style=flat-square&color=CDB4DB&labelColor=1A1B27" alt="followers" /></a>
  <a href="https://github.com/xqyhy?tab=repositories"><img src="https://img.shields.io/github/stars/xqyhy?affiliations=OWNER&label=Stars&style=flat-square&color=FFAFCC&labelColor=1A1B27" alt="stars" /></a>
  <a href="mailto:fox__fox@qq.com"><img src="https://img.shields.io/badge/%E9%82%AE%E7%AE%B1-fox__fox%40qq.com-BDE0FE?style=flat-square&labelColor=1A1B27" alt="mail" /></a>
  <img src="https://komarev.com/ghpvc/?username=xqyhy&label=%E8%AE%BF%E9%97%AE&color=A2D2FF&style=flat-square" alt="views" />
</p>

---

## 关于

主要写 AstrBot 插件，也写点没人要、但自己天天用得上的东西。

原则只有一条：**只做能跑起来的东西**——一个文件解决一件事，不引入没必要的依赖。代码写得糙，
但每次都能跑；改起来不超过十分钟，因为从来不留第三层抽象。

- **在做** — [astrbot_plugin_parser](https://github.com/xqyhy/astrbot_plugin_parser)：一个链接丢进去，视频、图集、音频都能出来。
- **在折腾** — 自托管、反代、日志、VRChat，以及一切能让群聊安静一点的小工具。
- **在写** — 不定期把踩过的坑记下来，见下面「最近在写」。

## 技术栈

<!-- B.05 图标轮播 -->
<p align="center">
  <img src="./assets/marquee.svg" width="100%" alt="tech stack icon marquee" />
</p>

<details>
<summary><b>展开完整图标墙</b></summary>

<br/>

<p align="center">
  <img src="https://skillicons.dev/icons?i=py,ts,rust,js,go,c,cpp,docker,linux,nginx,sqlite,redis,git,githubactions,vim,vscode,postman,cloudflare,tailwind,vite&theme=dark" alt="skills" />
</p>

</details>

<p align="center">
  <code>PYTHON</code> · <code>TYPESCRIPT</code> · <code>RUST</code> · <code>BASH</code> · <code>NODE</code> · <code>VITE</code> · <code>VUE</code> · <code>TAILWIND</code> · <code>LINUX</code> · <code>DOCKER</code> · <code>NGINX</code> · <code>SQLITE</code>
</p>

## 公开仓库

<!-- E.25 仓库清单（原来的 pin 卡用的 github-readme-stats 已经 DEPLOYMENT_PAUSED，换成静态表） -->
| 仓库 | 是什么 |
| :-- | :-- |
| [**astrbot_plugin_parser**](https://github.com/xqyhy/astrbot_plugin_parser) | 高性能低耦合的万能链接解析器：视频 / 图集 / 音频，覆盖 A站、B站、抖音、TikTok、微博、小红书、快手、YouTube、推特。 |
| [**astrbot_plugin_log_analyzer**](https://github.com/xqyhy/astrbot_plugin_log_analyzer) | 自动监控、抓取、分析和修复日志问题，把排障做成流水线。 |
| [**astrbot_plugin_reread**](https://github.com/xqyhy/astrbot_plugin_reread) | 复读姬：复读阈值、概率、屏蔽名单、违禁词、冷却时间，全部可配。 |
| [**deep-shaft**](https://github.com/xqyhy/deep-shaft) | 《深井》，一个自己写的游戏。 |
| [**atskill**](https://github.com/xqyhy/atskill) | 让 bot 学会正确地 @ 人。 |
| [**astrbot_plugin_chat_limit**](https://github.com/xqyhy/astrbot_plugin_chat_limit) | 忽略指定 QQ、让 bot 闭嘴、限制对话次数。 |

其余：[jmcomic-Download](https://github.com/xqyhy/astrbot_plugin_jmcomic-Download) · [doubao-flavor](https://github.com/xqyhy/astrbot_plugin_doubao-flavor) · [vrc_friend_radar](https://github.com/xqyhy/astrbot_plugin_vrc_friend_radar) · [HGhub](https://github.com/xqyhy/HGhub) · [全部仓库 →](https://github.com/xqyhy?tab=repositories)

## 数据

<p align="center">
  <img height="200" src="https://github-profile-summary-cards.vercel.app/api/cards/profile-details?username=xqyhy&theme=tokyonight" alt="总览" />
</p>

<p align="center">
  <img height="200" src="https://github-profile-summary-cards.vercel.app/api/cards/stats?username=xqyhy&theme=tokyonight" alt="提交总量" />
  <img height="200" src="https://github-profile-summary-cards.vercel.app/api/cards/most-commit-language?username=xqyhy&theme=tokyonight" alt="主力语言" />
  <img height="200" src="https://github-profile-summary-cards.vercel.app/api/cards/productive-time?username=xqyhy&theme=tokyonight&utcOffset=8" alt="活跃时段" />
</p>

<p align="center">
  <img src="https://streak-stats.demolab.com?user=xqyhy&hide_border=true&background=1A1B27&ring=CDB4DB&fire=FFAFCC&currStreakLabel=FFC8DD&sideLabels=BDE0FE&dates=8E7FA3&currStreakNum=FFFFFF&sideNums=A2D2FF&card_width=1000" alt="连续提交" />
</p>

<p align="center">
  <img width="100%" src="https://ghchart.rshah.org/FFAFCC/xqyhy" alt="近十二个月贡献图" />
</p>

<!--
  D.17 蛇：这段默认关着，因为 output 分支里还没有图。
  先提交 .github/workflows/snake.yml，在 Actions 里 Run workflow 一次，
  等 output 分支出现 github-contribution-grid-snake*.svg 之后，删掉下面的注释壳。

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/xqyhy/xqyhy/output/github-contribution-grid-snake-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/xqyhy/xqyhy/output/github-contribution-grid-snake.svg" />
    <img alt="contribution snake" src="https://raw.githubusercontent.com/xqyhy/xqyhy/output/github-contribution-grid-snake.svg" width="100%" />
  </picture>
</p>
-->

## 最近在写

<!-- BLOG-POST-LIST:START -->

- 还没有内容，配好 Action 后自动填充

<!-- BLOG-POST-LIST:END -->

<!-- FEED-POST-LIST:START -->

- 还没有内容，配好 Action 后自动填充

<!-- FEED-POST-LIST:END -->

## 随手

<!-- F.32 每日一言 -->
<!-- QUOTE:START -->

> 先让它正确，再让它快，最后才让它好看。

<sub>— 每日一言</sub>

<!-- QUOTE:END -->

<!-- G.39 天气（Action 上次拉取失败，修好前保持占位，别让报错文案出现在页面上） -->
<!-- WEATHER:START -->

<sub>—</sub>

<!-- WEATHER:END -->

<p>
  <a href="https://github.com/xqyhy"><img src="https://img.shields.io/badge/GitHub-1A1B27?style=for-the-badge&logo=github&logoColor=CDB4DB" alt="GitHub" /></a>
  <a href="mailto:fox__fox@qq.com"><img src="https://img.shields.io/badge/Email-1A1B27?style=for-the-badge&logo=maildotru&logoColor=FFAFCC" alt="Email" /></a>
</p>

<p align="center">
  <sub><code>GITHUB.COM/XQYHY</code><br/>代码写得糙，但能跑；人有点懒，但不会跑。</sub>
</p>

<!-- 页脚波浪 -->
<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/footer-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="assets/footer-light.svg" />
    <img src="assets/footer-light.svg" alt="" width="100%" />
  </picture>
</p>
