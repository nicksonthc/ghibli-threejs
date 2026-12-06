# Three.js reuse map

Source: [nicksonthc/ghibli-threejs](https://github.com/nicksonthc/ghibli-threejs), pinned to [a4ef3ef8e84670a34cf40b923a9983e8927dc371](https://github.com/nicksonthc/ghibli-threejs/tree/a4ef3ef8e84670a34cf40b923a9983e8927dc371). Nine selected guides and adjacent files are preserved under `upstream/`; original `SKILL.md` files are named `guide.md`. The [MIT license](upstream/LICENSE) preserves attribution. Related-skill names describe upstream options; only these nine are bundled.

Load the guide for the actual feature, then the code excerpt it names. These are project-derived examples with scene-specific globals and asset contracts, not a linked runtime library. Adapt them rather than importing blindly or running source-scene scripts unchanged.

| Need | Guide | Retain | Textile adaptation |
|---|---|---|---|
| Camera and seeking | [Guided tour](upstream/threejs-camera-guided-tour/guide.md) | Time-aware Hermite paths, separate target track, one owner | Use story shots; cuts and holds are allowed. Stage relevant actors with a deterministic film clock. |
| Dawn and sunset | [Day lighting](upstream/threejs-day-cycle-lighting/guide.md) | One sun writer, shared uniforms, absolute values | Broad soft fabric light, miniature shadow frustum; recompute from absolute film time. |
| Sky and atmosphere | [Sky/clouds](upstream/threejs-ghibli-sky-clouds/guide.md) | Horizon/fog agreement, shared sun, grouped puffs | Cotton silhouettes near camera, painterly simplification at distance. |
| Felt fuzz | [Shell fur](upstream/threejs-shell-fur-rendering/guide.md) | Rest-space strands, instanced shells, LOD, body-only shadow | Short fibres scaled to hero; matched body/shell/depth pose; inspect vertex-alpha contract when using its implementation. |
| Attention and gestures | [Character animation](upstream/threejs-skeletonless-character-animation/guide.md) | Eye lead, anchors, matching shadow pose | Measure character pivots. Precompute events or solve springs analytically for film; random live attention is not directly seekable. |
| Bloom and grading | [Postprocessing](upstream/threejs-postprocessing-anime-grade/guide.md) | Linear HDR, one output conversion, AO exclusions | Preserve seams and fibres. Start modest; add AO only when it improves contact detail within budget. |
| Music and ambience | [Web Audio](upstream/threejs-webaudio-generative-soundtrack/guide.md) | Gesture gate, audio-clock scheduling, node cleanup | Original motif and textile foley; live browser sound is not automatically included in an MP4. |
| Frame verification | [Visual verification](upstream/threejs-headless-visual-verification/guide.md) | Direct render, shot list, same-task canvas readback | Use this starter's `window.threadbound` hooks rather than source-scene globals; inspect images. |
| Render cost | [Performance](upstream/threejs-webgl-performance-profiling/guide.md) | Measurements, pixel budgets, shadow discipline | Dense seams and fuzz near camera, simplified background. Hardware hints do not prove device frame rate. |

Source examples were developed around WebGLRenderer and Three.js r186. The starter pins `three` to `0.186.0`; match addons to that version. In R3F, retain React lifecycle and drive state in its render loop. Reconcile shader injections with the installed Three.js revision.

The textile construction, narrative vocabulary, helper library, and starter are specific to this skill. No Papercraft code, templates, prose, or gallery assets are bundled.
