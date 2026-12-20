# 《巨洞冒险》Colossal Cave Adventure (1977 · 350 分经典完整版)

**简体中文** | [English](./README.en.md)

[![在线游玩](https://img.shields.io/badge/在线游玩-GitHub%20Pages-2ea44f?style=flat-square)](https://pronzcw.github.io/colossal-cave-1977/)
[![版本](https://img.shields.io/badge/1977%20原版-350%20分完整版-blue?style=flat-square)](#350-分满分构成速览)
[![零依赖](https://img.shields.io/badge/依赖-零第三方依赖-brightgreen?style=flat-square)](#本地运行)
[![协议](https://img.shields.io/badge/License-Apache%202.0-orange?style=flat-square)](./LICENSE)

> **1977 年 Will Crowther 原作 / Don Woods 扩充《Colossal Cave Adventure》（巨洞冒险）经典 350 分完整版 · 中英双语复古 CRT / 电传打字机网页终端**
>
> 致敬机核（GCORES）《游戏帝国》第三季 Vol.1《虚拟世界（上）：3亿年前的石灰岩与现在的电子游戏》（**重轻主讲**）——人类电子游戏史上第一个“虚拟世界”。

### ▶ 点开即玩（无需下载）

**https://pronzcw.github.io/colossal-cave-1977/**

支持电脑与手机浏览器（含机核 App 内置浏览器）直接打开畅玩，进度自动保存在本地浏览器。

---

## 核心特色

1. **100% 忠实还原 1977 年 Crowther & Woods 350 分完整版**
   - 直接基于公有领域原版 `advent.dat` 权威数据集与 PDP-10 Fortran 原始规则移植。
   - 完整收录全部 **140 个经典房间/地形拓扑**、全部 **55 个物件**（含全部 **15 件经典宝藏**）、**199 条原始消息**、**285 词词汇表**与 **9 级段位**（最高 `ADVENTURER GRANDMASTER` 传奇大宗师）。
   - 完整还原全部经典谜题与 NPC：小鸟与黑魔棒/绿巨蛇、挥魔棒唤水晶桥、双井室二次浇水爬魔豆藤、东井取油润锈门、三叉戟撬巨蛤滚出珍珠、软室枕头接明代花瓶、赤手空拳屠龙得波斯地毯、巨魔过桥费与 `FEE FIE FOE FOO` 召回金蛋、喂熊解金链并放熊吓退巨魔、5 名矮人与飞刀/小斧、海盗抢宝与同形迷宫藏宝、鸻鸟翡翠室与黑暗室、提灯 330 回合电量与贩卖机电池、维特尽头丢弃《今日洞穴探险》隐藏 +1 分、洞窟关闭与储藏室 `BLAST` 爆破结局。
   - 内置自动化通关测试脚本，实测可完整打通 **350/350 满分大宗师结局**。

2. **无缝中英双语体验（无剧透原味译文）**
   - 顶栏一键实时切换 **「中文」 / 「EN 1977」 / 「双语」**，切换时**整屏历史终端记录即时重绘**，随时对照 1977 英文原味。
   - 严格保持中文译文忠实于 1977 原版、不掺杂剧透提示。
   - 同时支持标准英文指令（含 1977 原版 5 字符截断与 `N/S/E/W/U/D/L/INV/SCORE/SAVE/LOAD` 简写）、自然中文指令（无需空格，如 `进建筑`、`拿提灯`、`开灯`、`解锁铁栅栏`）以及中英混输。

3. **三种复古年代质感主题 + 可选现代辅助面板**
   - **P39 磷绿 CRT** / **P3 琥珀 CRT** / **LA36 电传打字机牵引纸带** 一键切换，可选合成电传按键音效。
   - 底部快捷栏清晰标注 **`北 N / 南 S / 东 E / 西 W / 上 U / 下 D / 进 / 出`**，支持 `↑ / ↓` 指令历史、`Tab` 自动补全、多槽位本地存档/读档（`SAVE` / `LOAD`）、导出 `.txt` 游玩记录，并针对手机触摸与虚拟键盘做了专门适配。
   - **现代辅助面板默认收起**（还原 1977 年原教旨盲探体验）；按 **`F2`** 或点击顶栏 **「辅助面板」** 可展开：实时 350 分进度、提灯电量条、随身背包、**战争迷雾式已发现房间自动 SVG 拓扑简图**（支持触控拖拽缩放）、15 件宝藏图鉴，以及明确标注剧透的零扣分攻略提示。

---

## 本地运行

本项目**零第三方依赖**（无需 `npm install`；本地启动服务/CLI/测试仅需 Node.js 18+）：

```bash
# 启动本地复古 Web 终端（自动打开 http://127.0.0.1:1977/）
npm start

# Windows 用户也可直接双击 start.bat 启动

# 纯命令行 CLI 游玩
npm run cli                 # 默认中文
node play-cli.mjs --en      # 1977 原版英文
node play-cli.mjs --bilingual

# 运行 350/350 满分通关与全套自动化验证
npm test
```

---

## 350 分满分构成速览

| 计分项 | 满分 | 说明 |
| :--- | :---: | :--- |
| 基础分 | 2 | 开局自带 |
| 15 件经典宝藏 | 218 | 发现每件 +2；安全存回砖石建筑（井房）再加 10 / 12 / 14 分 |
| 零死亡存活 | 30 | 共 3 条命，每死亡一次扣 10 分 |
| 未提前放弃 | 4 | 正常通关结算获得 |
| 深入雾之大厅 | 25 | 触发矮人阶段即获探索奖 |
| 触发洞窟关闭 | 25 | 集齐全部 15 件宝藏后在洞内等待关闭倒计时 |
| 储藏室终局爆破 | 45 | 在关闭后的储藏室中正确位置执行 `BLAST` |
| 维特尽头隐藏分 | 1 | 将《今日洞穴探险》杂志丢在维特尽头（Witt's End） |
| 提示扣分 | 0 | 冲刺满分时开局选 **N（不看说明）** 且不接受官方扣分提示 |
| **总计** | **350** | **`ADVENTURER GRANDMASTER`（传奇大宗师）** |

---

## 项目结构

```text
colossal-cave-1977/
├── index.html                # 复古 CRT / 电传打字机静态入口（兼容任意子路径直接静态托管）
├── .nojekyll                 # GitHub Pages 静态直出标记
├── start.bat                 # Windows 一键双击启动脚本
├── server.js                 # 零依赖本地静态服务器（默认 1977 端口）
├── play-cli.mjs              # 纯终端命令行版本
├── public/
│   ├── style.css             # 磷绿 / 琥珀 / 电传纸带三主题、移动端 WebView 适配与辅助侧栏样式
│   └── app.js                # 终端交互、安全存档管理、触控 SVG 自动拓扑图与音效
├── src/
│   ├── data/
│   │   ├── advent-data.js    # 1977 公有领域原版 advent.dat 解析数据
│   │   └── zh-cn.js          # 全部 140 房间 / 55 物品 / 199 消息精译中文表（无剧透原味译文）
│   └── engine/
│       ├── rng.js            # 可确定性种子化 PRNG（支持精确存档复现）
│       ├── game.js           # 1977 经典 350 分核心引擎
│       ├── parser.js         # 中英双语指令解析器与三模式输出渲染器
│       └── hints-modern.js   # 可选辅助面板的零扣分攻略提示
└── tests/
    └── walkthrough-350.mjs   # 350/350 满分通关 + 1977 忠实度 + 双语 + 存档 + 子路径托管自动化验证
```

---

## 致谢与版权声明（Credits & License）

本项目为**免费、开源、非商业**的游戏史文化致敬作品，与任何现代商业重制版无关联。

- **原作与历史文本（Public Domain）**：《Colossal Cave Adventure》最初由 **Will Crowther**（1976）创作，并由 **Don Woods**（1977）扩充至经典 350 分完整版；其原始 `advent.dat` 文本与数据结构属于公有领域（Public Domain）。
- **引擎逻辑参考（Apache-2.0）**：本项目的 JavaScript 1977 规则引擎参考了 **Brandon Rhodes** 维护的经典 PDP-10 Fortran 忠实移植项目 [`brandon-rhodes/python-adventure`](https://github.com/brandon-rhodes/python-adventure)（Copyright 2010–2015 Brandon Rhodes，Apache License 2.0）。
- **灵感来源**：机核（GCORES）《游戏帝国》第三季 Vol.1《虚拟世界（上）：3亿年前的石灰岩与现在的电子游戏》（**重轻主讲**）。
- **本项目代码与中文译文授权**：采用 [Apache License 2.0](./LICENSE) 开源，欢迎学习、游玩与交流。
