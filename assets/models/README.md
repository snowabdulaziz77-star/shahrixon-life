# 3D model asset guide

This folder is reserved for optimized GLB/GLTF assets that will progressively replace procedural placeholder geometry.

## Suggested asset layout

- `buildings/kalsavoy_shop_row.glb` — hero storefront group
- `buildings/central_landmark.glb` — verified Kalsavoy landmark (only after reference confirmation)
- `vehicles/sedan_01.glb` — detailed traffic vehicle
- `vegetation/tree_medium_01.glb` — reusable tree
- `characters/civilian_01.glb` — pedestrian character

## Authoring targets

- Prefer **glTF 2.0 binary (.glb)** with mesh compression where supported.
- Use PBR base-colour, normal, roughness and metallic maps where useful.
- Bake small bevels and surface detail into normal maps rather than adding excessive geometry.
- Keep hero assets detailed; provide medium and low LOD variants for distance.
- Apply real-world scale, sensible pivots and clean transforms before export.
- Use original or properly licensed models and textures.
- Avoid embedding huge 4K textures on every object; share texture atlases and materials where practical.

## Important
No external 3D models are included yet. Do not create fake local landmark models from assumptions: verify each location against user-provided photos or reliable references first.
