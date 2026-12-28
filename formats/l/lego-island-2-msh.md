---
id: lego-island-2-msh
name: "MSH model (Lego Island 2)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["msh"]
mime_types: []
platforms: ["Windows"]
developers: ["Silicon Dreams"]
first_released: "<=2001"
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

# MSH model (Lego Island 2)

The meshes of the game Lego Island 2 (2001). A file has a list of points and a list of point numbers for the triangles, each with four letters in front.

## How to recognise it

The file starts with the letters `VERT`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the mesh from the game's `.bob` archives, without a texture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_BOB_FILE_MSH_VERT.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_BOB_FILE_MSH_VERT.java)

## Samples

None recorded yet.

## Original software

- [Lego Insel 2](https://archive.org/details/lego-insel-2) (Silicon Dreams, 2001, Windows), in German
- [Lego Island 2](https://archive.org/details/lego-island-2-the-bricksters-revenge-g1-1)
- [Lego Island 2](https://archive.org/details/lego-island-2_202106), in Norwegian
- [Lego Island 2](https://archive.org/details/lego-island-2-pc-swe), in Swedish

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

1. `VERT` and the number of points (4 bytes)
2. 32 bytes for each point: x, y and z (floating point), then −1 (4 bytes) and four floating point numbers of unknown use
3. 12 unknown bytes for each point
4. `INDL` and the number of point numbers that follow (4 bytes), which is three for each triangle
5. the point numbers, 2 bytes each, from 0 on

## Open questions and notes

- The reader doesn't know where the places on the texture are, and doesn't look at what follows the point numbers.
- This rests on one reader. No search for a second one was made.

## Sources

- Date: <https://en.wikipedia.org/wiki/Lego_Island_2:_The_Brickster%27s_Revenge>
- [Game Extractor, `Viewer_BOB_FILE_MSH_VERT.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_BOB_FILE_MSH_VERT.java)
