---
id: platoon-obst-model
name: "Platoon model (OBST, DUMY)"
also_known_as: ["OMOD"]
kinds: ["3D model or scene"]
extensions: ["obst", "dumy"]
mime_types: []
platforms: ["Windows"]
developers: ["Digital Reality"]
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
needs: ["date", "samples"]
---

# Platoon model (OBST, DUMY)

Models of the strategy game Platoon, a game about the war in Vietnam. The archives of the game hold them as objects of the kinds `OBST` and `DUMY`, presumably for obstacles and for objects without a shape.

## How to recognise it

The file is a list of chunks with names of 4 letters. `OBST` or `DUMY`, `MESH`, `VERT` and `ISTR` are among them.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Game Extractor | shows the meshes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [Viewer_BMOD_OMOD_OBST.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_BMOD_OMOD_OBST.java)

## Samples

None recorded yet.

## Original software

- [Platoon](https://archive.org/details/img-platoon) (Windows): CD image

## Related formats

None known.

## Technical specification

Numbers have the low byte first. A chunk has a name (4 letters), its length including these 8 bytes (4 bytes), and the data.

| Chunk | Contents |
|---|---|
| `OBST`, `DUMY` | the object: a number, its name with the length in front, 68 unknown bytes |
| `VERT` | number of corner points, two more numbers, then the corner points of 32 or 36 bytes each |
| `ISTR` | number of indices, then the indices, 2 bytes each |
| `MATE` | name of a texture |
| `TIME` | date and time as a text of 24 characters |
| `MESH`, `FACE`, `LODP`, `FSEC`, `OBOX`, `MBOX`, `TEXT`, `BLST`, `ASEL`, `ASEC` | skipped by the reader; their contents are not known |

A corner point begins with its position, 3 floating-point numbers.

## Open questions and notes

- A web search and a search of the repositories on GitHub in December 2026 found no other description or reader.

## Sources

- Date: [Platoon at Wikipedia](https://en.wikipedia.org/wiki/Platoon_%282002_video_game%29)
- [Viewer_BMOD_OMOD_OBST.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_BMOD_OMOD_OBST.java)
