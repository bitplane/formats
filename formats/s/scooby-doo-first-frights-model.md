---
id: scooby-doo-first-frights-model
name: "Scooby-Doo! First Frights model (RenderModelTemplate)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["rendermodeltemplate"]
mime_types: []
platforms: ["Windows"]
developers: ["Torus Games"]
first_released: "<=2009"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# Scooby-Doo! First Frights model (RenderModelTemplate)

Models of the game Scooby-Doo! First Frights. The long ending is the name of the kind of object in the game's archives.

## How to recognise it

No mark at the start. The file is a list of blocks, and one of them has the types 4176 and 16.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Game Extractor | shows the mesh |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [Viewer_HNK_RENDERMODELTEMPLATE.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_HNK_RENDERMODELTEMPLATE.java)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Numbers have the low byte first. A block has the length of its data (4 bytes), two numbers of 2 bytes that say what it is, and the data.

| Types | Contents |
|---|---|
| 4176, 16 | description: at offset 32 a position inside this block, at which the lengths of the indices and of the corner points and the bytes per corner point (36 or 40) stand |
| 84, 4 | corner points |
| 85, 2 | indices of 2 bytes, three for a triangle |

A corner point has the position and the normal (3 floating-point numbers each), the number −1, the texture coordinates (2 floating-point numbers), and 0 or 4 more bytes.

## Open questions and notes

- No second reader was looked for.

## Sources

- Date: <https://en.wikipedia.org/wiki/"Scooby-Doo!_First_Frights">
- [Viewer_HNK_RENDERMODELTEMPLATE.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_HNK_RENDERMODELTEMPLATE.java)
