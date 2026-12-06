# ghibli-threejs

[![Ghibli Threejs on AI Agents Listing](https://aiagentslisting.com/ghibli-threejs/badge.svg?claim=14550f711b005609d7b45ffee3d59462)](https://aiagentslisting.com/mcp/ghibli-threejs)

**ghibli-threejs is a set of 32 open-source agent skills that teach AI coding agents
(Claude Code, Codex, Cursor, GitHub Copilot, Gemini CLI, OpenCode) to build a
hand-painted, Ghibli-inspired 3D world in three.js and WebGL**: realistic water shaders,
anime toon shading, painterly skies, day–night and weather, koi and butterflies, camera
tours, a glass HUD, first-person walking, open-world streaming and a headless Blender →
GLB pipeline. Each skill is a `SKILL.md` that keeps the numbers that worked and the
pitfalls that cost an iteration in a real ~8,000-line scene. Threadbound Tales adds
cinematic storytelling in a handmade textile world. MIT licensed.

> ## 🌿 A note from the author
>
> **While building my Ghibli river 3D project, I spent days iterating on it, one improvement
> after another. The skills below are what I extracted from that work.**
>
> **If you like the visuals, effects and interactive features of
> [riverbook.tanhoochuan.my](https://riverbook.tanhoochuan.my/), grab this repo and try them
> yourself.**

## Showcase

Clips from the scene these skills came from. Click a preview to open the 720p video.

[![The whole river in one minute: storm, underwater, the deck, the treehouse, the waterfall spring, the village bridge at night, the lake](media/preview/river-reel.gif)](media/river-reel.mp4)<br>
**The whole river in one minute**: guided tour, open-world streaming, waterfall, rain, night (silent, 57 s)

| | |
|---|---|
| [![Boat circling on the river](media/preview/boat-circle.gif)](media/boat-circle.mp4)<br>**Boat on the river**: water, buoyancy, wake | [![Day turning to night](media/preview/boat-day-night.gif)](media/boat-day-night.mp4)<br>**Day into night**: day cycle, night mode |
| [![Diving underwater](media/preview/boat-underwater.gif)](media/boat-underwater.mp4)<br>**Below the surface**: underwater effect, koi | [![Floating lanterns at night](media/preview/night-lantern.gif)](media/night-lantern.mp4)<br>**Lanterns at night**: lanterns, fireflies, moonlit water |
| [![A book that writes itself](media/preview/book-read.gif)](media/book-read.mp4)<br>**The self-writing book**: object interaction | [![Landing on Laputa and walking into the keep](media/preview/laputa-walk.gif)](media/laputa-walk.mp4)<br>**Laputa on foot**: floating island, first-person walk |
| [![A frosted-glass HUD arriving, a quality popover, then night turning the glass indigo](media/preview/glass-hud.gif)](media/glass-hud.mp4)<br>**The glass HUD**: dreamy glass HUD, night-aware dock, whispers | [![Butterflies working a flower meadow by the river](media/preview/butterflies.gif)](media/butterflies.mp4)<br>**Butterflies over the meadow**: GPU butterflies, wildflowers |

Agent skills for building a hand-painted, **Ghibli-style 3D world in three.js / WebGL**:
realistic river water, toon-shaded foliage, painterly skies, a moonlit night, weather,
swimming creatures, cinematic interaction, guided camera tours, and the headless-Blender →
GLB asset pipeline behind them.

The core rendering skills were mined from one real project, a ~8,000-line single-file three.js scene
(r186, WebGLRenderer + EffectComposer) built iteratively with Claude Code. Each one keeps
the **numbers that worked** and the **pitfalls that each cost a full iteration**, so you
don't have to rediscover them. Threadbound Tales combines selected techniques with
original felt-and-yarn construction, story direction, and a procedural starter.

The skills follow the [Agent Skills](https://agentskills.io/) format
(`skills/<name>/SKILL.md` + optional `references/` code excerpts). Claude Code, Codex,
Cursor, GitHub Copilot, Gemini CLI, OpenCode, and other agents that support this format
can use them. Each agent discovers skills from its own install directories; the
`skills/` directory in this repo is the source to install from.

## Install

Run install commands from the **project where you want to use the skills**, unless you
choose a global install. You only need the skills relevant to your scene.

### Choose skills and agents with `npx` (optional)

If you have Node.js, the [skills CLI](https://github.com/vercel-labs/skills) can find
this repo's skills and install them for the agents you select:

```bash
npx skills add nicksonthc/ghibli-threejs --list  # preview available skills
npx skills add nicksonthc/ghibli-threejs         # choose skills and agents interactively
```

Add `-g` to the second command to install for your user across projects. `npx` is a
convenience, not a requirement; the manual options below work without Node.js.

### Claude Code plugin (all skills)

Inside Claude Code, run:

```text
/plugin marketplace add nicksonthc/ghibli-threejs
/plugin install ghibli-threejs@ghibli-threejs
```

These `/plugin` commands are specific to Claude Code. The other agents use the
Agent Skills folders below.

### Copy skills manually

From your target project, clone the source outside the project and copy an **entire
skill folder** (including `references/`) into your agent's skills directory:

```bash
git clone https://github.com/nicksonthc/ghibli-threejs /tmp/ghibli-threejs-skills
mkdir -p .agents/skills
cp -R /tmp/ghibli-threejs-skills/skills/threejs-webgl-realistic-water .agents/skills/
```

For a personal install, use `~/.agents/skills/` instead of `.agents/skills/`.
The shared `.agents/skills/` path is recognized by most agents below; Claude Code
uses `.claude/skills/` instead.

| Agent / IDE | Project skills directory | Personal skills directory |
|---|---|---|
| [Claude Code](https://code.claude.com/docs/en/skills) | `.claude/skills/` | `~/.claude/skills/` |
| [Codex](https://developers.openai.com/codex/skills/) | `.agents/skills/` | `~/.agents/skills/` |
| [Cursor](https://cursor.com/docs/skills) | `.agents/skills/` or `.cursor/skills/` | `~/.agents/skills/` or `~/.cursor/skills/` |
| [GitHub Copilot in VS Code](https://code.visualstudio.com/docs/agent-customization/agent-skills) | `.agents/skills/` or `.github/skills/` | `~/.agents/skills/` or `~/.copilot/skills/` |
| [Gemini CLI](https://geminicli.com/docs/cli/creating-skills/) | `.agents/skills/` or `.gemini/skills/` | `~/.agents/skills/` or `~/.gemini/skills/` |
| [OpenCode](https://opencode.ai/docs/skills) | `.agents/skills/` or `.opencode/skills/` | `~/.agents/skills/` or `~/.config/opencode/skills/` |
| [Cascade / Windsurf](https://docs.windsurf.com/windsurf/cascade/skills) | `.agents/skills/` or `.devin/skills/` (`.windsurf/skills/` legacy) | `~/.agents/skills/` or `~/.codeium/windsurf/skills/` |

Other agents may support `SKILL.md` but use different paths; check their docs or use
the skills CLI's agent selector. After installation, start a new agent session if the
skill is not discovered. Then ask for an effect ("add realistic water with refraction
to my river") or use a skill's **paste-ready prompt** with its `{{slots}}` filled in.

## Skills

### Storytelling & visual worlds
| Skill | What it gives you | 中文说明 |
|---|---|---|
| [threadbound-tales](skills/threadbound-tales) | Cinematic textile stories: felt characters, embroidered landscapes, yarn transformations, story and shot direction, reusable Three.js helpers, an 18-second procedural material study, and nine bundled technical guides | 织物世界叙事：毛毡角色、刺绣风景、毛线变形、故事与分镜指导、Three.js 工具、18 秒程序化材质示例，以及九套技术参考 |

Threadbound Tales has its own visual language: padded cloth, structural seams, short felt
fibres, and thread-driven changes that carry the story. Its technical references are bundled
at a pinned revision, so copying the whole skill folder preserves the material.

![Threadbound Tales concept: a felt fox stitches the dawn](skills/threadbound-tales/assets/threadbound-dawn-concept.png)

*AI-generated art direction for “The Fox Who Stitched the Dawn.” The included starter is a
simpler material and motion study; this image is its visual target.*

Example prompt: **Use `threadbound-tales` to create “The Fox Who Stitched the Dawn” as a
cinematic Three.js story.** Select this skill in the interactive installer, or copy
`skills/threadbound-tales/` into your agent's skills directory.

### Water
| Skill | What it gives you | 中文说明 |
|---|---|---|
| [threejs-webgl-realistic-water](skills/threejs-webgl-realistic-water) | Depth-aware refraction, Beer–Lambert absorption, planar reflection, shadowed sun glints, mipmapped ripple normals, caustics, pebble riverbed | 基于深度的折射、比尔–朗伯吸收、平面反射、带阴影的阳光高光、Mipmap 涟漪法线、焦散、卵石河床 |
| [threejs-webgl-underwater-effect](skills/threejs-webgl-underwater-effect) | Diving below the surface: Snell's window, total internal reflection, light shafts, bubbles, underwater grade, and an over-under lens (half above / half below the waterline) | 潜入水面之下：斯涅尔窗、全内反射、光柱、气泡、水下调色，以及水线分屏镜头（半水上半水下） |
| [threejs-boat-buoyancy-steering](skills/threejs-boat-buoyancy-steering) | Gerstner waves shared by GPU and CPU, buoyant boat, smooth drifting lane, click-to-steer with autopilot, chase camera | GPU 与 CPU 共用的 Gerstner 波、浮力小船、平滑漂流航线、点击掌舵与自动驾驶、追随相机 |
| [threejs-webgl-wake-simulation](skills/threejs-webgl-wake-simulation) | Kelvin wake — analytic, then a GPU iWave height-field simulation with foam and bow wave | 开尔文尾迹：先用解析模型，再用 GPU iWave 高度场模拟，含泡沫与船首波 |
| [threejs-webgl-waterfall-effect](skills/threejs-webgl-waterfall-effect) | Waterfall off a real cliff lip into a carved plunge basin: layered sheets, spray, rainbow, mist | 从真实崖口倾泻入冲刷潭的瀑布：分层水幕、水雾、彩虹、薄雾 |

### Look: sky, foliage, materials, post
| Skill | What it gives you | 中文说明 |
|---|---|---|
| [threejs-ghibli-sky-clouds](skills/threejs-ghibli-sky-clouds) | Painterly sky dome, horizon haze, soft sun halo, instanced hand-painted cumulus | 手绘风天空穹顶、地平线雾霭、柔和日晕、实例化手绘积云 |
| [threejs-ghibli-toon-shading](skills/threejs-ghibli-toon-shading) | Banded toon light without banded shadows, warm shadow fill, puff normals, backlit SSS, wind with synced shadows | 分段卡通光照但阴影不分段、暖色阴影补光、蓬松法线、逆光次表面散射、与阴影同步的风动 |
| [threejs-procedural-vegetation](skills/threejs-procedural-vegetation) | Crafted trees, bamboo, shrubs, meadow grass, wildflowers, reeds, lilies, sakura petals, rice paddies — instanced | 精制树木、竹林、灌木、草甸、野花、芦苇、睡莲、樱花花瓣、稻田——全部实例化 |
| [threejs-stylized-rock-material](skills/threejs-stylized-rock-material) | River-worn granite: soft facets, moss in vertex alpha, live wet line, grain and bump | 河流冲刷的花岗岩：柔和切面、顶点 Alpha 青苔、实时湿水线、颗粒与凹凸 |
| [threejs-postprocessing-anime-grade](skills/threejs-postprocessing-anime-grade) | GTAO → bloom → grade → OutputPass → SMAA chain and the anime colour grade | GTAO → 泛光 → 调色 → OutputPass → SMAA 后期链与动画风调色 |

### Time, weather, night
| Skill | What it gives you | 中文说明 |
|---|---|---|
| [threejs-day-cycle-lighting](skills/threejs-day-cycle-lighting) | Sunrise-to-sunset sun sweep driving every sun-aware shader; a sun that follows the lens | 日出到日落的太阳轨迹，驱动所有感知太阳的着色器；太阳跟随镜头 |
| [threejs-ghibli-night-mode](skills/threejs-ghibli-night-mode) | Cross-faded night: painted moon, stars, Milky Way, shooting stars, moonlit water, cool grade | 渐变过渡的夜景：手绘月亮、星空、银河、流星、月光水面、冷色调色 |
| [threejs-night-lights-lanterns](skills/threejs-night-lights-lanterns) | Floating paper lanterns with text, fireflies, oil lamps, swinging boat lantern, cheap point lights | 写有文字的漂流纸灯笼、萤火虫、油灯、船头摇曳的灯笼、低成本点光源 |
| [threejs-webgl-rain-effect](skills/threejs-webgl-rain-effect) | Clear / rain / thunderstorm from one wetness value: GPU rain, rings, lightning, thunder, wet materials | 由单一湿度值驱动的晴天 / 雨天 / 雷暴：GPU 雨丝、水面雨圈、闪电、雷声、湿润材质 |

### Creatures & characters
| Skill | What it gives you | 中文说明 |
|---|---|---|
| [threejs-fish-school-boids](skills/threejs-fish-school-boids) | Koi: shader-painted varieties, vertex swimming with matching shadows, calm boids, bioluminescence | 锦鲤：着色器绘制的品种花纹、顶点着色器游动并同步阴影、平稳的群游算法、生物荧光 |
| [threejs-shell-fur-rendering](skills/threejs-shell-fur-rendering) | Instanced shell fur grown on a GLB body, LOD by distance | 在 GLB 模型上生长的实例化壳层毛发，按距离做 LOD |
| [threejs-skeletonless-character-animation](skills/threejs-skeletonless-character-animation) | Blinks, glances, head turns, a leaf in the wind — all in vertex shaders, no skeleton | 眨眼、瞥视、转头、风中的叶子——全部在顶点着色器中完成，无需骨骼 |
| [threejs-gpu-butterflies](skills/threejs-gpu-butterflies) | Butterflies over a meadow as one instanced draw call flown in the vertex shader: home flowers, wandering loops, resting, procedural wings; no per-frame CPU work | 草甸上的蝴蝶：单次实例化绘制，飞行全在顶点着色器中完成——各有归巢的花、游荡的回环、停歇、程序化翅膀，无需每帧 CPU 运算 |

### Interaction, camera, UX
| Skill | What it gives you | 中文说明 |
|---|---|---|
| [threejs-object-interaction](skills/threejs-object-interaction) | Hover ring, click-vs-drag, one-shot cinematic, a book that writes itself and flips real pages | 悬停光环、区分点击与拖拽、一镜到底的过场、会自己书写并真实翻页的书 |
| [threejs-camera-guided-tour](skills/threejs-camera-guided-tour) | Hands-free camera journey on a time-parametrised Catmull-Rom path, day into night | 基于时间参数化 Catmull-Rom 路径的自动镜头导览，从白天到黑夜 |
| [threejs-hud-objective-markers](skills/threejs-hud-objective-markers) | Game-style off-screen markers, fly-to arcs, minimal icon-dock HUD | 游戏式屏幕边缘目标标记、弧线飞行跳转、极简图标栏 HUD |
| [threejs-dreamy-glass-hud](skills/threejs-dreamy-glass-hud) | One frosted-glass HUD that cross-fades from pearl to indigo with the scene's night, SVG icon dock, glass popover, handwritten first-visit hints, auto-hide when still, tap sparkles, tour letterbox | 梦幻玻璃 HUD：整套界面共用一种磨砂玻璃，随夜色由珍珠白渐变为靛蓝；SVG 图标栏、玻璃弹层、手写体新手提示、静止时自动隐去、点击光点、导览电影黑边 |
| [threejs-first-person-bvh-walk](skills/threejs-first-person-bvh-walk) | Float a character onto a landmark and walk it in first person: WASD + pointer lock, touch stick, lift between floors, lamp-lit interiors, and a three-mesh-bvh capsule that never gets stuck, proven by a headless flood-fill + soak test | 让角色飘落到地标上并以第一人称行走：WASD + 指针锁定、触屏摇杆、楼层间悬浮升降、灯光照亮的室内，以及永不卡住的 three-mesh-bvh 胶囊体碰撞，经无头泛洪填充与长时漫游测试验证 |
| [threejs-cinematic-loading-screen](skills/threejs-cinematic-loading-screen) | CSS dawn loading gate, captured still that fades into the live scene, shader warm-up | CSS 黎明风加载页、从实时场景截取的静帧淡入实景、着色器预热 |
| [threejs-webaudio-generative-soundtrack](skills/threejs-webaudio-generative-soundtrack) | An original waltz synthesised live with Web Audio, plus river and birdsong ambience | 用 Web Audio 实时合成的原创圆舞曲，配河流与鸟鸣环境音 |

### World & pipeline
| Skill | What it gives you | 中文说明 |
|---|---|---|
| [threejs-open-world-streaming](skills/threejs-open-world-streaming) | A 600 m river world: water SDF, chunked terrain, tree pools, landmarks, distance culling | 600 米河流世界：水域 SDF、分块地形、树木池、地标、距离剔除 |
| [threejs-blender-glb-pipeline](skills/threejs-blender-glb-pipeline) | Reference image → scene: asset contract, headless Blender agents, GLB export gotchas, Draco | 参考图 → 场景：资产规范、无头 Blender 代理、GLB 导出陷阱、Draco 压缩 |
| [threejs-floating-island-landmark](skills/threejs-floating-island-landmark) | A floating sky-castle island: a headless-Blender rock cone, castle, domes and waterfalls, dressed by a material-name → procedural-shader table (matte ashlar stone, verdigris, bronze, strata rock), far haze instead of fog, slow spin and bob, glowing at night | 浮空的天空之城岛屿：无头 Blender 生成岩锥、城堡、穹顶与瀑布，按材质名映射程序化着色器（哑光方石、铜绿、青铜、岩层），以远景雾霭取代场景雾，缓慢自转与浮动，夜间发光 |
| [threejs-glb-realism-pipeline](skills/threejs-glb-realism-pipeline) | Existing GLB / Blender scene → realistic WebGL: real-world scale, bevels, PBR textures, baked lightmaps, HDRI + AgX viewer, and a screenshot-scored critique loop | 现有 GLB / Blender 场景 → 写实 WebGL：真实比例、倒角、PBR 贴图、烘焙光照贴图、HDRI + AgX 查看器，以及基于截图评分的迭代评审 |
| [threejs-webgl-performance-profiling](skills/threejs-webgl-performance-profiling) | Honest GPU timing, pass budgets, compile hitches, culling, LOD | 准确的 GPU 计时、渲染通道预算、编译卡顿、剔除、LOD |
| [threejs-headless-visual-verification](skills/threejs-headless-visual-verification) | Playwright + GPU capture of WebGL frames, shot lists, and the traps that give stale frames | 用 Playwright + GPU 截取 WebGL 画面、镜头清单，以及导致过期帧的陷阱 |

## FAQ

**How do I make realistic water in three.js?**
Start with [threejs-webgl-realistic-water](skills/threejs-webgl-realistic-water): depth-aware
refraction, Beer–Lambert absorption, planar reflection with Fresnel, sun glints and caustics
for a river, lake or pond. Add [underwater](skills/threejs-webgl-underwater-effect),
[a Kelvin wake](skills/threejs-webgl-wake-simulation) or
[a waterfall](skills/threejs-webgl-waterfall-effect) on top.

**How do I get a Ghibli / anime look in three.js?**
Four skills together: [toon shading](skills/threejs-ghibli-toon-shading) patched onto
`MeshStandardMaterial`, a [painterly sky and clouds](skills/threejs-ghibli-sky-clouds),
[storybook vegetation](skills/threejs-procedural-vegetation) and the
[anime post-processing grade](skills/threejs-postprocessing-anime-grade).

**How do I add a day–night cycle and a night sky?**
[threejs-day-cycle-lighting](skills/threejs-day-cycle-lighting) drives the sun from one
writer; [threejs-ghibli-night-mode](skills/threejs-ghibli-night-mode) cross-fades to a moon,
stars and moonlit water; [threejs-night-lights-lanterns](skills/threejs-night-lights-lanterns)
adds lanterns and fireflies.

**How do I add rain or a thunderstorm in WebGL?**
[threejs-webgl-rain-effect](skills/threejs-webgl-rain-effect): GPU rain, rings on the water,
lightning, thunder and wet materials, all from one wetness value.

**How do I make a boat float on waves in three.js?**
[threejs-boat-buoyancy-steering](skills/threejs-boat-buoyancy-steering): Gerstner waves from
one table shared by the vertex shader and a CPU `waveHeight()`, so the hull rides the water
you see.

**How do I turn a reference image or a Blender scene into a GLB for three.js?**
[threejs-blender-glb-pipeline](skills/threejs-blender-glb-pipeline) for new assets from
images with headless Blender; [threejs-glb-realism-pipeline](skills/threejs-glb-realism-pipeline)
to make an existing GLB look photoreal.

**How do I build a large open world in three.js and keep it fast?**
[threejs-open-world-streaming](skills/threejs-open-world-streaming) (one height and one
signed-distance function, chunked terrain, pooled trees, culling) and
[threejs-webgl-performance-profiling](skills/threejs-webgl-performance-profiling) (honest GPU
timing, pass budgets, compile hitches).

**How can an AI agent check its own three.js output?**
[threejs-headless-visual-verification](skills/threejs-headless-visual-verification): headless
Playwright on real Chrome with the GPU on, deterministic frame stepping, and screenshots the
agent reads back.

**Do the skills work with React Three Fiber?**
The excerpts are vanilla three.js (r186, `WebGLRenderer` + `EffectComposer`). The techniques
are materials, shaders and instancing, so they port into R3F inside `useMemo` / `useFrame`.

**Which AI agents can use them?**
Any agent that reads the [Agent Skills](https://agentskills.io/) format: Claude Code (also as
a plugin), Codex, Cursor, GitHub Copilot, Gemini CLI, OpenCode, Windsurf and others. See
[Install](#install).

**Is this affiliated with Studio Ghibli?**
No. "Ghibli-style" describes an aesthetic; see [Credits & disclaimer](#credits--disclaimer).

## Conventions

- Rendering skill names use `threejs-<area>-<feature>`; self-contained visual storytelling
  skills can use a descriptive name such as `threadbound-tales`. Names are kebab-case,
  and the folder name equals the `name:` in the frontmatter.
- `{{double braces}}` in prompts are slots for your own scene (entry file, character,
  reference image …).
- `references/` holds trimmed code excerpts from the original scene. They show the
  technique; adapt uniform names and scene coupling to your project.
- [`llms.txt`](llms.txt) is a plain-text index of every skill for LLMs and agent tools.
  Regenerate it with `python3 scripts/gen-llms-txt.py .` whenever a skill is added or the
  tables above change.

## Credits & disclaimer

"Ghibli-style" describes an aesthetic. This project is not affiliated with or endorsed by
Studio Ghibli, and it ships no Studio Ghibli assets, characters or music — the soundtrack
skill explicitly composes original music.

MIT licensed. Contributions and new pitfalls welcome.
