# SHAHRIXON LIFE — World-building roadmap

## Verified direction

This project is a browser-based Three.js prototype inspired by Shahrixon, Uzbekistan. The current procedural layout is provisional. It must not be described as a geographically accurate reconstruction.

## Known points of interest to verify and model

- Kalsavoy roundabout — user-provided directional description; exact geometry still needs a map screenshot.
- Shahrixon city centre.
- Dehqon bozori.
- Xotira maydoni.
- Ponsod Mosque.
- Gumbaz madrasa.
- Shahrixonsoy.
- Soray, Andijon and Vahim approaches — verify exact orientation and road continuity.

## Milestone 0 — Existing prototype

- Three.js scene and responsive canvas.
- Procedural roads, buildings, trees and roundabout.
- Third-person movement and mobile directional controls.
- Premium HUD.

## Milestone 1 — Immersive foundation

- First-person / third-person camera toggle with C.
- Jump with Space and mobile jump button.
- Basic building collision boundaries.
- Dynamic day/night lighting and a world clock.
- Updated help and control labels.

## Milestone 2 — Geographic blockout

Before replacing provisional geometry:
1. Collect a top-down map screenshot of Kalsavoy and nearby streets.
2. Confirm the four road directions with the user.
3. Record landmarks and their relative positions.
4. Mark uncertain locations as unverified.
5. Build a scale-consistent blockout from the verified reference.

## Milestone 3 — Environment art

- Distinct local building types and street fronts.
- Sidewalks, curbs, road markings, signs and street furniture.
- Trees, yards, gates, utility poles and cables.
- Photo-based material references where available.
- Landmark models based on verified visual references.

## Milestone 4 — Living city

- Traffic paths and intersections.
- Pedestrian routes and safe crowd density.
- Bicycles and ambient movement.
- Vehicle lights and traffic behaviour.

## Milestone 5 — Gameplay and atmosphere

- Interaction prompts and selected enterable interiors.
- Local map and minimap.
- Ambient sound, footsteps and vehicle audio.
- Time-of-day settings and optional weather.
- Saveable settings and player progress.

## Milestone 6 — Optimization and release

- Chunked world loading and LOD.
- Instancing and texture budgets.
- Desktop and mobile quality profiles.
- Keyboard, touch and accessibility checks.
- Browser compatibility and GitHub Pages deployment checks.

## Asset checklist

- Reference screenshots: Kalsavoy, main streets, market, landmarks and neighbourhoods.
- Original photos of local facades, gates, road surfaces and street signs.
- Properly licensed vehicle, pedestrian and ambient audio assets.
- Optimized textures and low-poly / mid-poly models.
- Optional glTF landmark and vehicle assets.

## Current technical limitations

- Road layout and building placement are still procedural and provisional.
- Collision is a simple building-boundary check, not a full physics system.
- Traffic currently follows a simple roundabout loop.
- No pedestrian simulation, minimap, audio system, enterable interiors or verified satellite-derived world geometry yet.
- Day/night is a visual cycle; it does not yet control every street lamp and vehicle light.

## Acceptance criteria

A location may be called a faithful recreation only after its position, street connections and visible features have been checked against reliable map or photo references and confirmed where necessary by the user.
