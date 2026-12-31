## Build 0.3 — Kalsavoy district update
- Fixed the initialization-order error: the central junction coordinate is declared before road-marking geometry uses it.
- Reworked traffic vehicles with improved body, glass, bumper, light and wheel details.
- Direction signs now have readable front and reverse faces.
- Added curb edges and road-edge guides around the central streets.
- Added five animated pedestrian characters along the main avenue.
- Added distant building silhouettes to give the district a deeper skyline.
- JavaScript syntax check passed. A full browser rendering test is still pending.

## Build 0.4 — Kalsavoy world-detail pass
- Added varied facade treatments: ceramic-style bands, selective balconies, courtyard-inspired gates and locally worded generic shop plaques.
- Added residential courtyard walls, road repairs, flat utility covers and reflective road studs.
- Increased pedestrian variety along the sidewalks.
- First-person camera is now the default; press **C** to switch to third person.
- Player collision resolves movement per axis, allowing smoother sliding around building corners.

This remains a procedural visual upgrade. No verified 1:1 map data or authored GLB hero assets have been added in this pass, and browser/device QA is still required.
\n# SHAHRIXON LIFE

A browser-based 3D open-world project inspired by Shahrixon, Uzbekistan.

## Run locally
Open `index.html` through a local web server (for example VS Code Live Server). Three.js is loaded from jsDelivr, so an internet connection is needed.

## Controls
- **W / A / S / D** or arrow keys: move
- **Shift**: sprint
- **Space**: jump
- **C**: switch first-person / third-person camera
- **Drag mouse / touch**: rotate camera
- On phones, use the on-screen directional controls and jump button

## Premium world foundation — build 0.2
- ACES filmic tone mapping, sRGB output and physically based materials.
- Procedural asphalt, ground and pavement surface maps with subtle visual breakup.
- Rounded, bevelled building shells rather than plain sharp-edged box masses.
- Facade articulation: pilasters, cornice bands, window frames, balconies, entrance glazing and shop awnings.
- Layered organic tree crowns to reduce the repeated low-poly silhouette.
- Soft shadow maps and responsive desktop/mobile rendering profile.

## Latest gameplay fixes
- Roundabout traffic now faces the direction of travel and animates its wheels.
- Street lamps include night-time point lighting tied to the day/night cycle.
- Cross-street lane dashes and roundabout entry stop bars improve road readability.
- Player collision now keeps the character outside building bounds and the landscaped centre island.
- The Saroy direction label is corrected.

## Important status
This is a visual foundation pass, not a finished premium game. The current street layout and building placement are still a provisional procedural blockout, not a verified reconstruction of Shahrixon. The buildings are still generated meshes, not authored high-poly architectural assets. The current cars and player are placeholder models.

A genuine high-end release still requires:
1. Verified Kalsavoy map geometry and local photo references.
2. Custom GLB/GLTF hero assets for landmark buildings, vehicles and character.
3. PBR texture sets, improved lighting and reflection strategy.
4. Traffic and pedestrian systems, sound, interaction and gameplay loops.
5. LOD, instancing, chunk streaming and device testing.

## Asset pipeline
See [assets/models/README.md](assets/models/README.md) for asset naming, scale and optimization guidance.

## Roadmap

1. Verify real Shahrixon locations using maps and reference photos.
2. Reconstruct Kalsavoy roundabout and surrounding streets accurately.
3. Replace provisional buildings and vehicles with authored, detailed 3D assets.
4. Improve pedestrian AI, traffic behaviour, player animation and collision.
5. Add missions, sound, settings and saved progress.

The current scene is an evolving prototype. Its street layout and buildings are not yet a verified 1:1 reconstruction of Shahrixon.

