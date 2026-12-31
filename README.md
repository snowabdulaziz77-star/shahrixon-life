# SHAHRIXON LIFE

A browser-based 3D town exploration prototype inspired by Shahrixon, Uzbekistan.

## Run locally
Open `index.html` through a local web server (for example VS Code Live Server). Three.js is loaded from jsDelivr, so an internet connection is needed.

## Controls
- **W / A / S / D** or arrow keys: move
- **Shift**: move faster
- **Space**: jump
- **C**: switch first-person / third-person camera
- **Drag mouse / touch**: rotate camera
- On phones, use the on-screen directional controls and jump button

## Visual quality foundation
- ACES filmic tone mapping, sRGB output and physically based standard materials
- Higher-resolution soft shadow maps on desktop, adaptive pixel ratio on mobile
- Detailed procedural building facades: window frames, glass, sills, balcony rails, cornices, roof parapets and shop awnings
- Higher-detail roundabout geometry, foliage and player meshes
- Basic quality profile that reduces render cost on smaller / high-DPI devices

## Important distinction
The current world is still a procedural blockout. The added facade and rendering details improve its visual quality, but they do **not** make it a fully photorealistic or genuinely high-poly asset-based reconstruction yet. Realistic hero buildings, cars, people and local landmarks still need dedicated, optimized GLB/GLTF models and PBR texture sets.

## Planned 3D asset pipeline
See [assets/models/README.md](assets/models/README.md) for the recommended model names, formats and optimization targets.

## Current limitations
- The street plan is provisional and is not a verified reconstruction of Shahrixon.
- Building collision is a simple boundary check.
- Traffic follows a simple roundabout loop.
- Pedestrian simulation, audio, minimap, enterable interiors and verified satellite-derived geometry are not implemented yet.
- Day/night is a visual cycle; it does not yet control every street lamp and vehicle light.

## Roadmap
1. Confirm real Shahrixon locations and reference photos.
2. Build a geographically verified Kalsavoy and street blockout.
3. Replace key procedural objects with optimized local GLB/GLTF assets and PBR materials.
4. Add pedestrian life, improved traffic, selected interiors and ambient audio.
5. Optimize world streaming, LOD and mobile performance.

This is a fictional first layout, not a verified reconstruction of actual Shahrixon streets or buildings.
