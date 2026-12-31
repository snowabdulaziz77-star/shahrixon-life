# SHAHRIXON LIFE — Premium world roadmap

## Visual direction
A grounded, photorealistic open-world interpretation of Shahrixon. The browser version should use a consistent PBR art direction, detailed hero assets, varied local architecture and careful performance budgets. Do not describe the current prototype as a geographically accurate recreation.

## Current build 0.2 foundation
- Procedural surface maps for asphalt, ground and pavement.
- Rounded/bevelled generated building shells.
- More articulated facades, entrances, roof edges and shopfronts.
- Layered tree crowns.
- Existing player movement, camera toggle, day/night cycle and basic traffic loop.

## Milestone 1 — Geographic Kalsavoy
1. Obtain a current top-down map reference for Kalsavoy.
2. Confirm the user's four directional exits and road connections.
3. Record building footprints, road widths, islands, sidewalks and nearby landmarks.
4. Build a scale-consistent layout from the verified reference.
5. Keep uncertain geometry explicitly marked until confirmed.

## Milestone 2 — Hero environment assets
- Create distinct landmark buildings from reference photos.
- Model local houses, shops, gates, walls and roof profiles as varied asset families.
- Use bevelled geometry, trim meshes, decals and PBR maps.
- Create realistic road, curb, pavement and signage materials.
- Use GLB/GLTF for reusable authored assets.

## Milestone 3 — Living city
- Traffic paths that follow the road network.
- Pedestrian paths and safe crowd density.
- Vehicle variety, wheel animation and proper lighting.
- Street lamps, ambient sound and environmental detail.

## Milestone 4 — Gameplay
- Interactable shops and selected interiors.
- Map, minimap, navigation and missions.
- Player animation, footsteps and ambient audio.
- Saveable settings and progress.

## Milestone 5 — Optimization and release
- LOD and instancing.
- Chunked loading and texture budgets.
- Desktop and mobile quality profiles.
- Browser compatibility and performance checks.

## Acceptance criteria
A location may be called a faithful recreation only after its position, street connections and visible features have been checked against reliable map/photo references and confirmed where necessary. A model may be called high-poly only when it is an authored detailed asset, not merely a procedural facade with extra trim.
