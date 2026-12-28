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
needs: ["date", "samples"]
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
| Back2Frights | an attempt to rebuild the game, made with the help of AI tools; reads the whole model |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Back2Frights: [`pc-model.md`](https://github.com/placeholderlol/Back2Frights/blob/cc788a49846d61effcc29b0f9b9df909c292e504/docs/formats/pc-model.md), a full description of the version for Windows. The project was made with the help of AI tools
- Game Extractor: [Viewer_HNK_RENDERMODELTEMPLATE.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_HNK_RENDERMODELTEMPLATE.java)

## Samples

None recorded yet.

## Original software

- [Scooby-Doo! First Frights, demo](https://archive.org/details/sdff-demo) (2009, Windows)
- [Scooby-Doo! First Frights](https://archive.org/details/scooby-doo.-first.-frights) (Windows): the whole game
- [Scooby-Doo! First Frights, another copy](https://archive.org/details/scooby-doo-first-frights)

## Related formats

[HNK archive of the same game](../s/scooby-doo-first-frights-hnk.md): the files that hold the models

## Technical specification

Numbers have the low byte first. A block has the length of its data (4 bytes), two numbers of 2 bytes that say what it is, and the data.

| Types | Contents |
|---|---|
| 4176, 16 or 8272, 16 | description |
| 82, 4 | how the corner points are laid out |
| 84, 4 | corner points |
| 85, 2 | indices of 2 bytes, three for a triangle |

**Description:** its positions count from the start of this block. The first counts have 2 bytes, the positions 4.

| Offset | Meaning |
|---|---|
| 4 | number of parts to draw |
| 6 | number of joints |
| 8 | number of links between a joint and a part |
| 16 | number of animations |
| 22 | number of layouts for corner points |
| 24 | number of pairs of corner points and indices |
| 26 | number of materials |
| 32 | position of the table of pairs, 20 bytes each: bytes of the indices, bytes of the corner points, bytes per corner point (for example 36 or 48), and 8 bytes used by the running game |
| 36 | position of the parts, 80 bytes each |
| 40 | position of the links, 8 bytes each |
| 52 | position of the parents of the joints, 2 bytes each, −1 for none |
| 56 | position of the matrices of the joints, 16 floating-point numbers each, row by row, with the shift in the last row |
| 68 | position of the materials, 28 bytes each: names of the shader and its technique, and a list of values |
| 72 | position of the animations, 56 bytes each |

**Corner points:** the layout is given in the form of Direct3D 9: 8 bytes for each value, with a first number of 255 at the end. Position and normal have 3 floating-point numbers each, texture coordinates 2. A colour is stored in the order blue, green, red, alpha. Points on joints also have weights and up to 4 numbers of joints; these count within a short list that belongs to the piece being drawn.

**Axes:** as in Direct3D 9: Y points up, Z forward, and the system is left-handed.

**Animation:** for each joint a list of times with a rotation (x, y, z, w as whole numbers of 2 bytes, divided by 16,384), a shift (3 floating-point numbers) and a scale (1). Any of them can be missing.

## Open questions and notes

- Game Extractor finds the same three kinds of block and the same table of pairs. It expects 36 or 40 bytes for a corner point and a fixed layout: position, normal, a colour of −1 (white), texture coordinates. The other description takes the layout from the file.
- Files for the consoles were not described in these sources.

## Sources

- Date: <https://en.wikipedia.org/wiki/Scooby-Doo!_First_Frights>
- [Viewer_HNK_RENDERMODELTEMPLATE.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_HNK_RENDERMODELTEMPLATE.java)
