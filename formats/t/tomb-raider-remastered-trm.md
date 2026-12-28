---
id: tomb-raider-remastered-trm
name: "Tomb Raider I–III Remastered model (TRM)"
also_known_as: ["TRM"]
kinds: ["3D model or scene"]
extensions: ["trm"]
mime_types: []
platforms: ["Windows"]
developers: ["Aspyr"]
first_released: "<=2024"
date_basis: "sourced limit: the year of the collection"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Tomb Raider I–III Remastered model (TRM)

The new version of the first three Tomb Raider games lets the player switch between the old picture and a modern one. The models of the modern one are in TRM files.

## How to recognise it

The file begins with the letters `TRM` and a byte with the value 2.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Blender with the add-on TR123R | reads and writes |
| Game Extractor | shows the mesh |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Reader of the Blender add-on: [trm_import.py](https://github.com/MuruCoder/TR123R-Blender-Addon/blob/2163d10b110319aa00ec51c8557a2bbf7962d27f/io_scene_tombraider123r/trm_import.py)
- Game Extractor: [Viewer_TRM_TRM.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_TRM_TRM.java)

## Samples

None recorded yet.

## Original software

- [Tomb Raider I-III Remastered 1.01, patch 4](https://archive.org/details/tomb-raider-i-iii-remastered-starring-lara-croft_202603), Windows, the installer sold by GOG
- [Tomb Raider I-III Remastered](https://archive.org/details/gog_tomb_raider_i-iii_remastered_starring_lara_croft), Windows, installers and patches sold by GOG

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

1. Mark, 4 bytes.
2. Number of shaders (4 bytes), then 44 bytes for each.
3. Number of textures (4 bytes), then a number of 2 bytes for each. The file is filled up to a multiple of 4 bytes.
4. Number of joints (4 bytes). If it is not 0, the skeleton follows, see below.
5. Number of indices and number of corner points, 4 bytes each.
6. Indices of 2 bytes, three for a triangle, starting at 0; then again filled up to a multiple of 4.
7. Corner points.

**Shader.** Eleven numbers of 4 bytes. The last six are three pairs: first index and number of indices. Thus one shader can cover up to three parts of the mesh.

**Skeleton.** 48 bytes for each joint; a count and 8 bytes for each; a count and 4 bytes for each; a count of 2 bytes and another number of 2 bytes; then 48 bytes for each pair from the last two counts. This part seems to hold the movements; its fields are not described in the sources read here.

**Corner point** (24 bytes)

| Offset | Size | Meaning |
|---|---|---|
| 0 | 12 | position, 3 floating-point numbers |
| 12 | 3 | normal; 127 is subtracted from each byte, then the result is brought to length 1 |
| 15 | 1 | number of the texture, starting at 1 |
| 16 | 3 | indices of three joints |
| 19 | 1 | u, divided by 255 |
| 20 | 3 | weights of the three joints, divided by 255 |
| 23 | 1 | v, divided by 255 |

## Open questions and notes

- The add-on turns a point (x, y, z) into (−x, −z, −y) for Blender, swaps the second and third corner of each triangle and turns v around (255 − v). In Blender z points up, so in the file −y points up.
- Both readers were made separately, as far as their sources tell, and agree.

## Sources

- Date: <https://en.wikipedia.org/wiki/Tomb_Raider_I–III_Remastered>
- [trm_import.py](https://github.com/MuruCoder/TR123R-Blender-Addon/blob/2163d10b110319aa00ec51c8557a2bbf7962d27f/io_scene_tombraider123r/trm_import.py)
- [Viewer_TRM_TRM.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_TRM_TRM.java)
