---
id: pac-man-adventures-in-time-mesh
name: "Pac-Man: Adventures in Time mesh (MESH)"
also_known_as: ["TOD2 mesh"]
kinds: ["3D model or scene"]
extensions: ["mesh"]
mime_types: []
platforms: ["Windows"]
developers: ["Creative Asylum", "Mind's Eye Productions"]
first_released: "<=2000"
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

# Pac-Man: Adventures in Time mesh (MESH)

Meshes of the game Pac-Man: Adventures in Time, taken from its archives, which begin with `TOD2`.

## How to recognise it

The file begins with one of the chunk names `MATL` or `MESH`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Game Extractor | shows the mesh |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [Viewer_TOD_TOD2_MESH_MESH.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_TOD_TOD2_MESH_MESH.java)

## Samples

None recorded yet.

## Original software

- [Pac-Man: Adventures in Time, demo](https://archive.org/details/PacDemo) (2000, Windows)
- [Pac-Man: Adventures in Time](https://archive.org/details/pacman2000) (Windows): disc image
- [Pac-Man: Adventures in Time](https://archive.org/details/PacManAdventuresInTimeUSA) (Windows), American

## Related formats

None known.

## Technical specification

Numbers have the low byte first. A chunk has a name (4 letters), the length without these 8 bytes (4 bytes), and the data.

There are two arrangements. In one a `MATL` chunk comes first with a name of 16 bytes and the file names of the pictures, 64 bytes each; `BBOX` with a box follows, then `MESH`. In the other the file starts with `MESH`, and the name and the pictures stand inside it.

The counts of indices, corner points and parts are followed by the lists:

1. parts, 44 bytes each: a number, first index, number of indices, first corner point, number of corner points, 6 floating-point numbers;
2. indices, 2 bytes each, counted from the first corner point of the part;
3. corner points, 32 bytes each: position, normal (3 floating-point numbers each), texture coordinates (2 floating-point numbers).

Chunks named `ANIM` and `KMSH` can follow. The reader doesn't use them.

## Open questions and notes

- A web search and a search of the repositories on GitHub in December 2026 found no other description or reader.
- The files of the game have the ending `tod`. Game Extractor takes them apart and gives the ending `mesh` to the pieces described here.

## Sources

- Date: <https://en.wikipedia.org/wiki/Pac-Man:_Adventures_in_Time>
- [Viewer_TOD_TOD2_MESH_MESH.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_TOD_TOD2_MESH_MESH.java)
