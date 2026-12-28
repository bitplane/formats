---
id: street-racing-syndicate-mesh
name: "Street Racing Syndicate mesh (ARC_VERTS)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["arc_verts", "arc_faces"]
mime_types: []
platforms: ["Windows"]
developers: ["Eutechnyx"]
first_released: "<=2004"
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

# Street Racing Syndicate mesh (ARC_VERTS)

Meshes of the racing game Street Racing Syndicate. The corner points and the indices are two separate entries in the game's archives. The endings are given by Game Extractor.

## How to recognise it

There is no mark.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Game Extractor | shows the mesh when both entries are in the open archive |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [Viewer_ARC_ARCC_ARCVERTS.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_ARC_ARCC_ARCVERTS.java)

## Samples

None recorded yet.

## Original software

- [Street Racing Syndicate](https://archive.org/details/srs-pc-redump), Windows, versions for Italy and Russia, disc images
- [Trial build of 28 July 2004](https://archive.org/details/SRSStreetRacingSyndicateJul282004prototype), PlayStation 2

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

**Corner points**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | number of corner points |
| 4 | 4 | bytes per corner point, 36 or 24 |
| 8 | 4 | 15 or 11, meaning not known |

Each corner point has the position (3 floating-point numbers), 4 unknown bytes and the texture coordinates (2 floating-point numbers); the longer kind has 12 more bytes.

**Indices:** a separate entry with indices of 2 bytes.

## Open questions and notes

- A web search and a search of the repositories on GitHub in December 2026 found no other description or reader.

## Sources

- Date: <https://en.wikipedia.org/wiki/Street_Racing_Syndicate>
- [Viewer_ARC_ARCC_ARCVERTS.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_ARC_ARCC_ARCVERTS.java)
