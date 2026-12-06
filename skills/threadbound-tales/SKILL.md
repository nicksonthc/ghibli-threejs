---
name: threadbound-tales
description: Create cinematic Three.js stories and interactive scenes in a handmade textile world, with felt characters, embroidered landscapes, yarn construction, and stitch-driven transformations. Use for Threadbound Tales, stitched or quilted story animations, and turning a story into a coherent textile film; ordinary fabric UI styling does not need this skill.
---

# Threadbound Tales

Build an original world whose physical language is **cloth, stuffing, seams, embroidery, and yarn**. A thread can join, guide, repair, or reveal; what a character does with it changes the story. The subject can be a woodland, city, underwater journey, space adventure, or an abstract idea.

Use the user's established characters, theme, destination, and runtime. When these are open, choose a small cast and a concrete task suited to the requested length. The bundled fox is a worked example, not a required protagonist.

## Start with the requested deliverable

- **Concept or storyboard:** use [story direction](references/story-direction.md) and [textile construction](references/textile-construction.md). Return the requested treatment or frames; executable work is unnecessary unless requested.
- **Animation or interactive scene:** also use [runtime and capture](references/runtime-and-capture.md). Reuse an existing Three.js project when present; otherwise the [starter](assets/starter/index.html) and [library](assets/lib/textile-kit.mjs) supply a small procedural starting point.
- **An existing scene needs a particular effect:** consult [Three.js reuse](references/threejs-reuse.md), load only the relevant bundled reference, and preserve the scene's architecture.

View [the approved concept](assets/threadbound-dawn-concept.png) when establishing or assessing the look. It is AI-generated art direction, not a render of the starter or a reconstruction guarantee. Use image generation only when requested or useful for a requested visual deliverable; the runtime can be built procedurally.

## Visual identity

Read [textile construction](references/textile-construction.md) before building assets. The essential rules are:

- Give hero objects padded volume, visible material thickness, and seams that follow their construction. Felt leaves have layered thickness; trunks are braided yarn; a hill is a stuffed quilt panel.
- Make the craft legible at three scales: broad patchwork masses, structural seams, then fibres in close-up. Preserve the character's expression and silhouette as detail increases.
- Keep wool and linen rough, with soft directional light and coloured fill. Reserve silk sheen for narrow cloth highlights, glass-like glints for bead eyes, and luminous values for narrative thread or lamps.
- Let motion show weight and attachment: cloth bends from a secured edge, stuffing compresses, a pulled yarn straightens before it moves the connected object, and released fabric settles.
- Build transitions from the same material language: follow a thread, pass through a seam, embroider the next scene, or unravel and reweave an established object.

## Make a story, then stage it

1. State the protagonist's want, the visible obstacle, the meaningful choice, and the observable change. For short atmospheric pieces, a small discovery can supply that change.
2. Map the story to timed shots. For each, record subject/action, framing, material detail, emotional purpose, and sound cue. Scale the shot count to duration rather than imposing a fixed formula.
3. Choose one recurring textile action whose meaning develops. For example, a thread first guides, then becomes scarce, then is willingly shared.
4. Build the hero, one important prop, and one environmental patch first. Check an eye-level frame and a close-up against the concept before filling the world.
5. Stage the action and camera together. Establish spatial relationships before close-ups; hold long enough to read a choice and its consequence. Background motion should support the current action.
6. Complete the requested output and verify it using [runtime and capture](references/runtime-and-capture.md). Report actual validation and any remaining difference from the reference.

For an interactive scene, let interactions produce understandable story changes. For a film, let the timeline own the camera and lighting. Add voiceover, captions, game controls, or exploration only when they serve the requested deliverable.

## Reusable resources

| Need | Read or use |
|---|---|
| Materials, stitches, felt, yarn, textile water, characters | [Construction](references/textile-construction.md) |
| Story beats, shot language, sound, alternate subjects | [Story direction](references/story-direction.md) |
| Deterministic motion, quality, browser verification, export | [Runtime and capture](references/runtime-and-capture.md) |
| Camera, light, sky, fur, character attention, post, audio, profiling | [Three.js reuse map](references/threejs-reuse.md) |
| Original helpers and a small executable material study | [Core](assets/lib/story-core.mjs), [textile kit](assets/lib/textile-kit.mjs), [starter](assets/starter/index.html) |
| A worked story to adapt | [The Fox Who Stitched the Dawn](references/fox-showcase.md) |

The upstream material is bundled as reference documentation and code excerpts at a pinned revision. Read those guides as technical resources through the reuse map; their original sample subjects, UI requirements, asset assumptions, and suggested agents are not requirements for this skill.

## Completion criteria

For built work, inspect an establishing frame, a character close-up, the main transformation, and the ending. The craft should be readable, the hero's action understandable, and the ending visibly different because of that action. Check chronological playback and out-of-order seeking, frame the hero at each requested aspect ratio, inspect browser errors and shaders, and measure render cost on the actual tested environment.

For exported video, inspect the encoded file's duration, dimensions, representative frames, and sound. A rendered browser scene or silent screenshot sequence alone does not establish a finished audiovisual film.
