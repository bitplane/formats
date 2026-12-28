---
id: asherons-call-2-texture
name: "Asheron's Call 2 texture"
also_known_as: ["RenderSurface"]
kinds: ["texture"]
extensions: []
mime_types: []
platforms: ["Windows"]
developers: ["Turbine"]
first_released: "<=2002"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software", "specification"]
---

# Asheron's Call 2 texture

Textures of the online game Asheron's Call 2, stored in its `.dat` files. Each size of a texture is a record of its own, and another record lists the sizes that belong together.

## How to recognise it

There is no signature. The first number is the record's own number, which begins with 41 (hexadecimal) for a picture and 40 for a list of sizes. As the low byte comes first, this is the fourth byte.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the game's archives and shows these pictures |
| [AC2_Rusted](https://github.com/CrimsonMage/AC2_Rusted) | a new client for the game that reads the textures from its `.dat` files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_DAT_93_TEXTURE`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_DAT_93_TEXTURE.java)
- AC2_Rusted: [`ac2_surface_pixels.rs`](https://github.com/CrimsonMage/AC2_Rusted/blob/5b065cd3d08c6f4b90e7b48d268d3bf6434292bf/crates/ac2-assets/src/ac2_surface_pixels.rs)
- [AC2_Rusted, `ac2_texture.rs`](https://github.com/CrimsonMage/AC2_Rusted/blob/5b065cd3d08c6f4b90e7b48d268d3bf6434292bf/crates/ac2-assets/src/ac2_texture.rs): the records

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for Asheron's Call 2; only a manual was there. The maker's site, asheronscall.com, did not answer, and its copy of 2004 in the web archive did not open.

## Related formats

None known.

## Technical specification

Numbers are 4 bytes long, with the low byte first.

**Picture:**

| Offset | Meaning |
|---|---|
| 0 | number of the record |
| 4 | category |
| 8 | width |
| 12 | height |
| 16 | kind of pixels: a number or 4 letters |
| 20 | length of the pixels |
| 24 | the pixels |

| Kind | Pixels |
|---|---|
| `DXT1` to `DXT5` | the usual blocks |
| 20 | blue, green, red |
| 21 | blue, green, red, opacity |
| 28 | opacity only, one byte |
| 500 | a JPEG picture; width and height in the header are 0 |

**List of sizes:** number of the record, kind of texture, count, then the number of each picture record.

## Open questions and notes

- Game Extractor knows DXT1, DXT3, 20 and 21. For 21 it reads the bytes as opacity, red, green, blue. The table follows AC2_Rusted, which has the order that Direct3D uses for this number.
- Part of AC2_Rusted was written with an AI tool, by its own files and commits.

## Sources

- Date: <https://en.wikipedia.org/wiki/Asheron%27s_Call_2:_Fallen_Kings>
- [`Viewer_DAT_93_TEXTURE`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_DAT_93_TEXTURE.java)
- [`ac2_surface_pixels.rs`](https://github.com/CrimsonMage/AC2_Rusted/blob/5b065cd3d08c6f4b90e7b48d268d3bf6434292bf/crates/ac2-assets/src/ac2_surface_pixels.rs)
- [AC2_Rusted, `ac2_texture.rs`](https://github.com/CrimsonMage/AC2_Rusted/blob/5b065cd3d08c6f4b90e7b48d268d3bf6434292bf/crates/ac2-assets/src/ac2_texture.rs)
