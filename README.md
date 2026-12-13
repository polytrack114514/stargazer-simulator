# Stargazer Simulator · 天文爱好者模拟器

第一人称天文观测与天文摄影模拟器。玩法参考 Steam 上的同名作品：在真实星空下架设望远镜、用星桥法寻找目标、通过目镜观察月球环形山与深空天体，再把它拍下来。

本仓库是从零开始的独立实现，使用**真实星表 + 实时天体定位**，不是贴图天球。

---

## 为什么用 Web（TypeScript + Three.js）而不是一开始就做 EXE

这类游戏的"内容"绝大部分是**程序化数据与数学**，而不是手工 3D 资产，这直接改变了技术选型的结论：

| 维度 | Web + Three.js（本项目） | Godot 4 原生 | Unity 6 原生 |
| --- | --- | --- | --- |
| 核心工作匹配度 | 高：坐标变换、光学、曝光全是 double 数值计算，TS 写起来最快 | 中：GDScript 偏慢，C# 可用 | 中 |
| 画面上限 | 中高：WebGL2 / WebGPU，点云 + 程序化纹理足够 | 高 | 最高 |
| 迭代速度 | 最快：热更新、改完即看 | 快 | 较慢 |
| 分发 | 链接即玩；要 EXE 用 Tauri 打包，体积远小于 Electron | 原生 EXE | 原生 EXE |
| Steam 接入 | 需自行接 `steamworks.js` | 支持良好 | 生态最全 |

结论：**先 Web，需要桌面版再用 Tauri 包一层**。同一份代码，网页链接即玩，也能产出几十 MB 的 Windows EXE，不必为了"能出 EXE"提前背上引擎的资产管线与场景系统。

选择 Tauri 而不是 Electron 的原因：Windows 上复用系统 WebView2，打包产物通常在 10 MB 量级，而 Electron 需要随包分发整个 Chromium。

---

## 当前已实现

**六段玩法已经串成一条完整的观测流程，可以真的走完一遍：**

1. **真实夜空**：5044 颗亮于 6 等的恒星（J2000 + B−V 色指数），按观测点与时刻实时换算地平坐标；程序化银河沿银道面铺开，月球用 Meeus 截断级数定位，月相由太阳方向算出来，另外还有偶发流星与远山剪影。
2. **第一人称观测点**：WASD 走动、鼠标转视角，夜间由红光头灯照明（保护暗适应），场地上有可交互的三脚架、星图桌、社团公告板与观测笔记本。
3. **装配望远镜**：调平三脚架 → 安装赤道仪与镜筒 → 配平配重 → 极轴对准 → 校准寻星镜，每一步都是小游戏。装配质量直接决定指向误差与跟踪漂移。
4. **星图寻星**：星图画成纸质星图册页的样子——米色纸、墨色星点、星座连线与英文星座名，标出今晚可见目标与望远镜当前指向；选定目标后目镜里给出"左/右/上/下多少度"的修正提示。
5. **目镜成像**：镜头卡口圆环 + 红色十字线，放大倍率与真实视场来自 `core/optics`；深空天体是黯淡的灰雾而不是彩色贴图。按 F 在寻星镜（6°）与主镜之间切换，按 R 记录目标。
6. **社团任务与观测日志**：四条任务自动打勾；每记录一次目标，日志里就多一张钉在软木板上的手绘观测草图。

## 数值校验

`src/core/` 里的天文与光学计算在合入前做过独立校验：

| 检验项 | 结果 |
| --- | --- |
| J2000.0 格林尼治平恒星时 | 280.4606°（标准值 280.4606°） |
| 织女星上中天（纬度 26.70°，赤纬 38.78°） | 高度 77.92°，方位 0.00°（应为正北 90−Δδ） |
| 天赤道 H=−6h（赤道观测） | 高度 0.00°，方位 90.00°（正东升起） |
| 推进一个恒星日后同目标漂移 | 0.0000° |
| 150/1200 + 25mm/52° 目镜 | 48×、1.08°、出瞳 3.1 mm、极限星等 13.6、道斯极限 0.77″ |
| 大气质量 @30° / @5° | 1.994 / 10.31（Kasten–Young） |

## 运行

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # 类型检查 + 产出 dist/
```

## 打包成桌面 EXE

```bash
npm i -D @tauri-apps/cli
npx tauri init            # 前端目录填 ../dist，开发地址填 http://localhost:5173
npm run build
npx tauri build           # 产物在 src-tauri/target/release/bundle/
```

`vite.config.ts` 已设置 `base: './'`，同一份 `dist/` 可直接给 Tauri 使用。

## 自动部署

推送到 `main` 会触发 [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)：安装依赖 → `npm run build` → 把 `dist/` 发布到 `gh-pages` 分支，由 GitHub Pages 提供访问。

- 线上地址：https://polytrack114514.github.io/stargazer-simulator/
- 也可以在 Actions 页面手动触发（`workflow_dispatch`）
- `gh-pages` 是构建产物分支，由 CI 强制覆盖，不要手动改它

## 目录结构

```
src/
├─ core/
│  ├─ astro.ts         儒略日、恒星时、赤道↔地平、大气质量
│  ├─ optics.ts        望远镜光学与极限星等
│  ├─ moon.ts          太阳与月球历表、月相、角距
│  ├─ constellations.ts 星座连线数据（星图用）
│  └─ catalog.ts       星表加载与 B−V 上色
├─ sky/
│  ├─ sky.ts           天球点云 + 程序化银河 + 地平面
│  ├─ objects.ts       月球（程序化月面 + 真实光照）与深空天体精灵
│  └─ meteors.ts       偶发流星
├─ game/
│  ├─ targets.ts       恒星与梅西耶目标表
│  ├─ player.ts        第一人称移动与碰撞
│  ├─ world.ts         观测点场景、山脊剪影、程序化望远镜模型
│  ├─ telescope.ts     装配质量 → 指向误差 / 跟踪漂移
│  └─ session.ts       社团任务与观测日志（localStorage）
├─ ui/
│  ├─ alignment.ts     调平 / 极轴 / 寻星镜校准小游戏
│  └─ panels.ts        模态面板：设置、任务、纸质星图、装配、手绘日志
└─ main.ts             主循环：状态机、交互、目镜模式
public/data/
└─ stars.6.json        6 等以上亮星（GeoJSON）
```

## 操作

| 按键 | 作用 |
| --- | --- |
| W A S D / Shift | 走动 / 快走 |
| 鼠标 | 转视角；在目镜里则是转动镜筒 |
| E | 交互：装配望远镜、看星图、看公告板；目镜内退出目镜 |
| F | 目镜内切换寻星镜（6°）与主镜 |
| R | 目镜内记录当前目标 |
| Esc | 松开鼠标，回到暂停面板 |

## 路线图

1. **天文摄影**：曝光时间、跟踪误差、多帧堆栈、噪点与光污染梯度。
2. **更细的环境**：天气、月光、城市光污染、视宁度对对比度与锐度的影响。
3. **更多星表**：NGC / IC 与行星历表，让"今晚能看什么"更接近真实。
4. **桌面版**：用 Tauri 把同一份 `dist/` 打包成 EXE。

## 数据来源与许可

- 星表：`stars.6.json` 来自 [d3-celestial](https://github.com/ofrohn/d3-celestial)（BSD-3-Clause），原始数据派生自 [HYG Database](https://github.com/astronexus/HYG-Database)（CC BY-SA 4.0）。
- 大气质量公式：Kasten & Young (1989)。
- 道斯极限、极限星等、集光力均为天文观测常用近似式，用于模拟而非科研级推算。
