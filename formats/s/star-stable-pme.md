---
id: star-stable-pme
name: "Star Stable Online model (PME)"
also_known_as: ["PME"]
kinds: ["3D model or scene"]
extensions: ["pme"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: ""
date_basis: ""
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["developer", "samples", "original software"]
---

# Star Stable Online model (PME)

Models of Star Stable Online, a game about horses. The file names the model, the source file it was made from, and for each part the material and the lighting picture. The textures have the page [Star Stable Online PTE textures](../s/star-stable-pte.md).

## How to recognise it

There is no mark. The file begins with the numbers 19 and 14, 4 bytes each, low byte first; a name with its length in front follows.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Game Extractor | shows the meshes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [Viewer_CSA_PME.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_CSA_PME.java)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Numbers have the low byte first. A text has its length in front (4 bytes).

**Head:** the numbers 19 and 14, the name of the model, two numbers of 2 bytes, the name of the source file, 12 bytes, 10 floating-point numbers, and the number of parts. Some files have 4 more bytes before that number.

**Part**

1. The number 15, the name of the object, 4 zero bytes.
2. The number 25, the name of the part, the name of the lighting picture, 10 floating-point numbers, 4 zero bytes, the number 4.
3. The kind of corner point (4 bytes), number of corner points, number of indices.
4. The indices, 2 bytes each, three for a triangle.
5. The corner points. They begin with the position, 3 floating-point numbers.

| Kind of corner point | Bytes |
|---|---|
| 258 | 20 |
| 274 | 32 |
| 322 | 24 |
| 338 | 36 |
| 530 | 40 |

## Open questions and notes

- The kinds look like the flags with which Direct3D 9 describes corner points (2 for the position, 16 for the normal, 64 for a colour, 256 or 512 for one or two pairs of texture coordinates). The sizes fit this. It is a conclusion of this page; the reader doesn't say so.
- A web search and a search of the repositories on GitHub in December 2026 found no other description or reader.

## Sources

- [Viewer_CSA_PME.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_CSA_PME.java)
