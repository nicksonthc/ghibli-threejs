"""Regenerate llms.txt from the README skill tables. Usage: python3 scripts/gen-llms-txt.py . (from the repo root)"""
import re, sys, pathlib
root = pathlib.Path(sys.argv[1])
readme = (root/"README.md").read_text()
skills_part = readme.split("## Skills",1)[1].split("## FAQ",1)[0]
base = "https://github.com/nicksonthc/ghibli-threejs/blob/main/skills"
n_skills = sum(1 for p in (root/"skills").iterdir() if p.is_dir())
out = ["# ghibli-threejs", "",
f"> {n_skills} agent skills (Agent Skills format: SKILL.md + references/) for building a hand-painted, Ghibli-style 3D world in three.js / WebGL: realistic river and lake water, underwater view, boat buoyancy and wake, waterfall, painterly sky and clouds, toon shading, procedural vegetation, day cycle, night mode, lanterns, rain and thunderstorms, koi, fur, butterflies, camera tours, glass HUD, first-person walking, open-world streaming, a headless Blender to GLB asset pipeline, and Threadbound Tales for cinematic felt-and-yarn stories. Works with Claude Code, Codex, Cursor, GitHub Copilot, Gemini CLI, OpenCode and other Agent Skills clients. MIT licensed.", "",
"The core rendering skills were mined from one real ~8,000-line three.js (r186) scene, built iteratively with Claude Code; each keeps the numbers that worked and the pitfalls that cost an iteration. Threadbound Tales adds original cinematic textile storytelling, reusable helpers, and bundled technical references. Live scene: https://riverbook.tanhoochuan.my/", "",
"Install all skills as a Claude Code plugin: `/plugin marketplace add nicksonthc/ghibli-threejs` then `/plugin install ghibli-threejs@ghibli-threejs`. Any agent: `npx skills add nicksonthc/ghibli-threejs`. Or copy a folder from `skills/` into `.claude/skills/` or `.agents/skills/`.", ""]
seen = []
for block in re.split(r"^### ", skills_part, flags=re.M)[1:]:
    title = block.splitlines()[0].strip()
    out.append(f"## {title}"); out.append("")
    for m in re.finditer(r"^\| \[([a-z0-9-]+)\]\(skills/[a-z0-9-]+\) \| ([^|]+) \|", block, flags=re.M):
        name, desc = m.group(1), m.group(2).strip()
        seen.append(name)
        out.append(f"- [{name}]({base}/{name}/SKILL.md): {desc}")
    out.append("")
out += ["## Optional", "",
"- [README](https://github.com/nicksonthc/ghibli-threejs/blob/main/README.md): install options per agent, showcase clips, FAQ, Chinese descriptions",
"- [Live scene](https://riverbook.tanhoochuan.my/): the Ghibli river scene these skills came from", ""]
dirs = sorted(p.name for p in (root/"skills").iterdir() if p.is_dir())
missing = set(dirs) - set(seen); extra = set(seen) - set(dirs)
if missing or extra: sys.exit(f"mismatch missing={missing} extra={extra}")
(root/"llms.txt").write_text("\n".join(out))
print(len(seen), "skills")
