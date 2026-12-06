# Textile construction

## Scale and construction

Pick a scene scale and record the hero's height as H. These are **starting ranges for experiments**, not measurements recovered from the concept image or validated performance presets. Tune them in a fixed camera view.

| Feature | Starting range | Read it as |
|---|---|---|
| Felt layer thickness | 0.008–0.025 H | Soft edge with rounded corners |
| Structural yarn radius | 0.003–0.012 H | Rounded material with a contact shadow |
| Seam stitch spacing | 0.025–0.06 H | Deliberate construction visible at medium distance |
| Felt fuzz length | 0.001–0.006 H | Short soft halo preserving the felt silhouette |
| Quilt puff height | 0.02–0.08 of panel width | Stuffed volume bounded by seams |
| Breathing displacement | 0.003–0.012 H | Quiet life with anchored feet and held props |

Start at the structural level. A weave map cannot make a smooth sphere read as a sewn animal on its own. Decide which panels meet, where stuffing creates volume, and where seams constrain it.

## Materials

**Felt and wool:** rough dielectric body (roughness around .85–1, metalness 0), slight albedo variation, micro-normal relief, and optional short sparse fuzz near camera. Keep fibres smaller than expressive face details. Adapt the bundled shell-fur technique to short felt fibres and the chosen miniature scale.

**Linen:** directional warp/weft at a world-consistent density. Adjust repeats to mesh dimensions. Align UVs to panel construction and separate seams where orientation changes. Use sRGB for colour textures and linear data for normal/roughness maps. The starter's canvas weave is a low-cost approximation.

**Silk:** layered cloth strips with shallow folds, broad directional highlights, and restrained sheen. A river can be a blue-green ribbon with slowly propagating pleats. Waterfalls become hanging silk; rain can be fine strings or stitched droplets. Add refractive water only when the requested direction deliberately calls for it.

**Bead eyes:** a dark bead with one readable highlight; matte surrounding fabric. Preserve expression after grading and at phone size.

**Narrative thread:** rounded yarn, restrained emissive colour, optional bloom or a nearby light. An emissive tube alone does not illuminate its surroundings. Spend real light or a local shading approximation where it matters. Keep surface colour and shadow so it still reads as thread.

## Geometry recipes

- **Padded hill:** subdivided cloth with broad terrain plus low pillow bulges inside panel boundaries. Seams follow terrain height with slight clearance.
- **Felt leaf:** curved silhouette extruded with a shallow bevel, vein stitching, and a petiole anchor. Give hero leaves more curvature and background leaves fewer segments.
- **Yarn trunk:** twist two or three rounded strands around a shared axis. Simplify the braid with distance. Bind branches at plausible joins.
- **Cottage:** padded wall and roof panels, sewn window borders, compressed corners. Stage warm windows so they do not compete with the hero.
- **Cloud:** overlapping cotton volumes with a shared silhouette, warm tops and cool undersides. Distant sky may use a painterly gradient; nearby clouds show the textile language.
- **Character:** readable padded silhouette, panel joins, layered ears and muzzle, then articulation suited to the action. The starter uses grouped meshes. A complex walk or hand action can justify a skeleton; the skeletonless guide covers limited deformation and attention.

The library supplies linen-like materials, padded terrain, instanced stitches, thick felt leaves, braided trees, a grouped fox, and thread reveal. Extend those building blocks for the requested subject.

## Attachment and motion

Choose an anchor and rest pose for each moving cloth part. Move the anchored side with its holder and bend toward the free end. Check scarf/body intersections at motion extremes. A tug first removes slack, then transfers force; a repair brings edges together before the stitch settles.

Use a known seed for irregular detail. Keep stitch family, thread path, and panel orientation coherent. Grow reveals along connected stitch order and preserve completed work in subsequent shots.

## Frame critique

Inspect volumes at thumbnail size, seams at medium distance, and fibres close up. If the image reads as a smooth toy, improve joins and silhouette before increasing noise. If it reads as flat embroidery, increase padded volume and grazing light. If highlights erase the craft, reduce sheen, exposure, or bloom and recheck the same view. Simplify background detail to preserve the hero's contrast.
