---
id: europe-racer-d3d
name: "D3D mesh (Europe Racer)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["d3d"]
mime_types: []
platforms: ["Windows"]
developers: ["Davilex"]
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

# D3D mesh (Europe Racer)

The meshes of the racing game Europe Racer. A file has one mesh with points, normals and places on a texture, but it doesn't name the texture.

## How to recognise it

The first four bytes are FF.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the mesh from the game's `.img` archives, without a texture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_IMG_9_D3D.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_IMG_9_D3D.java)

## Samples

None recorded yet.

## Original software

- [Europe Racer 1.0.0.31](https://archive.org/details/Davilex_Europe_Racer_Xposiv) (Windows, British edition by Xplosiv, 2003). It was not opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Size | Meaning |
|---|---|
| 4 | −1 |
| 4 | number of points |
| 4 | number of triangles |
| 49 each | points |
| 9 each | triangles |

**Point:** place (three floating point numbers), normal (three), place on the texture (two), four unknown floating point numbers and an unknown byte, which was 136.

**Triangle:** three point numbers from 0 on (2 bytes each) and 3 unknown bytes. The remarks in the reader give 104 (2 bytes) and 225.

## Open questions and notes

- The record sizes of 49 and 9 bytes are unusual. The reader doesn't check that they lead to the end of the file.
- This rests on one reader. No search for a second one was made.

## Sources

- Date: <https://psxdatacenter.com/games/P/E/SLES-03415.html>
- [Game Extractor, `Viewer_IMG_9_D3D.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_IMG_9_D3D.java)
