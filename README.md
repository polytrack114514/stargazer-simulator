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

- **真实星表**：5044 颗亮于 6 等的恒星（J2000 赤经/赤纬 + B−V 色指数），按 `B−V` 上色。
- **实时天球**：儒略日 → 格林尼治平恒星时 → 地方恒星时 → 赤道坐标转地平坐标，星位随观测点、日期、时刻变化。
- **望远镜光学**：放大倍率、真实视场、出瞳、极限星等、道斯极限、集光力，改口径/焦距/目镜即时重算。
- **极限星等联动画面**：接近极限星等的星点会变暗变小，口径变小后暗星自然消失。
- **时间流速**：暂停 / 实时 / ×60 / ×600，可以看着星空整夜转动。
- **自由观察**：拖拽转视角、滚轮改变视场。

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
│  ├─ astro.ts      儒略日、恒星时、赤道→地平、大气质量
│  ├─ optics.ts     望远镜光学与极限星等
│  └─ catalog.ts    星表加载与 B−V 上色
├─ sky/
│  └─ sky.ts        天球点云渲染（自定义 shader）+ 地平面
├─ ui/
│  └─ hud.ts        观测点 / 时间 / 设备面板与读数
└─ main.ts          场景装配、视角控制、模拟时钟
public/data/
└─ stars.6.json     6 等以上亮星（GeoJSON）
```

## 路线图

1. **深空天体与太阳系**：接入 Messier / NGC 星表，加月球与行星历表，让"今晚能看什么"成为真实问题。
2. **成像链**：物镜 → 目镜 → 出瞳 → 视场内的极限星等与分辨率，做出真正的"目镜视野"。
3. **寻星**：纸质星图与活动星图，星桥法从亮星逐级跳到暗目标。
4. **天文摄影**：曝光时间、跟踪误差、多帧堆栈、噪点与光污染梯度。
5. **环境建模**：天气、月光、城市光污染、视宁度对对比度与锐度的影响。
6. **观测日志**：记录时间、地点、设备、天况与成果，串成社团任务线。

## 数据来源与许可

- 星表：`stars.6.json` 来自 [d3-celestial](https://github.com/ofrohn/d3-celestial)（BSD-3-Clause），原始数据派生自 [HYG Database](https://github.com/astronexus/HYG-Database)（CC BY-SA 4.0）。
- 大气质量公式：Kasten & Young (1989)。
- 道斯极限、极限星等、集光力均为天文观测常用近似式，用于模拟而非科研级推算。
