---
id: redline-geo
name: "GEO model (Redline)"
also_known_as: ["MGGF"]
kinds: ["3D model or scene"]
extensions: ["geo"]
mime_types: []
platforms: ["Windows"]
developers: ["Beyond Games"]
first_released: "<=1999"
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

# GEO model (Redline)

The models of Redline (1999), a game that mixes driving and shooting. A model is made of parts, and each part names its own texture.

## How to recognise it

The file starts with the letters `MGGF`, then the number 3.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the mesh, without textures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_BGD_GEO_MGGF.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_BGD_GEO_MGGF.java)

## Samples

None recorded yet.

## Original software

- [Redline Demo](https://archive.org/details/RedlineDemo) (Windows, 1999)

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `MGGF` |
| 4 | 4 | 3 |
| 8 | 4 | number of triangles |
| 12 | 4 | number of points |
| 16 | 4 | number of parts |
| 20 | 4 | 0 |
| 24 | 48 | 12 floating point numbers of unknown use |
| 72 | 112 each | parts |
| | 6 each | triangles: three point numbers of 2 bytes |
| | 36 each | points: x, y, z and six unknown floating point numbers |

**Part:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 50 | file name of the texture, filled up with 0 |
| 50 | 40 | name of the part, filled up with 0 |
| 90 | 6 | unknown |
| 96 | 2 | first point of the part |
| 98 | 2 | number of its points |
| 100 | 2 | where its triangles start, divided by 2 and counted from the start of the triangles |
| 102 | 2 | number of its triangles |
| 104 | 8 | unknown |

## Open questions and notes

- The reader doesn't know where the places on the texture are. Two of the six unknown numbers of a point may be them, and the others the normal, but nothing in the source says so.
- Where the point numbers of a triangle are counted from, the whole model or the part, is not said. The reader works with the first point of each part.
- This rests on one reader. No search for a second one was made.

## Sources

- Date: <https://en.wikipedia.org/wiki/Redline_(1999_video_game)>
- [Game Extractor, `Viewer_BGD_GEO_MGGF.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_BGD_GEO_MGGF.java)
